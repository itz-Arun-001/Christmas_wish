require('dotenv').config();

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Load fallback configuration from config.js safely
function loadFileConfig() {
  try {
    const code = fs.readFileSync(path.join(__dirname, 'config.js'), 'utf8');
    const sandbox = { window: {} };
    vm.runInNewContext(code, sandbox);
    return sandbox.window.CHRISTMAS_WISH_CONFIG || {};
  } catch {
    return {};
  }
}

const FILE_CONFIG = loadFileConfig();
const STUDIO_PIN = String(process.env.STUDIO_PIN || FILE_CONFIG.studioPin || '2512').trim();
const DEFAULT_SENDER = String(process.env.DEFAULT_SENDER || FILE_CONFIG.defaultSender || '').trim();
const ALLOW_UNLISTED_DEFAULTS =
  process.env.ALLOW_UNLISTED_DEFAULTS !== undefined
    ? process.env.ALLOW_UNLISTED_DEFAULTS !== 'false'
    : FILE_CONFIG.allowUnlistedDefaults !== false;

// AI "Photo with Santa" configuration (key stays strictly server-side)
const GEMINI_API_KEY = String(process.env.GEMINI_API_KEY || '').trim();
const GEMINI_IMAGE_MODEL = String(process.env.GEMINI_IMAGE_MODEL || 'gemini-nano-banana-2.1').trim();
const GEMINI_FALLBACK_MODELS = ['gemini-3.1-flash-image', 'gemini-nano-banana-3', 'gemini-3-pro-image'];
const SANTA_PHOTO_LIMIT_PER_IP = Math.max(1, Number(process.env.SANTA_PHOTO_LIMIT_PER_IP) || 3);
const SANTA_PHOTO_DAILY_CAP = Math.max(1, Number(process.env.SANTA_PHOTO_DAILY_CAP) || 60);
const SANTA_ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const SANTA_SCENES = new Map([
  [
    'cozy',
    'in a warm, cozy snowy wooden Christmas cottage beside a glowing stone fireplace, a lush decorated evergreen Christmas tree with warm golden fairy lights and red baubles, stockings, and wrapped gifts on a wooden floor',
  ],
  [
    'snowy',
    'outdoors in a serene, magical starlit snowy alpine fir forest at night with gently falling snow, tall frosted pine trees glowing with warm string lights, soft moonlight, and distant snowy mountain peaks',
  ],
  [
    'northpole',
    'inside a cheerful, photorealistic North Pole Christmas workshop filled with warm amber fairy lights, classic handcrafted wooden toys on shelves, red velvet ribbons, evergreen garlands, and frosty windowpanes looking out on falling snow',
  ],
  [
    'sleigh',
    'seated comfortably together inside Santa Claus’s ornate crimson-and-gold velvet sleigh beneath a glowing full moon and faint emerald aurora over snowy pine treetops, wrapped in cozy winter blankets with warm lanterns',
  ],
]);

// In-memory rate limits (uploaded photos are NEVER saved to disk or database)
const santaIpUsage = new Map();
const santaIpInFlight = new Set();
let santaDailyState = { day: new Date().toISOString().slice(0, 10), count: 0 };

function getClientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket?.remoteAddress || 'unknown';
}

function getSantaQuota(ip) {
  const today = new Date().toISOString().slice(0, 10);
  if (santaDailyState.day !== today) {
    santaDailyState = { day: today, count: 0 };
    santaIpUsage.clear();
  }
  const used = santaIpUsage.get(ip) || 0;
  return {
    used,
    remainingIp: Math.max(0, SANTA_PHOTO_LIMIT_PER_IP - used),
    remainingDaily: Math.max(0, SANTA_PHOTO_DAILY_CAP - santaDailyState.count),
    limitPerIp: SANTA_PHOTO_LIMIT_PER_IP,
  };
}

function consumeSantaQuota(ip) {
  const today = new Date().toISOString().slice(0, 10);
  if (santaDailyState.day !== today) {
    santaDailyState = { day: today, count: 0 };
    santaIpUsage.clear();
  }
  santaIpUsage.set(ip, (santaIpUsage.get(ip) || 0) + 1);
  santaDailyState.count += 1;
}

const FALLBACK_DEFAULT_WISHES =
  Array.isArray(FILE_CONFIG.defaultWishes) && FILE_CONFIG.defaultWishes.length
    ? FILE_CONFIG.defaultWishes
    : [
        'May this winter season wrap your world in quiet wonder, golden light, and moments that stay warm in memory forever. May every door ahead open to joy, every evening feel like home, and every wish you whisper to the stars find its way back to you.',
        'Wishing you cozy December nights, laughter around warm lights, and a bright New Year overflowing with peace and happiness.',
      ];

// Neon PostgreSQL Pool
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 5,
      idleTimeoutMillis: 30000,
    })
  : null;

let dbReady = false;

async function initDatabase() {
  if (!pool) {
    console.warn('DATABASE_URL not set. Running without Neon PostgreSQL persistence.');
    return;
  }
  await pool.query(`
    CREATE TABLE IF NOT EXISTS wish_visits (
      visit_key TEXT PRIMARY KEY,
      receiver TEXT NOT NULL,
      sender TEXT NOT NULL,
      access_tier TEXT NOT NULL,
      visits INTEGER NOT NULL DEFAULT 1,
      card_saves INTEGER NOT NULL DEFAULT 0,
      last_visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_saved_at TIMESTAMPTZ
    );
  `);
  await pool.query(`ALTER TABLE wish_visits ADD COLUMN IF NOT EXISTS card_saves INTEGER NOT NULL DEFAULT 0;`);
  await pool.query(`ALTER TABLE wish_visits ADD COLUMN IF NOT EXISTS last_saved_at TIMESTAMPTZ;`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS wish_replies (
      id TEXT PRIMARY KEY,
      from_receiver TEXT NOT NULL,
      to_sender TEXT NOT NULL,
      wish_text TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS wish_settings (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  dbReady = true;
  console.log('Neon PostgreSQL tables ready.');
}

// Helpers
function formatName(raw) {
  return String(raw || '').trim().replace(/\s+/g, ' ');
}

function normalizeKey(raw) {
  return formatName(raw).toLowerCase();
}

function safeVisitKey(receiver, sender) {
  return `${normalizeKey(receiver)}__${normalizeKey(sender)}`.slice(0, 120);
}

function computeFriendId(sender, receiver) {
  return crypto
    .createHash('sha256')
    .update(`${normalizeKey(sender)}|${normalizeKey(receiver)}`)
    .digest('hex')
    .slice(0, 16);
}

async function getSetting(key, fallback) {
  if (!pool || !dbReady) return fallback;
  try {
    const res = await pool.query('SELECT value FROM wish_settings WHERE key = $1', [key]);
    if (res.rows.length > 0 && res.rows[0].value !== null) {
      return res.rows[0].value;
    }
  } catch (err) {
    console.error(`Failed to read setting ${key}:`, err.message);
  }
  return fallback;
}

async function setSetting(key, value) {
  if (!pool || !dbReady) return;
  await pool.query(
    `INSERT INTO wish_settings (key, value, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
    [key, JSON.stringify(value)]
  );
}

function pickRandomItem(arr) {
  if (!Array.isArray(arr) || !arr.length) return '';
  return arr[Math.floor(Math.random() * arr.length)];
}

async function getDefaultWishes() {
  const stored = await getSetting('default_wishes', null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  return FALLBACK_DEFAULT_WISHES;
}

async function getFriendsList() {
  const fromFile = Array.isArray(FILE_CONFIG.friends) ? FILE_CONFIG.friends : [];
  const stored = await getSetting('friends', []);
  const map = new Map();
  [...fromFile, ...(Array.isArray(stored) ? stored : [])].forEach((item) => {
    if (!item || !item.sender || !item.receiver) return;
    const key = `${normalizeKey(item.sender)}|${normalizeKey(item.receiver)}`;
    map.set(key, item);
  });
  return Array.from(map.values());
}

function requireStudioPin(req, res, next) {
  const provided = String(req.headers['x-studio-pin'] || '').trim();
  if (!STUDIO_PIN || provided === STUDIO_PIN) {
    return next();
  }
  return res.status(401).json({ ok: false, error: 'Unauthorized: Invalid Sender PIN.' });
}

app.set('trust proxy', 1);
app.use(express.json({ limit: '256kb' }));

// Explicit static file serving (never expose .env, server.js, or package.json)
const PUBLIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/styles.css', 'styles.css'],
  ['/script.js', 'script.js'],
  ['/config.js', 'config.js'],
  ['/bg-music.mp3', 'bg-music.mp3'],
  ['/intro-video.mp4', 'intro-video.mp4'],
  ['/snow-effect.js', 'snow-effect.js'],
  ['/firecracker-effect.js', 'firecracker-effect.js'],
  ['/winter-scene.js', 'winter-scene.js'],
]);

for (const [route, filename] of PUBLIC_FILES.entries()) {
  app.get(route, (req, res) => {
    res.sendFile(path.join(__dirname, filename));
  });
}

// Health check endpoint for UptimeRobot / Render
// Keeps Render warm without waking Neon compute every 5 min unless ?db=1 is passed.
app.all('/health', async (req, res) => {
  if (req.query.db === '1' && pool) {
    try {
      await pool.query('SELECT 1');
      return res.status(200).json({ ok: true, status: 'up', db: 'connected', uptime: Math.round(process.uptime()) });
    } catch (err) {
      return res.status(503).json({ ok: false, status: 'db_error', error: err.message });
    }
  }
  return res.status(200).json({
    ok: true,
    status: 'up',
    dbConfigured: Boolean(pool),
    uptime: Math.round(process.uptime()),
  });
});

// Public configuration (excludes private friends list & inbox)
app.get('/api/public-config', async (req, res) => {
  try {
    const [defaultWishes, friends] = await Promise.all([getDefaultWishes(), getFriendsList()]);
    const hasPasscodeFriends = friends.some((f) => f.passcode && String(f.passcode).trim());
    res.json({
      serverMode: true,
      dbConnected: dbReady,
      defaultSender: DEFAULT_SENDER,
      allowUnlistedDefaults: ALLOW_UNLISTED_DEFAULTS,
      defaultWishes,
      hasPasscodeFriends,
      santaPhotoEnabled: Boolean(GEMINI_API_KEY),
      santaPhotoLimitPerIp: SANTA_PHOTO_LIMIT_PER_IP,
    });
  } catch (err) {
    console.error('public-config error:', err.message);
    res.status(500).json({ error: 'Failed to load configuration' });
  }
});

// Check whether a specific encrypted friend link was later removed/cleared by the sender
app.get('/api/link-status', async (req, res) => {
  const fid = String(req.query.fid || '').trim();
  const ts = Number(req.query.ts) || 0;
  try {
    const [removedMap, clearedAt] = await Promise.all([
      getSetting('removed_friends', {}),
      getSetting('friends_cleared_at', 0),
    ]);
    const removedAt = fid && removedMap && typeof removedMap === 'object' ? Number(removedMap[fid] || 0) : 0;
    const isCleared = Boolean(Number(clearedAt) > 0 && ts > 0 && Number(clearedAt) >= ts);
    const isRemoved = Boolean(removedAt > 0 && (ts === 0 || removedAt >= ts));
    return res.json({ removed: isCleared || isRemoved });
  } catch {
    return res.json({ removed: false });
  }
});

// Check whether a sender+receiver pair from an older link was removed from the friend list
app.post('/api/check-friend-removed', async (req, res) => {
  const sender = formatName(req.body?.sender);
  const receiver = formatName(req.body?.receiver);
  if (!sender || !receiver) {
    return res.json({ removed: false });
  }
  try {
    const [friends, removedMap, clearedAt, defaultWishes] = await Promise.all([
      getFriendsList(),
      getSetting('removed_friends', {}),
      getSetting('friends_cleared_at', 0),
      getDefaultWishes(),
    ]);
    const fid = computeFriendId(sender, receiver);
    const stillActive = friends.some(
      (f) => normalizeKey(f.sender) === normalizeKey(sender) && normalizeKey(f.receiver) === normalizeKey(receiver)
    );
    const wasRemoved = Boolean((removedMap && removedMap[fid]) || Number(clearedAt) > 0);
    if (!stillActive && wasRemoved) {
      const randomDefault = pickRandomItem(defaultWishes);
      return res.json({
        removed: true,
        sender,
        receiver,
        wishList: randomDefault ? [{ type: 'default', text: randomDefault }] : [],
      });
    }
    return res.json({ removed: false });
  } catch {
    return res.json({ removed: false });
  }
});

// Unlock root-URL wish check (server-side keeps other friends' wishes private)
app.post('/api/unlock', async (req, res) => {
  const sender = formatName(req.body?.sender);
  const receiver = formatName(req.body?.receiver);
  const passcode = String(req.body?.passcode || '').trim();

  if (!sender || !receiver) {
    return res.status(400).json({ ok: false, error: 'Please enter both sender and receiver names.' });
  }

  try {
    const [friends, defaultWishes] = await Promise.all([getFriendsList(), getDefaultWishes()]);
    const found = friends.find(
      (f) => normalizeKey(f.sender) === normalizeKey(sender) && normalizeKey(f.receiver) === normalizeKey(receiver)
    );

    if (!found) {
      if (!ALLOW_UNLISTED_DEFAULTS) {
        return res.status(403).json({
          ok: false,
          error:
            'This private Christmas site is locked by the host. Only invited friends with matching names or a private link can open it.',
        });
      }
      const randomDefault = pickRandomItem(defaultWishes);
      return res.json({
        ok: true,
        sender,
        receiver,
        accessTier: 'Default Only',
        wishList: randomDefault ? [{ type: 'default', text: randomDefault }] : [],
      });
    }

    const expectedPin = String(found.passcode || '').trim();
    if (expectedPin && passcode !== expectedPin) {
      return res.status(403).json({
        ok: false,
        needsPasscode: true,
        hint: found.hint || '',
        error: passcode
          ? 'The secret passcode does not match this wish.'
          : 'This special wish requires your secret passcode. Enter it below to unlock.',
      });
    }

    const personal =
      Array.isArray(found.wishes) && found.wishes.length
        ? found.wishes
        : found.message
          ? [found.message]
          : [];

    const wishList = personal.map((text) => ({ type: 'personal', text }));
    if (found.includeDefaults !== false || wishList.length === 0) {
      const randomDefault = pickRandomItem(defaultWishes);
      if (randomDefault) {
        wishList.push({ type: 'default', text: randomDefault });
      }
    }

    return res.json({
      ok: true,
      sender: found.sender,
      receiver: found.receiver,
      accessTier: 'Personal Friend',
      wishList,
    });
  } catch (err) {
    console.error('unlock error:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not verify wish right now.' });
  }
});

// Record visitor open & increment visit count in Neon
app.post('/api/visits', async (req, res) => {
  const sender = formatName(req.body?.sender).slice(0, 60);
  const receiver = formatName(req.body?.receiver).slice(0, 60);
  const accessTier = String(req.body?.accessTier || 'Opened').slice(0, 40);

  if (!sender || !receiver) {
    return res.status(400).json({ ok: false });
  }

  if (!pool || !dbReady) {
    return res.json({ ok: true, stored: 'memory-skip' });
  }

  try {
    const visitKey = safeVisitKey(receiver, sender);
    await pool.query(
      `INSERT INTO wish_visits (visit_key, receiver, sender, access_tier, visits, last_visited_at)
       VALUES ($1, $2, $3, $4, 1, NOW())
       ON CONFLICT (visit_key) DO UPDATE SET
         receiver = EXCLUDED.receiver,
         sender = EXCLUDED.sender,
         access_tier = EXCLUDED.access_tier,
         visits = wish_visits.visits + 1,
         last_visited_at = NOW()`,
      [visitKey, receiver, sender, accessTier]
    );
    return res.json({ ok: true, stored: 'neon' });
  } catch (err) {
    console.error('visits error:', err.message);
    return res.status(500).json({ ok: false });
  }
});

// Record when a visitor saves/downloads their PNG keepsake card
app.post('/api/card-saved', async (req, res) => {
  const sender = formatName(req.body?.sender).slice(0, 60);
  const receiver = formatName(req.body?.receiver).slice(0, 60);
  const accessTier = String(req.body?.accessTier || 'Opened').slice(0, 40);

  if (!sender || !receiver) {
    return res.status(400).json({ ok: false });
  }

  if (!pool || !dbReady) {
    return res.json({ ok: true, stored: 'memory-skip' });
  }

  try {
    const visitKey = safeVisitKey(receiver, sender);
    await pool.query(
      `INSERT INTO wish_visits (visit_key, receiver, sender, access_tier, visits, card_saves, last_visited_at, last_saved_at)
       VALUES ($1, $2, $3, $4, 1, 1, NOW(), NOW())
       ON CONFLICT (visit_key) DO UPDATE SET
         card_saves = wish_visits.card_saves + 1,
         last_saved_at = NOW()`,
      [visitKey, receiver, sender, accessTier]
    );
    return res.json({ ok: true, stored: 'neon' });
  } catch (err) {
    console.error('card-saved error:', err.message);
    return res.status(500).json({ ok: false });
  }
});

// Save receiver-to-sender private reply in Neon
app.post('/api/replies', async (req, res) => {
  const fromReceiver = formatName(req.body?.fromReceiver).slice(0, 60);
  const toSender = formatName(req.body?.toSender).slice(0, 60);
  const wishText = String(req.body?.wishText || '').trim().slice(0, 600);

  if (!fromReceiver || !toSender || !wishText) {
    return res.status(400).json({ ok: false, error: 'Missing wish text.' });
  }

  if (!pool || !dbReady) {
    return res.json({ ok: true, stored: 'memory-skip' });
  }

  try {
    const id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await pool.query(
      `INSERT INTO wish_replies (id, from_receiver, to_sender, wish_text, created_at)
       VALUES ($1, $2, $3, $4, NOW())`,
      [id, fromReceiver, toSender, wishText]
    );
    return res.json({ ok: true, stored: 'neon' });
  } catch (err) {
    console.error('replies error:', err.message);
    return res.status(500).json({ ok: false });
  }
});

// Sender-Only Admin Endpoints (PIN Protected)
app.post('/api/admin/verify', requireStudioPin, (req, res) => {
  res.json({ ok: true });
});

app.get('/api/admin/analytics', requireStudioPin, async (req, res) => {
  try {
    const [defaultWishes, friends] = await Promise.all([getDefaultWishes(), getFriendsList()]);
    let visits = [];
    let replies = [];

    if (pool && dbReady) {
      const [vRes, rRes] = await Promise.all([
        pool.query(
          `SELECT receiver, sender, access_tier AS "accessTier", visits, card_saves AS "cardSaves",
                  last_visited_at AS "lastVisitedAt", last_saved_at AS "lastSavedAt"
           FROM wish_visits
           ORDER BY last_visited_at DESC
           LIMIT 200`
        ),
        pool.query(
          `SELECT id, from_receiver AS "fromReceiver", to_sender AS "toSender", wish_text AS "wishText", created_at AS "createdAt"
           FROM wish_replies
           ORDER BY created_at DESC
           LIMIT 200`
        ),
      ]);
      visits = vRes.rows;
      replies = rRes.rows;
    }

    res.json({ ok: true, dbConnected: dbReady, visits, replies, defaultWishes, friends });
  } catch (err) {
    console.error('admin analytics error:', err.message);
    res.status(500).json({ ok: false, error: 'Failed to load analytics' });
  }
});

app.post('/api/admin/defaults', requireStudioPin, async (req, res) => {
  const list = Array.isArray(req.body?.defaultWishes)
    ? req.body.defaultWishes.map((w) => String(w || '').trim()).filter(Boolean)
    : [];
  if (!list.length) {
    return res.status(400).json({ ok: false, error: 'At least one default wish is required.' });
  }
  try {
    await setSetting('default_wishes', list);
    return res.json({ ok: true, defaultWishes: list });
  } catch (err) {
    console.error('save defaults error:', err.message);
    return res.status(500).json({ ok: false, error: 'Failed to save default wishes' });
  }
});

app.post('/api/admin/friends', requireStudioPin, async (req, res) => {
  const friend = req.body?.friend;
  if (!friend || !friend.sender || !friend.receiver || !Array.isArray(friend.wishes) || !friend.wishes.length) {
    return res.status(400).json({ ok: false, error: 'Invalid friend entry.' });
  }
  try {
    const current = await getFriendsList();
    const filtered = current.filter(
      (f) => !(normalizeKey(f.sender) === normalizeKey(friend.sender) && normalizeKey(f.receiver) === normalizeKey(friend.receiver))
    );
    const entry = { ...friend, fid: computeFriendId(friend.sender, friend.receiver), updatedAt: Date.now() };
    filtered.unshift(entry);
    await setSetting('friends', filtered);

    const removedMap = await getSetting('removed_friends', {});
    if (removedMap && typeof removedMap === 'object' && removedMap[entry.fid]) {
      delete removedMap[entry.fid];
      await setSetting('removed_friends', removedMap);
    }

    return res.json({ ok: true, friends: filtered });
  } catch (err) {
    console.error('save friend error:', err.message);
    return res.status(500).json({ ok: false, error: 'Failed to save friend' });
  }
});

app.post('/api/admin/friends/remove', requireStudioPin, async (req, res) => {
  const sender = formatName(req.body?.sender);
  const receiver = formatName(req.body?.receiver);
  if (!sender || !receiver) {
    return res.status(400).json({ ok: false, error: 'Missing sender or receiver.' });
  }
  try {
    const current = await getFriendsList();
    const filtered = current.filter(
      (f) => !(normalizeKey(f.sender) === normalizeKey(sender) && normalizeKey(f.receiver) === normalizeKey(receiver))
    );
    await setSetting('friends', filtered);

    const removedMap = (await getSetting('removed_friends', {})) || {};
    removedMap[computeFriendId(sender, receiver)] = Date.now();
    await setSetting('removed_friends', removedMap);

    return res.json({ ok: true, friends: filtered });
  } catch (err) {
    console.error('remove friend error:', err.message);
    return res.status(500).json({ ok: false, error: 'Failed to remove friend' });
  }
});

app.delete('/api/admin/friends', requireStudioPin, async (req, res) => {
  try {
    await setSetting('friends', []);
    await setSetting('friends_cleared_at', Date.now());
    return res.json({ ok: true, friends: [] });
  } catch (err) {
    console.error('clear friends error:', err.message);
    return res.status(500).json({ ok: false, error: 'Failed to clear friends' });
  }
});

app.delete('/api/admin/visits', requireStudioPin, async (req, res) => {
  if (pool && dbReady) {
    await pool.query('DELETE FROM wish_visits');
  }
  res.json({ ok: true });
});

app.delete('/api/admin/replies', requireStudioPin, async (req, res) => {
  if (pool && dbReady) {
    await pool.query('DELETE FROM wish_replies');
  }
  res.json({ ok: true });
});

// Check remaining AI Santa photo quota for current visitor IP (never reveals other IPs)
app.get('/api/photo-with-santa/status', (req, res) => {
  const ip = getClientIp(req);
  const quota = getSantaQuota(ip);
  res.json({
    enabled: Boolean(GEMINI_API_KEY),
    remaining: Math.min(quota.remainingIp, quota.remainingDaily),
    limitPerIp: quota.limitPerIp,
  });
});

// Generate a photorealistic "Photo with Santa" using Gemini image-editing REST API
// Scoped 8mb JSON body limit; uploaded images are processed strictly in memory and never stored.
app.post('/api/photo-with-santa', express.json({ limit: '8mb' }), async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(503).json({
      ok: false,
      code: 'NOT_CONFIGURED',
      error: 'AI Photo with Santa is not enabled yet. The host needs to add GEMINI_API_KEY in Render Environment Variables.',
    });
  }

  const ip = getClientIp(req);
  if (santaIpInFlight.has(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Your previous Santa photo is still being created. Please wait a few seconds.',
    });
  }

  const quota = getSantaQuota(ip);
  if (quota.remainingIp <= 0) {
    return res.status(429).json({
      ok: false,
      remaining: 0,
      error: `You have reached today's limit of ${quota.limitPerIp} AI Santa photos. Come back tomorrow!`,
    });
  }
  if (quota.remainingDaily <= 0) {
    return res.status(429).json({
      ok: false,
      remaining: 0,
      error: 'Today’s Santa Photo Studio limit has been reached. Please try again tomorrow!',
    });
  }

  const rawImage = String(req.body?.imageBase64 || '').trim();
  const mimeType = String(req.body?.mimeType || 'image/jpeg').trim().toLowerCase();
  const sceneKey = SANTA_SCENES.has(req.body?.scene) ? req.body.scene : 'cozy';
  const sceneDesc = SANTA_SCENES.get(sceneKey);

  if (!SANTA_ALLOWED_MIME.has(mimeType)) {
    return res.status(400).json({ ok: false, error: 'Please upload a JPEG, PNG, or WebP photo.' });
  }
  const cleanBase64 = rawImage.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, '').replace(/\s+/g, '');
  if (!cleanBase64 || !/^[A-Za-z0-9+/=]+$/.test(cleanBase64)) {
    return res.status(400).json({ ok: false, error: 'Invalid photo data. Please choose a valid image.' });
  }
  if (cleanBase64.length > 6_000_000) {
    return res.status(413).json({ ok: false, error: 'Photo is too large. Please upload a smaller image.' });
  }

  const promptText = [
    'Create a heartwarming, photorealistic holiday photograph featuring the exact person (or people) from the uploaded photo standing or sitting naturally right beside a joyful, realistic Santa Claus (classic red velvet suit with fluffy white fur trim, realistic white beard, warm twinkling eyes, gentle smile, rosy cheeks).',
    'STRICTLY preserve the exact face, identity, facial features, skin tone, hairstyle, age, glasses (if worn), and natural likeness of every person from the uploaded photo. Do not replace or distort their faces.',
    `Setting: ${sceneDesc}.`,
    'Match lighting, shadows, skin tones, and depth of field naturally between the person(s), Santa Claus, and the background so it looks like a single authentic candid DSLR holiday portrait captured with a 50mm lens and soft festive bokeh.',
    'Do not add text, watermarks, captions, borders, or extra distorted limbs.',
  ].join(' ');

  const candidateModels = [
    GEMINI_IMAGE_MODEL,
    ...GEMINI_FALLBACK_MODELS.filter((m) => m !== GEMINI_IMAGE_MODEL),
  ];

  santaIpInFlight.add(ip);
  try {
    let lastStatus = 500;
    let lastMessage = 'Could not generate your Santa photo right now. Please try again.';

    for (const model of candidateModels) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 55000);
      let apiRes;
      try {
        apiRes = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { inline_data: { mime_type: mimeType, data: cleanBase64 } },
                  { text: promptText },
                ],
              },
            ],
            generationConfig: {
              responseModalities: ['IMAGE'],
            },
          }),
          signal: controller.signal,
        });
      } catch (fetchErr) {
        clearTimeout(timeoutId);
        lastStatus = 504;
        lastMessage =
          fetchErr.name === 'AbortError'
            ? 'Santa Photo Studio took too long to respond. Please try again.'
            : 'Network error connecting to AI Photo Studio. Please try again.';
        break;
      }
      clearTimeout(timeoutId);

      const data = await apiRes.json().catch(() => ({}));
      if (!apiRes.ok) {
        const apiMsg = data?.error?.message || `AI service error (${apiRes.status})`;
        if (apiRes.status === 404) {
          lastStatus = 404;
          lastMessage = apiMsg;
          continue; // Try next fallback image model
        }
        lastStatus = apiRes.status >= 400 && apiRes.status < 600 ? apiRes.status : 502;
        lastMessage =
          apiRes.status === 429
            ? 'The AI Photo Studio is temporarily busy. Please try again in a minute.'
            : apiRes.status === 401 || apiRes.status === 403
              ? 'AI API key error — please check GEMINI_API_KEY and billing in Google AI Studio.'
              : apiMsg;
        break;
      }

      const parts = data?.candidates?.[0]?.content?.parts || [];
      let outMime = 'image/png';
      let outData = '';
      for (const part of parts) {
        const inline = part?.inlineData || part?.inline_data;
        if (inline?.data) {
          outData = inline.data;
          outMime = inline.mimeType || inline.mime_type || 'image/png';
          break;
        }
      }

      if (!outData) {
        const reason = data?.candidates?.[0]?.finishReason || '';
        lastStatus = 422;
        lastMessage =
          reason && reason !== 'STOP'
            ? `Could not generate this photo (${reason}). Please try a clear front-facing portrait.`
            : 'The AI did not return an image. Please try another clear photo.';
        break;
      }

      consumeSantaQuota(ip);
      const updated = getSantaQuota(ip);
      return res.json({
        ok: true,
        imageDataUrl: `data:${outMime};base64,${outData}`,
        mimeType: outMime,
        modelUsed: model,
        remaining: Math.min(updated.remainingIp, updated.remainingDaily),
      });
    }

    return res.status(lastStatus).json({ ok: false, error: lastMessage });
  } finally {
    santaIpInFlight.delete(ip);
  }
});

initDatabase()
  .catch((err) => {
    console.error('Initial Neon DB setup failed (will continue without DB):', err.message);
  })
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`Christmas Wish server listening on port ${PORT}`);
    });
  });
