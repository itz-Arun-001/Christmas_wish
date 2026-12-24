(() => {
  'use strict';

  // DOM References
  const skyCanvas = document.getElementById('skyCanvas');
  const fxCanvas = document.getElementById('fxCanvas');
  const skyCtx = skyCanvas.getContext('2d');
  const fxCtx = fxCanvas.getContext('2d');

  const HOST_CONFIG = window.CHRISTMAS_WISH_CONFIG || {};
  const FALLBACK_DEFAULT_WISHES = [
    'May this winter season wrap your world in quiet wonder, golden light, and moments that stay warm in memory forever. May every door ahead open to joy, every evening feel like home, and every wish you whisper to the stars find its way back to you.',
    'Wishing you cozy December nights, laughter around warm lights, and a bright New Year overflowing with peace, health, and happiness.',
    'May the gentle glow of Christmas fill your heart with calm, your home with warmth, and your days ahead with unexpected reasons to smile.',
    'Under this starlit winter sky, may every worry melt like snow and every hope you carry quietly bloom into something wonderful.',
    'Sending you warm hearths, kind company, peaceful mornings, and a Christmas season that feels like a favorite memory in the making.',
    'May the magic of Christmas linger long after December fades—bringing clarity to your dreams, strength to your steps, and joy to your heart.',
    'Here is to twinkling lights, shared stories, warm cups on cold evenings, and a coming year kinder and brighter than the last.',
    'May love find you in little moments, peace stay beside you through busy days, and happiness greet you at every sunrise this holiday season.',
    'Wishing you a Christmas painted in gold and evergreen—filled with gratitude for the past, joy in the present, and excitement for what comes next.',
    'May this festive night bring gentle rest to your mind, sparkle to your spirit, and endless warmth to you and everyone you hold dear.',
  ];
  const CONFIG_DEFAULTS =
    Array.isArray(HOST_CONFIG.defaultWishes) && HOST_CONFIG.defaultWishes.length
      ? HOST_CONFIG.defaultWishes
      : HOST_CONFIG.defaultMessage
        ? [HOST_CONFIG.defaultMessage]
        : FALLBACK_DEFAULT_WISHES;
  const DEFAULT_MESSAGE = CONFIG_DEFAULTS[0];

  const introStage = document.getElementById('introStage');
  const introVideoShell = document.getElementById('introVideoShell');
  const introVideoAmbient = document.getElementById('introVideoAmbient');
  const introVideo = document.getElementById('introVideo');
  const introRenderCanvas = document.getElementById('introRenderCanvas');
  const introBufferHint = document.getElementById('introBufferHint');
  const introPlayOverlay = document.getElementById('introPlayOverlay');
  const introSoundPrompt = document.getElementById('introSoundPrompt');
  const introProgressFill = document.getElementById('introProgressFill');
  const skipIntroBtn = document.getElementById('skipIntroBtn');
  const replayIntroBtn = document.getElementById('replayIntroBtn');

  const gateStage = document.getElementById('gateStage');
  const cinemaStage = document.getElementById('cinemaStage');
  const envelopeTiltCard = document.getElementById('envelopeTiltCard');
  const keepsakeEnvelope = document.getElementById('keepsakeEnvelope');
  const wishGateForm = document.getElementById('wishGateForm');
  const senderInput = document.getElementById('senderInput');
  const receiverInput = document.getElementById('receiverInput');
  const passcodeGroup = document.getElementById('passcodeGroup');
  const passcodeInput = document.getElementById('passcodeInput');
  const lockStatusBadge = document.getElementById('lockStatusBadge');
  const gateTitle = document.getElementById('gateTitle');
  const gateSubtitle = document.getElementById('gateSubtitle');
  const gateHint = document.getElementById('gateHint');
  const formError = document.getElementById('formError');

  const openStudioBtn = document.getElementById('openStudioBtn');
  const inlineStudioBtn = document.getElementById('inlineStudioBtn');
  const studioModal = document.getElementById('studioModal');
  const studioBackdrop = document.getElementById('studioBackdrop');
  const closeStudioBtn = document.getElementById('closeStudioBtn');
  const studioPinGate = document.getElementById('studioPinGate');
  const studioPinInput = document.getElementById('studioPinInput');
  const unlockStudioBtn = document.getElementById('unlockStudioBtn');
  const studioPinError = document.getElementById('studioPinError');
  const studioBody = document.getElementById('studioBody');

  const studioTabs = Array.from(document.querySelectorAll('.studio-tab'));
  const tabPanels = {
    friends: document.getElementById('tabFriends'),
    defaults: document.getElementById('tabDefaults'),
    analytics: document.getElementById('tabAnalytics'),
  };
  const unreadBadge = document.getElementById('unreadBadge');

  const studioForm = document.getElementById('studioForm');
  const studioSender = document.getElementById('studioSender');
  const studioReceiver = document.getElementById('studioReceiver');
  const friendWishesContainer = document.getElementById('friendWishesContainer');
  const addFriendWishBtn = document.getElementById('addFriendWishBtn');
  const studioPasscode = document.getElementById('studioPasscode');
  const studioHint = document.getElementById('studioHint');
  const studioIncludeDefaults = document.getElementById('studioIncludeDefaults');
  const studioLockToggle = document.getElementById('studioLockToggle');
  const studioError = document.getElementById('studioError');
  const exportConfigBtn = document.getElementById('exportConfigBtn');
  const generatedBox = document.getElementById('generatedBox');
  const generatedLinkInput = document.getElementById('generatedLinkInput');
  const copyGeneratedBtn = document.getElementById('copyGeneratedBtn');
  const previewGeneratedBtn = document.getElementById('previewGeneratedBtn');
  const generatedNote = document.getElementById('generatedNote');
  const savedLinksSection = document.getElementById('savedLinksSection');
  const savedLinksList = document.getElementById('savedLinksList');
  const clearSavedLinksBtn = document.getElementById('clearSavedLinksBtn');

  const newDefaultWishInput = document.getElementById('newDefaultWishInput');
  const addDefaultWishBtn = document.getElementById('addDefaultWishBtn');
  const defaultWishesList = document.getElementById('defaultWishesList');

  const syncStatusText = document.getElementById('syncStatusText');
  const refreshAnalyticsBtn = document.getElementById('refreshAnalyticsBtn');
  const statTotalVisits = document.getElementById('statTotalVisits');
  const statUniqueReceivers = document.getElementById('statUniqueReceivers');
  const statCardsSaved = document.getElementById('statCardsSaved');
  const statRepliesCount = document.getElementById('statRepliesCount');
  const visitorsList = document.getElementById('visitorsList');
  const repliesList = document.getElementById('repliesList');
  const clearVisitsBtn = document.getElementById('clearVisitsBtn');
  const clearRepliesBtn = document.getElementById('clearRepliesBtn');

  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioLabel = audioToggleBtn.querySelector('.hud-btn-label');
  const bgMusicAudio = document.getElementById('bgMusicAudio');

  const northStar = document.getElementById('northStar');
  const sleighTrack = document.getElementById('sleighTrack');
  const animatedGiftBox = document.getElementById('animatedGiftBox');
  const timelineFill = document.getElementById('timelineFill');
  const skipCinemaBtn = document.getElementById('skipCinemaBtn');
  const chapterPills = Array.from(document.querySelectorAll('.chapter-pill'));

  const scenes = {
    1: document.getElementById('scenePrologue'),
    2: document.getElementById('sceneTree'),
    3: document.getElementById('sceneGift'),
    4: document.getElementById('sceneFinale'),
    5: document.getElementById('sceneSaveWish'),
  };

  const wishTypeBadge = document.getElementById('wishTypeBadge');
  const finaleMessage = document.getElementById('finaleMessage');
  const wishCarouselNav = document.getElementById('wishCarouselNav');
  const prevWishBtn = document.getElementById('prevWishBtn');
  const nextWishBtn = document.getElementById('nextWishBtn');
  const wishCounter = document.getElementById('wishCounter');
  const wishDots = document.getElementById('wishDots');

  const christmasCountdown = document.getElementById('christmasCountdown');
  const treeBlessingHint = document.getElementById('treeBlessingHint');
  const santaFlybyBtn = document.getElementById('santaFlybyBtn');
  const fireworksBtn = document.getElementById('fireworksBtn');
  const themeChips = Array.from(document.querySelectorAll('.theme-chip'));
  const cardStylePills = Array.from(document.querySelectorAll('.card-style-pill'));
  const previewCardStyleBtn = document.getElementById('previewCardStyleBtn');
  const cardPreviewModal = document.getElementById('cardPreviewModal');
  const closeCardPreviewBtn = document.getElementById('closeCardPreviewBtn');
  const cardPreviewCanvas = document.getElementById('cardPreviewCanvas');
  const inlineCardPreviewCanvas = document.getElementById('inlineCardPreviewCanvas');
  const confirmDownloadCardBtn = document.getElementById('confirmDownloadCardBtn');
  const goToSaveWishBtn = document.getElementById('goToSaveWishBtn');
  const backToWishBtn = document.getElementById('backToWishBtn');
  const saveWishCarouselNav = document.getElementById('saveWishCarouselNav');
  const savePrevWishBtn = document.getElementById('savePrevWishBtn');
  const saveNextWishBtn = document.getElementById('saveNextWishBtn');
  const saveWishCounter = document.getElementById('saveWishCounter');
  const saveWishToast = document.getElementById('saveWishToast');
  const reactionBtns = Array.from(document.querySelectorAll('.reaction-btn'));

  const lanternBtn = document.getElementById('lanternBtn');
  const leaveReplyToggleBtn = document.getElementById('leaveReplyToggleBtn');
  const leaveReplyForm = document.getElementById('leaveReplyForm');
  const replyMessageInput = document.getElementById('replyMessageInput');
  const cancelReplyBtn = document.getElementById('cancelReplyBtn');
  const downloadCardBtn = document.getElementById('downloadCardBtn');
  const shareLinkBtn = document.getElementById('shareLinkBtn');
  const replayBtn = document.getElementById('replayBtn');
  const resetNamesBtn = document.getElementById('resetNamesBtn');
  const wishToast = document.getElementById('wishToast');

  // Application State
  const state = {
    sender: '',
    receiver: '',
    message: DEFAULT_MESSAGE,
    wishList: [{ type: 'default', text: DEFAULT_MESSAGE }],
    wishIndex: 0,
    accessTier: 'Default Only',
    activeTheme: 'gold',
    activeCardStyle: 'gold',
    activeEnvelope: null,
    serverMode: false,
    dbConnected: false,
    serverConfig: null,
    serverFriends: [],
    studioPinSession: '',
    studioUnlocked: false,
    muted: false,
    introActive: false,
    introCompleted: false,
    timers: [],
    progressInterval: null,
    currentChapter: 0,
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
  };

  const WISH_PRESETS = {
    warm: DEFAULT_MESSAGE,
    friend:
      'Thank you for being one of the brightest parts of my life. May this Christmas fill your days with laughter, cozy nights, and unforgettable adventures ahead!',
    family:
      'No matter the distance, you are always close to my heart. Wishing you a Christmas overflowing with warmth, peace, good health, and moments we will treasure forever.',
    short:
      'Merry Christmas! Wishing you golden moments, quiet peace, and a magical new year ahead.',
  };

  const BLESSINGS = [
    'May peace light every winter evening.',
    'May quiet magic find you in unexpected places.',
    'Wishing you warmth, laughter, and bright mornings.',
    'May every dream you carry bloom this coming year.',
    'Sending starlight, comfort, and endless cheer.',
    'May kindness meet you at every corner of the new year.',
    'May your home stay full of gentle laughter and warm cocoa.',
    'Wishing you golden memories that outshine the coldest winter.',
    'May every silent hope you hold begin to take flight tonight.',
    'Here is to bright horizons, steady courage, and restful nights.',
    'May gratitude and wonder walk beside you all year round.',
    'Wishing you serene snowfalls, warm hearts, and sunny tomorrows.',
    'May love arrive softly and stay warmly in every season ahead.',
    'May every small step this year lead somewhere truly wonderful.',
  ];

  const LANTERN_WISHES = [
    'May this floating light carry your heaviest worries far above the clouds.',
    'May tonight kindle a gentle hope that warms you all through the coming year.',
    'Wishing you unexpected joys, soft mornings, and doors opening effortlessly.',
    'May the people who make life feel like home stay close to your heart.',
    'May your courage burn brighter than any doubt in the year ahead.',
    'Here is to unhurried evenings, honest laughter, and deeply peaceful sleep.',
    'May every kindness you have given return to you multiplied tenfold.',
    'May this lantern guide bright opportunities straight to your doorstep.',
    'Wishing you crystal-clear dreams and the calm strength to reach every one.',
    'May every cold day this winter still hold something warm to smile about.',
    'May old aches fade gently like footprints covered in fresh December snow.',
    'Wishing you adventures that thrill your spirit and mornings filled with calm.',
    'May good health, quiet confidence, and genuine joy surround your days.',
    'May this sky wish bloom into a memory you look back on with pride.',
    'Sending light for your dark days, calm for your storms, and song for your heart.',
    'May everything you are quietly working toward take root and flourish soon.',
    'Wishing you golden friendships, safe travels, and laughter around bright tables.',
    'May the magic of tonight linger long after the holiday lights come down.',
    'May you find small miracles tucked inside ordinary Tuesday afternoons.',
    'Here is to letting go gracefully and stepping boldly into fresh beginnings.',
    'May your heart feel lighter with every snowdrift and starlit sky above.',
    'Wishing you wisdom in big choices and sweetness in little moments.',
    'May warmth greet you whenever you walk through your own front door.',
    'May a wish you thought was out of reach quietly find its way to you.',
    'Sending endless grace, deep resilience, and bright sparkles into your tomorrow.',
    'May every step you take this winter be steadied by peace and love.',
    'Wishing you songs worth humming and stories worth retelling for years.',
    'May your patience be rewarded with something even sweeter than imagined.',
    'May this paper light remind you how brightly your presence shines for others.',
    'Here is to fresh starts, gentle healing, and sunlit possibilities ahead.',
    'May serenity fill your mind like first snow blanketing a quiet pine forest.',
    'Wishing you love without measure, health without worry, and joy without end.',
    'May tonight mark the beginning of your kindest, brightest chapter yet.',
    'May every star you look up to remind you that brighter things are already on their way.',
  ];

  function createShuffleDeck(items) {
    let deck = [];
    let lastDrawn = '';
    return function drawNext() {
      if (deck.length === 0) {
        deck = items.slice();
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        if (deck.length > 1 && deck[deck.length - 1] === lastDrawn) {
          const swapIdx = Math.floor(Math.random() * (deck.length - 1));
          [deck[deck.length - 1], deck[swapIdx]] = [deck[swapIdx], deck[deck.length - 1]];
        }
      }
      const next = deck.pop();
      lastDrawn = next;
      return next;
    };
  }

  const drawRandomLanternWish = createShuffleDeck(LANTERN_WISHES);
  const drawRandomGiftBlessing = createShuffleDeck(BLESSINGS);

  // =========================================================================
  // 1. PROCEDURAL WEB AUDIO MUSIC BOX & CHIMES
  // =========================================================================
  class WinterAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.loopTimer = null;
      this.isPlaying = false;
      this.stepIndex = 0;

      // Gentle celesta arrangement (Silent Night motif + warm winter chords)
      this.melody = [
        { f: 392.0, d: 0.9, bass: 196.0 },   // G4
        { f: 440.0, d: 0.45 },               // A4
        { f: 392.0, d: 0.7 },                // G4
        { f: 329.63, d: 1.4, bass: 130.81 }, // E4
        { f: 392.0, d: 0.9, bass: 196.0 },   // G4
        { f: 440.0, d: 0.45 },               // A4
        { f: 392.0, d: 0.7 },                // G4
        { f: 329.63, d: 1.4, bass: 130.81 }, // E4
        { f: 587.33, d: 1.1, bass: 146.83 }, // D5
        { f: 587.33, d: 0.6 },               // D5
        { f: 493.88, d: 1.4, bass: 196.0 },  // B4
        { f: 523.25, d: 1.1, bass: 130.81 }, // C5
        { f: 523.25, d: 0.6 },               // C5
        { f: 392.0, d: 1.4, bass: 196.0 },   // G4
        { f: 440.0, d: 1.0, bass: 174.61 },  // A4
        { f: 440.0, d: 0.6 },                // A4
        { f: 523.25, d: 0.85 },              // C5
        { f: 493.88, d: 0.5 },               // B4
        { f: 440.0, d: 0.75 },               // A4
        { f: 392.0, d: 0.9, bass: 130.81 },  // G4
        { f: 440.0, d: 0.45 },               // A4
        { f: 392.0, d: 0.7 },                // G4
        { f: 329.63, d: 1.6, bass: 130.81 }, // E4
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = state.muted ? 0 : 0.34;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    }

    setMuted(muted) {
      if (bgMusicAudio) {
        bgMusicAudio.muted = muted;
      }
      if (firecrackers) {
        firecrackers.setSoundEnabled(!muted);
      }
      if (!this.masterGain || !this.ctx) return;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(muted ? 0 : 0.34, now + 0.18);
    }

    playBell(freq, duration = 1.4, volume = 0.22, delayOffset = 0) {
      if (!this.ensureContext() || state.muted) return;
      const now = this.ctx.currentTime + delayOffset;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      // Gentle harmonic overtone for music-box sparkle
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.14, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(volume, now + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(env);
      osc2.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(this.masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }

    playSparkleSweep() {
      if (!this.ensureContext() || state.muted) return;
      const chord = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
      chord.forEach((freq, idx) => {
        this.playBell(freq, 1.5, 0.14, idx * 0.075);
      });
    }

    startMusic() {
      if (state.muted) return;
      if (bgMusicAudio && !bgMusicAudio.error) {
        bgMusicAudio.muted = false;
        if (!bgMusicAudio.paused) {
          this.isPlaying = true;
          this.clearUnlockListeners();
          if (audioLabel && !state.muted) audioLabel.textContent = 'Sound On';
          return;
        }
        bgMusicAudio.volume = 0;
        const playPromise = bgMusicAudio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              this.isPlaying = true;
              this.clearUnlockListeners();
              if (audioLabel && !state.muted) audioLabel.textContent = 'Sound On';
              let vol = 0;
              const fadeTimer = window.setInterval(() => {
                vol = Math.min(0.62, vol + 0.05);
                bgMusicAudio.volume = vol;
                if (vol >= 0.62) window.clearInterval(fadeTimer);
              }, 85);
            })
            .catch(() => {
              // Browser blocked unmuted autoplay before first gesture: arm instant start on first interaction
              this.armFirstInteractionPlay();
            });
          return;
        }
        this.isPlaying = true;
        bgMusicAudio.volume = 0.62;
        return;
      }
      this.startFallbackMelody();
    }

    armFirstInteractionPlay() {
      if (this._armedUnlock) return;
      this._armedUnlock = true;
      if (audioLabel && !state.muted) {
        audioLabel.textContent = 'Tap for Music ♪';
      }
      const onFirstGesture = () => {
        this.clearUnlockListeners();
        if (!state.muted) {
          this.startMusic();
        }
      };
      this._unlockHandler = onFirstGesture;
      window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
      window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
      window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
    }

    clearUnlockListeners() {
      if (!this._unlockHandler) return;
      window.removeEventListener('pointerdown', this._unlockHandler, { capture: true });
      window.removeEventListener('keydown', this._unlockHandler, { capture: true });
      window.removeEventListener('touchstart', this._unlockHandler, { capture: true });
      this._unlockHandler = null;
      this._armedUnlock = false;
    }

    startFallbackMelody() {
      this.clearUnlockListeners();
      if (audioLabel && !state.muted) {
        audioLabel.textContent = 'Sound On';
      }
      if (!this.ensureContext() || this.isPlaying) return;
      this.isPlaying = true;
      this.scheduleNextNote();
    }

    scheduleNextNote() {
      if (!this.isPlaying) return;
      const note = this.melody[this.stepIndex % this.melody.length];
      if (!state.muted) {
        this.playBell(note.f, note.d * 1.65, 0.2);
        if (note.bass) {
          this.playBell(note.bass, 2.2, 0.11);
        }
      }
      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(() => this.scheduleNextNote(), note.d * 820);
    }
  }

  const audio = new WinterAudioEngine();
  const firecrackers = window.FirecrackerEffect
    ? window.FirecrackerEffect({ zIndex: 8, soundEnabled: !state.muted })
    : null;

  // =========================================================================
  // 2. DUAL CANVAS SYSTEM (STARFIELD + PARTICLE BURSTS + LANTERNS)
  // =========================================================================
  const stars = [];
  const shootingStars = [];
  const particles = [];
  const lanterns = [];
  const fallingGifts = [];
  let santaFlight = null;
  const santaRoamer = {
    active: false,
    x: 180,
    y: 95,
    targetX: 480,
    targetY: 95,
    vx: 1.6,
    vy: 0,
    angle: 0,
    speed: 1.85,
    facing: 1,
    visualFacing: 1,
    nextWaypointAt: 0,
    nextDropAt: 0,
  };

  const isMobilePerf = () =>
    window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;

  function resizeCanvases() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, isMobilePerf() ? 1.25 : 2);

    [skyCanvas, fxCanvas].forEach((canvas) => {
      canvas.width = Math.floor(state.width * state.dpr);
      canvas.height = Math.floor(state.height * state.dpr);
      canvas.style.width = `${state.width}px`;
      canvas.style.height = `${state.height}px`;
    });

    skyCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    fxCtx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  }

  function seedAtmosphere() {
    stars.length = 0;

    const starCount = Math.min(130, Math.floor((state.width * state.height) / 11000));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * state.width,
        y: Math.random() * state.height * 0.78,
        r: Math.random() * 1.6 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.008,
        warm: Math.random() > 0.72,
      });
    }
  }

  function spawnBurst(x, y, count = 48, goldRatio = 0.75) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 5.2;
      const isGold = Math.random() < goldRatio;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 1.4 + Math.random() * 2.8,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        color: isGold ? '255, 224, 144' : '228, 72, 92',
      });
    }
  }

  function launchFirework(targetX, targetY) {
    if (firecrackers) {
      firecrackers.launchAt(targetX, targetY);
    }
  }

  function spawnMultiColorBurst(x, y, count = 64, palette = ['255, 224, 144', '235, 86, 102']) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 5.8;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        r: 1.5 + Math.random() * 2.6,
        life: 1,
        decay: 0.011 + Math.random() * 0.014,
        color: palette[i % palette.length],
      });
    }
  }
  function spawnParachuteGift(x, y) {
    const giftThemes = [
      { box: '#b82334', ribbon: '#ffe291', chute: 'rgba(255, 240, 200, 0.9)' },
      { box: '#195c48', ribbon: '#ffd46e', chute: 'rgba(220, 72, 90, 0.88)' },
      { box: '#c48324', ribbon: '#fff5d4', chute: 'rgba(130, 235, 205, 0.88)' },
    ];
    const theme = giftThemes[Math.floor(Math.random() * giftThemes.length)];
    fallingGifts.push({
      x,
      y,
      vy: 1.05 + Math.random() * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
      tilt: 0,
      theme,
      caught: false,
    });
  }

  function pickSantaWaypoint() {
    const w = state.width || window.innerWidth;
    const h = state.height || window.innerHeight;
    const zone = Math.random();
    const currentlyLeft = santaRoamer.x < w * 0.5;
    if (zone < 0.58) {
      // Sweeping figure-8 sky passage favoring opposite side for long graceful arcs
      const targetBandX = currentlyLeft ? 0.62 + Math.random() * 0.22 : 0.16 + Math.random() * 0.22;
      santaRoamer.targetX = w * targetBandX;
      santaRoamer.targetY = h * (0.1 + Math.random() * 0.15);
    } else if (zone < 0.84) {
      // Wide scenic lateral arc beside the wish card
      const onLeft = !currentlyLeft && Math.random() > 0.3;
      santaRoamer.targetX = onLeft ? w * (0.15 + Math.random() * 0.12) : w * (0.73 + Math.random() * 0.12);
      santaRoamer.targetY = h * (0.18 + Math.random() * 0.34);
    } else {
      // High glide across upper moonlit sky
      santaRoamer.targetX = w * (0.2 + Math.random() * 0.6);
      santaRoamer.targetY = h * (0.11 + Math.random() * 0.18);
    }
    santaRoamer.nextWaypointAt = performance.now() + 5200 + Math.random() * 3200;
  }

  function triggerSantaFlyby(dropGifts = true) {
    if (!sleighTrack) return;
    santaRoamer.active = false;
    sleighTrack.classList.remove('roam-mode', 'fly');
    sleighTrack.style.transform = '';
    void sleighTrack.offsetWidth;
    sleighTrack.classList.add('fly');

    santaFlight = {
      startTime: performance.now(),
      duration: 13500,
      drops: [0.18, 0.36, 0.56, 0.74],
      droppedIndex: 0,
      dropGifts,
    };
  }

  function enableSantaAutoRoam() {
    if (!sleighTrack) return;
    const w = state.width || window.innerWidth;
    const h = state.height || window.innerHeight;
    let startX = w * 0.18;
    let startY = h * 0.14;

    if (sleighTrack.classList.contains('fly')) {
      const rect = sleighTrack.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      if (rect.width > 40 && cx > 90 && cx < w - 90) {
        startX = cx;
        startY = Math.max(58, Math.min(h * 0.42, cy));
      }
    }

    santaFlight = null;
    sleighTrack.classList.remove('fly');
    sleighTrack.classList.add('roam-mode');
    santaRoamer.active = true;
    santaRoamer.x = startX;
    santaRoamer.y = startY;
    santaRoamer.angle = 0.05;
    santaRoamer.speed = 1.85;
    santaRoamer.vx = 1.85;
    santaRoamer.vy = 0.1;
    santaRoamer.facing = 1;
    santaRoamer.visualFacing = 1;
    pickSantaWaypoint();
    santaRoamer.nextDropAt = performance.now() + 3000;
  }

  function disableSantaRoamer() {
    santaRoamer.active = false;
    santaFlight = null;
    if (sleighTrack) {
      sleighTrack.classList.remove('roam-mode', 'fly');
      sleighTrack.style.transform = '';
    }
  }

  function dropGiftsFromSanta(count = 3) {
    const rect = sleighTrack && santaRoamer.active ? sleighTrack.getBoundingClientRect() : null;
    const baseX = rect && rect.width > 20
      ? (santaRoamer.facing >= 0 ? rect.left + rect.width * 0.24 : rect.right - rect.width * 0.24)
      : santaRoamer.active ? santaRoamer.x : state.width * 0.5;
    const baseY = rect && rect.width > 20
      ? rect.top + rect.height * 0.72
      : santaRoamer.active ? santaRoamer.y + 18 : state.height * 0.16;
    for (let i = 0; i < count; i++) {
      scheduleTimer(() => {
        const offsetX = (i - (count - 1) / 2) * 48 + (Math.random() - 0.5) * 20;
        spawnParachuteGift(Math.max(50, Math.min(state.width - 50, baseX + offsetX)), baseY);
      }, i * 210);
    }
  }

  function spawnLantern(customX) {
    const lanternPalettes = [
      { top: '#b82534', mid: '#f29944', glow: '#fff2c2' },
      { top: '#9c1b29', mid: '#e85a4a', glow: '#ffdfba' },
      { top: '#b8681f', mid: '#f2b850', glow: '#fff7d4' },
      { top: '#185c52', mid: '#e8aa54', glow: '#fff1c9' },
    ];
    const palette = lanternPalettes[Math.floor(Math.random() * lanternPalettes.length)];
    const x = typeof customX === 'number'
      ? customX
      : state.width * (0.16 + Math.random() * 0.68);
    lanterns.push({
      x,
      y: state.height - 22 - Math.random() * 24,
      vy: 0.78 + Math.random() * 0.68,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.38 + Math.random() * 0.35,
      scale: 0.72 + Math.random() * 0.48,
      alpha: 0.96,
      palette,
    });
  }

  let frameTick = 0;
  let mainLoopTimer = 0;
  let mainLoopRafId = 0;
  function scheduleMainLoop() {
    if (state.introActive || document.hidden) {
      mainLoopRafId = 0;
      if (!mainLoopTimer) {
        mainLoopTimer = window.setTimeout(() => {
          mainLoopTimer = 0;
          if (!mainLoopRafId) mainLoopRafId = requestAnimationFrame(renderLoop);
        }, 200);
      }
      return;
    }
    mainLoopRafId = requestAnimationFrame(renderLoop);
  }

  function renderLoop() {
    mainLoopRafId = 0;
    if (state.introActive || document.hidden) {
      scheduleMainLoop();
      return;
    }
    frameTick += 1;
    const { width: w, height: h } = state;

    // 1. Sky + Stars (skipped when painted Winter Snow Scene background is active)
    skyCtx.clearRect(0, 0, w, h);

    if (!document.getElementById('winterBgCanvas')) {
      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.35 + Math.sin(s.phase) * 0.45;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        skyCtx.fillStyle = s.warm
          ? `rgba(255, 232, 168, ${Math.max(0.1, alpha)})`
          : `rgba(232, 244, 255, ${Math.max(0.1, alpha)})`;
        skyCtx.fill();
      }

      // Subtle constellation lines connecting nearby warm stars
      const warmStars = stars.filter((st) => st.warm).slice(0, 26);
      skyCtx.strokeStyle = 'rgba(234, 185, 92, 0.11)';
      skyCtx.lineWidth = 0.8;
      for (let i = 0; i < warmStars.length; i++) {
        for (let j = i + 1; j < warmStars.length; j++) {
          const dx = warmStars[i].x - warmStars[j].x;
          const dy = warmStars[i].y - warmStars[j].y;
          if (dx * dx + dy * dy < 16500) {
            skyCtx.beginPath();
            skyCtx.moveTo(warmStars[i].x, warmStars[i].y);
            skyCtx.lineTo(warmStars[j].x, warmStars[j].y);
            skyCtx.stroke();
          }
        }
      }

      // Occasional shooting star
      if (Math.random() < 0.004 && shootingStars.length < 2) {
        shootingStars.push({
          x: Math.random() * w * 0.65,
          y: Math.random() * h * 0.3,
          vx: 7 + Math.random() * 4,
          vy: 2.5 + Math.random() * 2,
          life: 1,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.022;
        if (st.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }
        const grad = skyCtx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
        grad.addColorStop(0, `rgba(255, 243, 198, ${st.life})`);
        grad.addColorStop(1, 'rgba(255, 243, 198, 0)');
        skyCtx.strokeStyle = grad;
        skyCtx.lineWidth = 1.8;
        skyCtx.beginPath();
        skyCtx.moveTo(st.x, st.y);
        skyCtx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
        skyCtx.stroke();
      }
    }

    // Subtle Arctic / Snowy Horizon Mist Veil
    if (state.activeTheme === 'antarctic' || state.activeTheme === 'snowy') {
      const mistGrad = skyCtx.createLinearGradient(0, h - 180, 0, h);
      mistGrad.addColorStop(0, 'rgba(180, 225, 250, 0)');
      mistGrad.addColorStop(0.65, state.activeTheme === 'antarctic' ? 'rgba(140, 212, 248, 0.08)' : 'rgba(218, 238, 252, 0.1)');
      mistGrad.addColorStop(1, 'rgba(200, 232, 250, 0.03)');
      skyCtx.fillStyle = mistGrad;
      skyCtx.fillRect(0, h - 180, w, 180);
    }

    // 2. FX Canvas: Santa Sleigh Trail, Falling Parachute Gifts, Lanterns, Fireworks & Particles
    fxCtx.clearRect(0, 0, w, h);

    if (santaRoamer.active && sleighTrack) {
      const now = performance.now();
      const dx = santaRoamer.targetX - santaRoamer.x;
      const dy = santaRoamer.targetY - santaRoamer.y;
      const distSq = dx * dx + dy * dy;

      if (distSq < 4900 || now >= santaRoamer.nextWaypointAt) {
        pickSantaWaypoint();
      }

      const halfW = sleighTrack.offsetWidth ? sleighTrack.offsetWidth / 2 : 145;
      const halfH = sleighTrack.offsetHeight ? sleighTrack.offsetHeight / 2 : 48;
      const safeMarginX = Math.max(105, Math.min(w * 0.24, halfW * 0.85));
      const safeMarginY = Math.max(54, halfH + 16);
      const bottomLimit = h - Math.max(94, safeMarginY);

      // Soft aerodynamic perimeter avoidance + smooth curvature-capped turning
      let steerX = dx;
      let steerY = dy;
      const edgePad = 65;
      if (santaRoamer.x < safeMarginX + edgePad) steerX += (safeMarginX + edgePad - santaRoamer.x) * 3.5;
      if (santaRoamer.x > w - safeMarginX - edgePad) steerX -= (santaRoamer.x - (w - safeMarginX - edgePad)) * 3.5;
      if (santaRoamer.y < safeMarginY + 35) steerY += (safeMarginY + 35 - santaRoamer.y) * 3.5;
      if (santaRoamer.y > bottomLimit - 45) steerY -= (santaRoamer.y - (bottomLimit - 45)) * 3.5;

      const desiredAngle = Math.atan2(steerY, steerX);
      const angleDiff = Math.atan2(
        Math.sin(desiredAngle - santaRoamer.angle),
        Math.cos(desiredAngle - santaRoamer.angle)
      );
      const turnStep = Math.max(-0.026, Math.min(0.026, angleDiff * 0.022));
      santaRoamer.angle += turnStep;

      // Natural glide cadence: slows smoothly into banks, accelerates slightly on long straight glides
      const turnSharpness = Math.min(1, Math.abs(angleDiff) / 1.4);
      const hoofSurge = 1 + Math.sin(frameTick * 0.072) * 0.055;
      const targetSpeed = (2.18 - turnSharpness * 0.82) * hoofSurge;
      santaRoamer.speed += (targetSpeed - santaRoamer.speed) * 0.036;

      santaRoamer.vx = Math.cos(santaRoamer.angle) * santaRoamer.speed;
      santaRoamer.vy = Math.sin(santaRoamer.angle) * santaRoamer.speed;

      santaRoamer.x = Math.max(safeMarginX, Math.min(w - safeMarginX, santaRoamer.x + santaRoamer.vx));
      santaRoamer.y = Math.max(safeMarginY, Math.min(bottomLimit, santaRoamer.y + santaRoamer.vy));

      if (santaRoamer.vx > 0.42) {
        santaRoamer.facing = 1;
      } else if (santaRoamer.vx < -0.42) {
        santaRoamer.facing = -1;
      }

      // Smooth eased turnaround banking (never squishes flat like cardboard)
      santaRoamer.visualFacing += (santaRoamer.facing - santaRoamer.visualFacing) * 0.068;
      const absFace = Math.abs(santaRoamer.visualFacing);
      const easedAbs = Math.max(0.28, Math.pow(absFace, 0.72));
      const scaleX = santaRoamer.visualFacing >= 0 ? easedAbs : -easedAbs;

      // Natural air-current vertical drift & aerodynamic climb/bank pitch
      const depthScale = 0.94 + Math.sin(frameTick * 0.014) * 0.055 + (1 - easedAbs) * 0.05;
      const glidePitch = santaRoamer.vy * 4.2 - turnStep * 140;
      const tiltDeg = Math.max(-12, Math.min(12, glidePitch)) * santaRoamer.facing;
      const bobY = Math.sin(frameTick * 0.042) * 3.4 + Math.sin(frameTick * 0.095) * 1.3;

      sleighTrack.style.transform = `translate3d(${(santaRoamer.x - halfW).toFixed(1)}px, ${(santaRoamer.y - halfH + bobY).toFixed(1)}px, 0) scale(${(scaleX * depthScale).toFixed(3)}, ${depthScale.toFixed(3)}) rotate(${tiltDeg.toFixed(1)}deg)`;

      // Dense sparkling white + golden magic stardust wake anchored directly to rendered sleigh
      const rect = sleighTrack.getBoundingClientRect();
      if (rect.width > 20) {
        const trailX =
          santaRoamer.facing >= 0
            ? rect.left + rect.width * 0.16
            : rect.right - rect.width * 0.16;
        const trailY = rect.top + rect.height * 0.64;

        particles.push({
          x: trailX + (Math.random() - 0.5) * 14,
          y: trailY + (Math.random() - 0.5) * 14,
          vx: -santaRoamer.facing * (0.55 + Math.random() * 0.9),
          vy: 0.18 + Math.random() * 0.44,
          r: 1 + Math.random() * 1.9,
          life: 0.94,
          decay: 0.017,
          color: Math.random() > 0.42 ? '245, 250, 255' : '255, 226, 148',
        });

        if (frameTick % 2 === 0) {
          const hoofX =
            santaRoamer.facing >= 0
              ? rect.left + rect.width * 0.56
              : rect.right - rect.width * 0.56;
          particles.push({
            x: hoofX + (Math.random() - 0.5) * 16,
            y: rect.top + rect.height * 0.54 + (Math.random() - 0.5) * 10,
            vx: -santaRoamer.facing * (0.45 + Math.random() * 0.7),
            vy: 0.22 + Math.random() * 0.38,
            r: 0.9 + Math.random() * 1.4,
            life: 0.85,
            decay: 0.02,
            color: Math.random() > 0.5 ? '245, 250, 255' : '255, 226, 148',
          });
        }
      }

      // Periodically drop a wrapped gift directly from under the sleigh while cruising
      if (now >= santaRoamer.nextDropAt) {
        const dropX = rect.width > 20
          ? (santaRoamer.facing >= 0 ? rect.left + rect.width * 0.24 : rect.right - rect.width * 0.24)
          : santaRoamer.x;
        const dropY = rect.width > 20 ? rect.top + rect.height * 0.72 : santaRoamer.y + 18;
        spawnParachuteGift(Math.max(55, Math.min(w - 55, dropX)), dropY);
        santaRoamer.nextDropAt = now + 7500 + Math.random() * 4000;
      }
    }

    if (santaFlight) {
      const elapsed = performance.now() - santaFlight.startTime;
      const progress = elapsed / santaFlight.duration;
      if (progress >= 1) {
        santaFlight = null;
      } else {
        const rect = sleighTrack ? sleighTrack.getBoundingClientRect() : null;
        if (rect && rect.width > 20 && rect.right > -40 && rect.left < w + 40) {
          const sleighBackX = rect.left + rect.width * 0.16;
          const sleighBackY = rect.top + rect.height * 0.64;

          for (let k = 0; k < 2; k++) {
            particles.push({
              x: (k === 0 ? sleighBackX : rect.left + rect.width * 0.55) + (Math.random() - 0.5) * 20,
              y: (k === 0 ? sleighBackY : rect.top + rect.height * 0.54) + (Math.random() - 0.5) * 14,
              vx: -0.9 - Math.random() * 1.2,
              vy: 0.2 + Math.random() * 0.5,
              r: 1.1 + Math.random() * 1.9,
              life: 0.95,
              decay: 0.018,
              color: k === 0 ? '245, 250, 255' : '255, 226, 148',
            });
          }

          if (
            santaFlight.dropGifts &&
            santaFlight.droppedIndex < santaFlight.drops.length &&
            progress >= santaFlight.drops[santaFlight.droppedIndex]
          ) {
            const dropX = Math.max(60, Math.min(w - 60, rect.left + rect.width * 0.24));
            spawnParachuteGift(dropX, rect.top + rect.height * 0.72);
            santaFlight.droppedIndex += 1;
          }
        }
      }
    }

    for (let i = fallingGifts.length - 1; i >= 0; i--) {
      const g = fallingGifts[i];
      g.swayPhase += 0.032;
      g.y += g.vy;
      g.x += Math.sin(g.swayPhase) * 0.65;
      g.tilt = Math.sin(g.swayPhase) * 0.12;

      if (frameTick % 8 === 0) {
        particles.push({
          x: g.x,
          y: g.y + 8,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.2,
          r: 1.3,
          life: 0.65,
          decay: 0.028,
          color: '255, 228, 154',
        });
      }

      if (g.y >= h - 70 || g.caught) {
        spawnMultiColorBurst(g.x, Math.min(g.y, h - 75), 34, ['255, 224, 144', '228, 72, 92']);
        fallingGifts.splice(i, 1);
        continue;
      }

      fxCtx.save();
      fxCtx.translate(g.x, g.y);
      fxCtx.rotate(g.tilt);

      // Parachute canopy
      fxCtx.beginPath();
      fxCtx.arc(0, -18, 15, Math.PI, 0, false);
      fxCtx.closePath();
      fxCtx.fillStyle = g.theme.chute;
      fxCtx.fill();

      // Parachute strings
      fxCtx.strokeStyle = 'rgba(255, 241, 194, 0.72)';
      fxCtx.lineWidth = 1;
      fxCtx.beginPath();
      fxCtx.moveTo(-13, -18);
      fxCtx.lineTo(-5, 0);
      fxCtx.moveTo(13, -18);
      fxCtx.lineTo(5, 0);
      fxCtx.stroke();

      // Wrapped gift box
      fxCtx.fillStyle = g.theme.box;
      fxCtx.fillRect(-10, 0, 20, 18);
      fxCtx.strokeStyle = 'rgba(255, 240, 192, 0.5)';
      fxCtx.lineWidth = 1;
      fxCtx.strokeRect(-10, 0, 20, 18);

      // Gift ribbons
      fxCtx.fillStyle = g.theme.ribbon;
      fxCtx.fillRect(-2.5, 0, 5, 18);
      fxCtx.fillRect(-10, 7, 20, 4);

      fxCtx.restore();
    }

    for (let i = lanterns.length - 1; i >= 0; i--) {
      const l = lanterns[i];
      l.swayPhase += 0.025;
      l.y -= l.vy;
      l.x += Math.sin(l.swayPhase) * (l.swayAmp || 0.55);
      if (l.y < h * 0.16) {
        l.alpha -= 0.012;
      }
      if (l.alpha <= 0 || l.y < -40) {
        lanterns.splice(i, 1);
        continue;
      }

      if (frameTick % 12 === 0 && l.alpha > 0.4) {
        particles.push({
          x: l.x + (Math.random() - 0.5) * 6,
          y: l.y + 14 * l.scale,
          vx: (Math.random() - 0.5) * 0.35,
          vy: 0.25 + Math.random() * 0.35,
          r: 1.1,
          life: 0.7,
          decay: 0.025,
          color: '255, 224, 144',
        });
      }

      const pal = l.palette || { top: '#c8343d', mid: '#f49d46', glow: '#fff1bd' };
      fxCtx.save();
      fxCtx.translate(l.x, l.y);
      fxCtx.scale(l.scale, l.scale);
      fxCtx.globalAlpha = l.alpha;

      const glow = fxCtx.createRadialGradient(0, 0, 2, 0, 0, 34);
      glow.addColorStop(0, 'rgba(255, 224, 140, 0.85)');
      glow.addColorStop(0.5, 'rgba(234, 155, 62, 0.25)');
      glow.addColorStop(1, 'rgba(234, 155, 62, 0)');
      fxCtx.fillStyle = glow;
      fxCtx.beginPath();
      fxCtx.arc(0, 0, 34, 0, Math.PI * 2);
      fxCtx.fill();

      // Lantern body
      const bodyGrad = fxCtx.createLinearGradient(0, -14, 0, 14);
      bodyGrad.addColorStop(0, pal.top);
      bodyGrad.addColorStop(0.65, pal.mid);
      bodyGrad.addColorStop(1, pal.glow);
      fxCtx.fillStyle = bodyGrad;
      fxCtx.beginPath();
      fxCtx.moveTo(-10, -13);
      fxCtx.lineTo(10, -13);
      fxCtx.lineTo(7, 13);
      fxCtx.lineTo(-7, 13);
      fxCtx.closePath();
      fxCtx.fill();
      fxCtx.restore();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      fxCtx.fillStyle = `rgba(${p.color}, ${p.life})`;
      fxCtx.fill();
    }

    scheduleMainLoop();
  }

  // =========================================================================
  // 3. ENCRYPTION, HOST CONFIG LOCK & TEXT BINDING
  // =========================================================================
  function formatName(raw) {
    return raw.trim().replace(/\s+/g, ' ');
  }

  function normalizeKeyPart(raw) {
    return formatName(raw || '').toLowerCase();
  }

  function bytesToUrlB64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function urlB64ToBytes(str) {
    let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  function utf8Encode(str) {
    return new TextEncoder().encode(str);
  }

  function utf8Decode(bytes) {
    return new TextDecoder().decode(bytes);
  }

  function randomBytes(len) {
    const out = new Uint8Array(len);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(out);
    } else {
      for (let i = 0; i < len; i++) out[i] = Math.floor(Math.random() * 256);
    }
    return out;
  }

  // Deterministic 64-bit mixing MAC + keystream for environments without crypto.subtle (e.g., file://)
  function fnv64Pair(bytes, seedOffset = 0) {
    let h1 = (0x811c9dc5 ^ seedOffset) >>> 0;
    let h2 = (0x9e3779b9 ^ (seedOffset * 31)) >>> 0;
    for (let i = 0; i < bytes.length; i++) {
      h1 ^= bytes[i];
      h1 = Math.imul(h1, 0x01000193) >>> 0;
      h2 ^= bytes[i] ^ (i & 0xff);
      h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    return [h1, h2];
  }

  function liteKeystream(secretBytes, saltBytes, length) {
    const seedInput = new Uint8Array(secretBytes.length + saltBytes.length);
    seedInput.set(secretBytes, 0);
    seedInput.set(saltBytes, secretBytes.length);
    let [s1, s2] = fnv64Pair(seedInput, 17);
    const stream = new Uint8Array(length);
    for (let i = 0; i < length; i++) {
      s1 ^= s1 << 13;
      s1 ^= s1 >>> 17;
      s1 ^= s1 << 5;
      s2 = (Math.imul(s2, 1664525) + 1013904223) >>> 0;
      stream[i] = ((s1 ^ s2) >>> ((i % 4) * 8)) & 0xff;
    }
    return stream;
  }

  function buildSecretString(sender, receiver, passcode) {
    return `${normalizeKeyPart(sender)}|${normalizeKeyPart(receiver)}|${(passcode || '').trim()}`;
  }

  async function deriveAesKey(secret, saltBytes) {
    const baseKey = await window.crypto.subtle.importKey(
      'raw',
      utf8Encode(secret),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );
    return window.crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: saltBytes,
        iterations: 100000,
        hash: 'SHA-256',
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function computeFriendId(sender, receiver) {
    const raw = `${normalizeKeyPart(sender)}|${normalizeKeyPart(receiver)}`;
    if (window.crypto && window.crypto.subtle) {
      const hashBuf = await window.crypto.subtle.digest('SHA-256', utf8Encode(raw));
      return Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 16);
    }
    const [h1, h2] = fnv64Pair(utf8Encode(raw), 42);
    return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
  }

  async function encryptWishToken({ sender, receiver, wishes, message, passcode, hint, includeDefaults = true, locked = true }) {
    const cleanHint = (hint || '').trim();
    const cleanWishes = Array.isArray(wishes) && wishes.length
      ? wishes.map((w) => w.trim()).filter(Boolean)
      : [String(message || DEFAULT_MESSAGE).trim()];
    const fid = await computeFriendId(sender, receiver);
    const ts = Date.now();

    if (!locked) {
      const openEnv = {
        v: 1,
        m: 'open',
        fid,
        ts,
        s: formatName(sender),
        r: formatName(receiver),
        wishes: cleanWishes,
        inc: includeDefaults ? 1 : 0,
        h: cleanHint,
      };
      return bytesToUrlB64(utf8Encode(JSON.stringify(openEnv)));
    }

    const secret = buildSecretString(sender, receiver, passcode);
    const payloadBytes = utf8Encode(
      JSON.stringify({
        s: formatName(sender),
        r: formatName(receiver),
        wishes: cleanWishes,
        inc: includeDefaults ? 1 : 0,
      })
    );
    const salt = randomBytes(16);

    if (window.crypto && window.crypto.subtle) {
      const iv = randomBytes(12);
      const key = await deriveAesKey(secret, salt);
      const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, payloadBytes);
      const env = {
        v: 1,
        m: 'aes',
        p: passcode && passcode.trim() ? 1 : 0,
        fid,
        ts,
        h: cleanHint,
        s: bytesToUrlB64(salt),
        i: bytesToUrlB64(iv),
        c: bytesToUrlB64(new Uint8Array(cipherBuf)),
      };
      return bytesToUrlB64(utf8Encode(JSON.stringify(env)));
    }

    // Fallback authenticated stream cipher for non-HTTPS/file:// environments
    const secretBytes = utf8Encode(secret);
    const stream = liteKeystream(secretBytes, salt, payloadBytes.length);
    const cipher = new Uint8Array(payloadBytes.length);
    for (let i = 0; i < payloadBytes.length; i++) {
      cipher[i] = payloadBytes[i] ^ stream[i];
    }
    const macInput = new Uint8Array(secretBytes.length + salt.length + payloadBytes.length);
    macInput.set(secretBytes, 0);
    macInput.set(salt, secretBytes.length);
    macInput.set(payloadBytes, secretBytes.length + salt.length);
    const [mac1, mac2] = fnv64Pair(macInput, 99);
    const env = {
      v: 1,
      m: 'lite',
      p: passcode && passcode.trim() ? 1 : 0,
      fid,
      ts,
      h: cleanHint,
      s: bytesToUrlB64(salt),
      t: `${mac1.toString(16)}-${mac2.toString(16)}`,
      c: bytesToUrlB64(cipher),
    };
    return bytesToUrlB64(utf8Encode(JSON.stringify(env)));
  }

  function parseWishToken(token) {
    if (!token) return null;
    try {
      const jsonStr = utf8Decode(urlB64ToBytes(token));
      const obj = JSON.parse(jsonStr);
      if (obj && obj.v === 1 && obj.m) return obj;
    } catch {
      return null;
    }
    return null;
  }

  async function decryptWishEnvelope(env, sender, receiver, passcode) {
    if (!env) return null;
    if (env.m === 'open') {
      const wishes = Array.isArray(env.wishes) && env.wishes.length
        ? env.wishes
        : [env.msg || DEFAULT_MESSAGE];
      return {
        sender: formatName(sender) || env.s,
        receiver: formatName(receiver) || env.r,
        wishes,
        includeDefaults: env.inc !== 0,
      };
    }

    const secret = buildSecretString(sender, receiver, passcode);
    const salt = urlB64ToBytes(env.s);
    const cipher = urlB64ToBytes(env.c);

    try {
      let plainBytes;
      if (env.m === 'aes') {
        if (!window.crypto || !window.crypto.subtle) return null;
        const iv = urlB64ToBytes(env.i);
        const key = await deriveAesKey(secret, salt);
        const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
        plainBytes = new Uint8Array(plainBuf);
      } else if (env.m === 'lite') {
        const secretBytes = utf8Encode(secret);
        const stream = liteKeystream(secretBytes, salt, cipher.length);
        plainBytes = new Uint8Array(cipher.length);
        for (let i = 0; i < cipher.length; i++) {
          plainBytes[i] = cipher[i] ^ stream[i];
        }
        const macInput = new Uint8Array(secretBytes.length + salt.length + plainBytes.length);
        macInput.set(secretBytes, 0);
        macInput.set(salt, secretBytes.length);
        macInput.set(plainBytes, secretBytes.length + salt.length);
        const [mac1, mac2] = fnv64Pair(macInput, 99);
        if (`${mac1.toString(16)}-${mac2.toString(16)}` !== env.t) {
          return null;
        }
      } else {
        return null;
      }

      const payload = JSON.parse(utf8Decode(plainBytes));
      if (
        normalizeKeyPart(payload.s) !== normalizeKeyPart(sender) ||
        normalizeKeyPart(payload.r) !== normalizeKeyPart(receiver)
      ) {
        return null;
      }
      const wishes = Array.isArray(payload.wishes) && payload.wishes.length
        ? payload.wishes
        : [payload.msg || DEFAULT_MESSAGE];
      return {
        sender: payload.s,
        receiver: payload.r,
        wishes,
        includeDefaults: payload.inc !== 0,
      };
    } catch {
      return null;
    }
  }

  // Storage helpers for Default Wishes, Added Friends, Visits & Replies
  const STORAGE_DEFAULTS_KEY = 'christmas_wish_default_list_v2';
  const STORAGE_FRIENDS_KEY = 'christmas_wish_friends_v1';
  const STORAGE_REMOVED_KEY = 'christmas_wish_removed_friends_v1';
  const STORAGE_VISITS_KEY = 'christmas_wish_visits_v1';
  const STORAGE_REPLIES_KEY = 'christmas_wish_replies_v1';

  function getRemovedFriendsState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_REMOVED_KEY) || '{}');
      return {
        clearedAt: Number(parsed.clearedAt) || 0,
        removedFids: parsed.removedFids && typeof parsed.removedFids === 'object' ? parsed.removedFids : {},
      };
    } catch {
      return { clearedAt: 0, removedFids: {} };
    }
  }

  function markLocalFriendRemoved(fid) {
    const cur = getRemovedFriendsState();
    if (fid) cur.removedFids[fid] = Date.now();
    localStorage.setItem(STORAGE_REMOVED_KEY, JSON.stringify(cur));
  }

  function markLocalFriendRestored(fid) {
    const cur = getRemovedFriendsState();
    if (fid && cur.removedFids[fid]) {
      delete cur.removedFids[fid];
      localStorage.setItem(STORAGE_REMOVED_KEY, JSON.stringify(cur));
    }
  }

  function markLocalFriendsCleared() {
    const cur = getRemovedFriendsState();
    cur.clearedAt = Date.now();
    localStorage.setItem(STORAGE_REMOVED_KEY, JSON.stringify(cur));
  }

  function isEnvelopeLocallyRemoved(env, fidOverride) {
    if (!env) return false;
    const cur = getRemovedFriendsState();
    const fid = fidOverride || env.fid;
    const ts = Number(env.ts) || 0;
    if (cur.clearedAt > 0 && (ts === 0 || cur.clearedAt >= ts)) return true;
    if (fid && cur.removedFids[fid] && (ts === 0 || cur.removedFids[fid] >= ts)) return true;
    return false;
  }

  function getDefaultWishes() {
    if (state.serverMode && state.serverConfig && Array.isArray(state.serverConfig.defaultWishes) && state.serverConfig.defaultWishes.length) {
      return state.serverConfig.defaultWishes.slice();
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_DEFAULTS_KEY) || 'null');
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {
      // ignore
    }
    return CONFIG_DEFAULTS.slice();
  }

  async function saveDefaultWishes(list) {
    const clean = list.map((w) => w.trim()).filter(Boolean);
    const finalDefaults = clean.length ? clean : CONFIG_DEFAULTS;
    localStorage.setItem(STORAGE_DEFAULTS_KEY, JSON.stringify(finalDefaults));
    if (state.serverConfig) {
      state.serverConfig.defaultWishes = finalDefaults;
    }
    if (state.serverMode && state.studioPinSession) {
      try {
        await fetch('/api/admin/defaults', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-studio-pin': state.studioPinSession,
          },
          body: JSON.stringify({ defaultWishes: finalDefaults }),
        });
      } catch {
        // Ignore transient network errors
      }
    }
  }

  function getConfiguredFriends() {
    const fromConfig = Array.isArray(HOST_CONFIG.friends)
      ? HOST_CONFIG.friends
      : Array.isArray(HOST_CONFIG.lockedWishes)
        ? HOST_CONFIG.lockedWishes
        : [];
    let fromLocal = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_FRIENDS_KEY) || '[]');
      if (Array.isArray(parsed)) fromLocal = parsed;
    } catch {
      fromLocal = [];
    }
    // Local studio entries override matching sender+receiver from config
    const map = new Map();
    [...fromConfig, ...fromLocal].forEach((item) => {
      if (!item || !item.sender || !item.receiver) return;
      const key = `${normalizeKeyPart(item.sender)}|${normalizeKeyPart(item.receiver)}`;
      map.set(key, item);
    });
    return Array.from(map.values());
  }

  function pickRandomDefaultWish() {
    const defaults = getDefaultWishes().map((w) => w.trim()).filter(Boolean);
    if (!defaults.length) return DEFAULT_MESSAGE;
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  function buildWishItems(personalWishes = [], includeDefaults = true) {
    const items = [];
    personalWishes.forEach((txt) => {
      if (txt && txt.trim()) items.push({ type: 'personal', text: txt.trim() });
    });
    if (includeDefaults || items.length === 0) {
      items.push({ type: 'default', text: pickRandomDefaultWish() });
    }
    if (!items.length) {
      items.push({ type: 'default', text: DEFAULT_MESSAGE });
    }
    return items;
  }

  function matchConfigWish(sender, receiver, passcode) {
    const friends = getConfiguredFriends();
    const nSender = normalizeKeyPart(sender);
    const nReceiver = normalizeKeyPart(receiver);
    const found = friends.find(
      (item) => normalizeKeyPart(item.sender) === nSender && normalizeKeyPart(item.receiver) === nReceiver
    );

    if (!found) {
      if (HOST_CONFIG.allowUnlistedDefaults === false || HOST_CONFIG.strictHostLock === true) {
        return {
          error:
            'This private Christmas site is locked by the host. Only invited friends with matching names or a private wish link can open it.',
        };
      }
      // Unlisted person: can ONLY view Default Wishes
      return {
        sender: formatName(sender),
        receiver: formatName(receiver),
        wishList: buildWishItems([], true),
        accessTier: 'Default Only',
      };
    }

    const expectedPin = (found.passcode || '').trim();
    if (expectedPin && (passcode || '').trim() !== expectedPin) {
      return {
        needsPasscode: true,
        hint: found.hint || '',
        error: passcode && passcode.trim()
          ? 'The secret passcode does not match this wish.'
          : 'This special wish requires your secret passcode. Enter it below to unlock.',
      };
    }

    const personal = Array.isArray(found.wishes) && found.wishes.length
      ? found.wishes
      : found.message
        ? [found.message]
        : [];
    const includeDefaults = found.includeDefaults !== false;

    return {
      sender: found.sender,
      receiver: found.receiver,
      wishList: buildWishItems(personal, includeDefaults),
      accessTier: 'Personal Friend',
    };
  }

  function renderCurrentWish() {
    const list = state.wishList && state.wishList.length ? state.wishList : [{ type: 'default', text: DEFAULT_MESSAGE }];
    if (state.wishIndex >= list.length) state.wishIndex = 0;
    if (state.wishIndex < 0) state.wishIndex = list.length - 1;

    const current = list[state.wishIndex];
    state.message = current.text;
    if (finaleMessage) {
      finaleMessage.textContent = current.text;
    }
    if (wishTypeBadge) {
      wishTypeBadge.textContent =
        current.type === 'personal'
          ? `✦ Special Wish for ${state.receiver || 'You'} ✦`
          : '✦ Starlit Winter Wish · 2026 ✦';
    }

    if (wishCarouselNav) {
      const hasMultiple = list.length > 1;
      wishCarouselNav.classList.toggle('hidden', !hasMultiple);
      if (hasMultiple) {
        wishCounter.textContent = `Wish ${state.wishIndex + 1} of ${list.length}`;
        wishDots.innerHTML = '';
        list.forEach((_, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = `wish-dot${idx === state.wishIndex ? ' active' : ''}`;
          dot.setAttribute('aria-label', `View wish ${idx + 1}`);
          dot.addEventListener('click', () => {
            state.wishIndex = idx;
            renderCurrentWish();
          });
          wishDots.appendChild(dot);
        });
      }
    }

    if (saveWishCarouselNav) {
      const hasMultiple = list.length > 1;
      saveWishCarouselNav.classList.toggle('hidden', !hasMultiple);
      if (hasMultiple && saveWishCounter) {
        saveWishCounter.textContent = `Wish ${state.wishIndex + 1} of ${list.length}`;
      }
    }

    if (state.currentChapter === 5) {
      renderInlineSaveCardPreview();
    }
  }

  function applyNamesToDOM() {
    document.querySelectorAll('.dynamic-sender').forEach((el) => {
      el.textContent = state.sender;
    });
    document.querySelectorAll('.dynamic-receiver').forEach((el) => {
      el.textContent = state.receiver;
    });
    renderCurrentWish();
  }

  function showToast(message) {
    [wishToast, saveWishToast].forEach((el) => {
      if (!el) return;
      el.textContent = message;
      el.classList.add('visible');
    });
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      [wishToast, saveWishToast].forEach((el) => {
        if (el) el.classList.remove('visible');
      });
    }, 3400);
  }

  function clearAllTimers() {
    state.timers.forEach((id) => window.clearTimeout(id));
    state.timers = [];
    if (state.progressInterval) {
      window.clearInterval(state.progressInterval);
      state.progressInterval = null;
    }
  }

  function scheduleTimer(fn, delayMs) {
    const id = window.setTimeout(fn, delayMs);
    state.timers.push(id);
    return id;
  }

  // =========================================================================
  // 4. ANIMATIC CINEMA DIRECTOR
  // =========================================================================
  function activateChapter(chapterNumber) {
    state.currentChapter = chapterNumber;
    Object.entries(scenes).forEach(([num, el]) => {
      el.classList.toggle('scene-visible', Number(num) === chapterNumber);
    });
    chapterPills.forEach((pill) => {
      const ch = Number(pill.dataset.chapter);
      pill.classList.toggle('active', ch <= chapterNumber);
    });

    if (chapterNumber === 1) {
      northStar.classList.remove('star-active');
      void northStar.offsetWidth;
      northStar.classList.add('star-active');
      timelineFill.style.width = '22%';
    } else if (chapterNumber === 2) {
      triggerSantaFlyby(true);
      timelineFill.style.width = '54%';
    } else if (chapterNumber === 3) {
      animatedGiftBox.classList.remove('unwrap');
      void animatedGiftBox.offsetWidth;
      animatedGiftBox.classList.add('unwrap');
      timelineFill.style.width = '82%';
      scheduleTimer(() => {
        audio.playSparkleSweep();
        spawnBurst(state.width / 2, state.height / 2 - 20, 72, 0.8);
      }, 650);
    } else if (chapterNumber === 4) {
      document.body.classList.remove('cinema-mode');
      document.body.classList.add('finale-mode');
      if (scenes[4]) scenes[4].scrollTop = 0;
      timelineFill.style.width = '86%';
      spawnBurst(state.width * 0.5, state.height * 0.38, 86, 0.72);
      for (let i = 0; i < 4; i++) {
        scheduleTimer(() => spawnLantern(), i * 320);
      }
      scheduleTimer(() => {
        if (firecrackers) {
          firecrackers.salvo(3);
        } else {
          launchFirework(state.width * 0.25, state.height * 0.24);
          launchFirework(state.width * 0.75, state.height * 0.22);
        }
      }, 450);
      scheduleTimer(() => enableSantaAutoRoam(), 350);
    } else if (chapterNumber === 5) {
      document.body.classList.remove('cinema-mode');
      document.body.classList.add('finale-mode');
      if (scenes[5]) scenes[5].scrollTop = 0;
      timelineFill.style.width = '100%';
      renderInlineSaveCardPreview();
      enableSantaAutoRoam();
    }
  }

  function startAnimaticSequence() {
    clearAllTimers();
    disableSantaRoamer();
    applyNamesToDOM();

    gateStage.classList.remove('stage-active');
    gateStage.setAttribute('aria-hidden', 'true');
    cinemaStage.classList.add('stage-active');
    cinemaStage.setAttribute('aria-hidden', 'false');

    document.body.classList.remove('finale-mode');
    document.body.classList.add('cinema-mode', 'cinema-zoom');

    // Timeline choreography (~13.8s to grand finale)
    activateChapter(1);
    scheduleTimer(() => activateChapter(2), 4500);
    scheduleTimer(() => activateChapter(3), 9800);
    scheduleTimer(() => activateChapter(4), 13800);
  }

  function jumpToFinale() {
    clearAllTimers();
    applyNamesToDOM();
    gateStage.classList.remove('stage-active');
    cinemaStage.classList.add('stage-active');
    cinemaStage.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cinema-zoom');
    activateChapter(4);
  }

  function jumpToSaveWish() {
    clearAllTimers();
    applyNamesToDOM();
    gateStage.classList.remove('stage-active');
    cinemaStage.classList.add('stage-active');
    cinemaStage.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cinema-zoom');
    activateChapter(5);
  }

  // =========================================================================
  // 5. DOWNLOADABLE KEEPSAKE CARD GENERATOR (CANVAS PNG)
  // =========================================================================
  function wrapCanvasText(ctx, text, maxWidth, maxLines = 9) {
    const paragraphs = (text || DEFAULT_MESSAGE).split(/\n+/);
    const lines = [];
    paragraphs.forEach((para) => {
      const words = para.trim().split(/\s+/);
      let current = '';
      words.forEach((word) => {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      });
      if (current) lines.push(current);
    });
    return lines.slice(0, maxLines);
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawStarShape(ctx, cx, cy, outerR, innerR, points = 8) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const a = (i * Math.PI) / points - Math.PI / 2;
      const rr = i % 2 === 0 ? outerR : innerR;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawCardSnowflake(ctx, x, y, r, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, r * 0.11);
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      const dx = Math.cos(a) * r;
      const dy = Math.sin(a) * r;
      ctx.beginPath();
      ctx.moveTo(-dx, -dy);
      ctx.lineTo(dx, dy);
      ctx.stroke();

      const bx = Math.cos(a) * (r * 0.62);
      const by = Math.sin(a) * (r * 0.62);
      const nx = Math.cos(a + 0.6) * (r * 0.28);
      const ny = Math.sin(a + 0.6) * (r * 0.28);
      const px = Math.cos(a - 0.6) * (r * 0.28);
      const py = Math.sin(a - 0.6) * (r * 0.28);
      ctx.beginPath();
      ctx.moveTo(bx - nx, by - ny);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx - px, by - py);
      ctx.moveTo(-bx + nx, -by + ny);
      ctx.lineTo(-bx, -by);
      ctx.lineTo(-bx + px, -by + py);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCardPineTree(ctx, x, baseY, height, shade, snowCapColor) {
    const halfW = height * 0.34;
    ctx.fillStyle = shade;
    for (let tier = 0; tier < 4; tier++) {
      const topY = baseY - height + tier * (height * 0.2);
      const botY = topY + height * (0.34 + tier * 0.04);
      const wTier = halfW * (0.42 + tier * 0.2);
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x + wTier, botY);
      ctx.quadraticCurveTo(x, botY + 8, x - wTier, botY);
      ctx.closePath();
      ctx.fill();
      if (snowCapColor) {
        ctx.strokeStyle = snowCapColor;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x - wTier * 0.72, botY - 2);
        ctx.quadraticCurveTo(x, botY + 4, x + wTier * 0.72, botY - 2);
        ctx.stroke();
      }
    }
  }

  function drawCardWaxSeal(ctx, cx, cy, sealFill, rimColor) {
    ctx.save();
    const grad = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 42);
    grad.addColorStop(0, rimColor);
    grad.addColorStop(0.45, sealFill);
    grad.addColorStop(1, '#26060b');
    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rr = i % 2 === 0 ? 40 : 35.5;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 232, 168, 0.52)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, 27, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#fff0bf';
    drawStarShape(ctx, cx, cy, 15, 5.5, 4);
    ctx.fill();
    ctx.restore();
  }

  // Layout 1: Midnight Gold — Frosty Silver-White & Royal Sapphire Tree, Ribbon, Baubles & Reindeer Crest
  function renderGoldCard(ctx, { sender, receiver, message, isSpecial }) {
    const W = 1200;
    const H = 800;

    // Deterministic RNG so preview & PNG download are identical
    let seed = 20261224;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // --- 1. Luminous Frosty White & Ice-Blue Bokeh Backdrop ---
    const sky = ctx.createRadialGradient(640, 290, 90, 600, 380, 820);
    sky.addColorStop(0, '#fcfdff');
    sky.addColorStop(0.5, '#f0f5fa');
    sky.addColorStop(0.84, '#dfeaf4');
    sky.addColorStop(1, '#d2e1ef');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Subtle cool blue corner glow washes
    [
      [110, 80, 340, 'rgba(165, 206, 240, 0.24)'],
      [1080, 120, 360, 'rgba(175, 210, 242, 0.20)'],
      [540, 40, 280, 'rgba(205, 228, 248, 0.18)'],
    ].forEach(([gx, gy, gr, gc]) => {
      const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, gr);
      g.addColorStop(0, gc);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    });

    // Dreamy large soft white bokeh lights
    [
      [140, 240, 120, 0.58],
      [96, 460, 86, 0.65],
      [480, 110, 140, 0.52],
      [560, 230, 95, 0.62],
      [760, 145, 110, 0.52],
      [1035, 205, 130, 0.48],
      [995, 480, 118, 0.72],
      [1135, 365, 92, 0.54],
      [285, 145, 68, 0.55],
      [410, 320, 74, 0.5],
      [660, 505, 62, 0.62],
      [885, 520, 78, 0.55],
      [205, 540, 52, 0.5],
    ].forEach(([bx, by, br, ba]) => {
      const bg = ctx.createRadialGradient(bx, by, br * 0.1, bx, by, br);
      bg.addColorStop(0, `rgba(255, 255, 255, ${ba})`);
      bg.addColorStop(0.75, `rgba(255, 255, 255, ${(ba * 0.42).toFixed(2)})`);
      bg.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    });

    // Frosted reflective studio tabletop
    const floorY = 696;
    const floorGrad = ctx.createLinearGradient(0, floorY - 8, 0, H);
    floorGrad.addColorStop(0, '#dfe9f3');
    floorGrad.addColorStop(0.18, '#f6f9fc');
    floorGrad.addColorStop(0.55, '#eaf1f7');
    floorGrad.addColorStop(1, '#d3dfec');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY, W, H - floorY);

    ctx.strokeStyle = 'rgba(130, 165, 204, 0.30)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(W, floorY);
    ctx.stroke();

    // Soft blurred tabletop reflections under ornaments & tree
    const addReflection = (rx, ry, rw, rh, alpha) => {
      const rg = ctx.createRadialGradient(rx, ry, 4, rx, ry, rw);
      rg.addColorStop(0, `rgba(18, 62, 148, ${alpha})`);
      rg.addColorStop(0.55, `rgba(60, 108, 190, ${(alpha * 0.42).toFixed(3)})`);
      rg.addColorStop(1, 'rgba(18, 62, 148, 0)');
      ctx.save();
      ctx.translate(rx, ry);
      ctx.scale(1, rh / rw);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, rw, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    addReflection(344, 720, 178, 34, 0.16);
    addReflection(118, 728, 56, 28, 0.18);
    addReflection(602, 726, 60, 26, 0.14);
    addReflection(856, 730, 56, 30, 0.18);
    addReflection(1110, 726, 56, 28, 0.14);

    // --- 2. Royal-Blue Bottle-Brush / Tinsel Hero Christmas Tree (left focal point) ---
    const tx = 342;
    const tTop = 212;
    const tBase = 696;
    const tH = tBase - tTop;
    const maxHalfW = 196;

    // Ground contact shadow
    const treeSh = ctx.createRadialGradient(tx, tBase + 2, 16, tx, tBase + 2, maxHalfW * 0.96);
    treeSh.addColorStop(0, 'rgba(6, 20, 58, 0.34)');
    treeSh.addColorStop(0.6, 'rgba(10, 38, 102, 0.16)');
    treeSh.addColorStop(1, 'rgba(10, 38, 102, 0)');
    ctx.save();
    ctx.translate(tx, tBase + 2);
    ctx.scale(1, 0.14);
    ctx.fillStyle = treeSh;
    ctx.beginPath();
    ctx.arc(0, 0, maxHalfW * 0.96, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Deep midnight sapphire core cone behind needles
    const coreGrad = ctx.createLinearGradient(tx - maxHalfW, tTop, tx + maxHalfW, tBase);
    coreGrad.addColorStop(0, '#072263');
    coreGrad.addColorStop(0.45, '#0b3599');
    coreGrad.addColorStop(0.75, '#041747');
    coreGrad.addColorStop(1, '#020b28');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.moveTo(tx, tTop);
    for (let i = 1; i <= 24; i++) {
      const f = i / 24;
      const w = maxHalfW * Math.pow(f, 0.92) * (0.8 + 0.14 * Math.sin(i * 2.1));
      ctx.lineTo(tx + w, tTop + f * tH);
    }
    ctx.lineTo(tx, tBase);
    for (let i = 24; i >= 1; i--) {
      const f = i / 24;
      const w = maxHalfW * Math.pow(f, 0.92) * (0.8 + 0.14 * Math.cos(i * 2.3));
      ctx.lineTo(tx - w, tTop + f * tH);
    }
    ctx.closePath();
    ctx.fill();

    // Dense sparkling royal-blue bottle-brush bristle needles
    const tiers = 46;
    const needlePalette = ['#031133', '#062266', '#0c3da8', '#1554d6', '#3276f2', '#9ac5ff', '#eef6ff'];
    ctx.lineCap = 'round';
    for (let row = 0; row < tiers; row++) {
      const f = row / (tiers - 1);
      const y = tTop + f * (tH - 4);
      const rowW = 6 + maxHalfW * Math.pow(f, 0.92) * (0.94 + 0.1 * Math.sin(row * 1.9));
      const count = Math.max(18, Math.round(rowW * 0.72));
      for (let i = 0; i < count; i++) {
        const u = (rand() * 2 - 1) * 0.98;
        const bx = tx + u * rowW * 0.88;
        const by = y + (rand() - 0.5) * 14;
        const ang = (u >= 0 ? 0.15 : Math.PI - 0.15) + (u * 0.35) + (rand() - 0.5) * 0.95;
        const len = 10 + rand() * (14 + f * 18);
        const edgeBoost = Math.abs(u) > 0.66 ? 1 : 0;
        const pick = rand();
        let colIdx = 1;
        if (pick < 0.22) colIdx = 0;
        else if (pick < 0.48) colIdx = 1;
        else if (pick < 0.72) colIdx = 2;
        else if (pick < 0.88) colIdx = 3 + edgeBoost;
        else if (pick < 0.96) colIdx = 4 + edgeBoost;
        else colIdx = 6;
        ctx.strokeStyle = needlePalette[Math.min(6, colIdx)];
        ctx.lineWidth = colIdx >= 5 ? 1.15 : 1.7 + rand() * 0.9;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(ang) * len, by + Math.sin(ang) * len * 0.58 + 3);
        ctx.stroke();
      }
    }

    // Thick glittering silver-white spiral garland ribbon wrapping upward around tree
    const wraps = [
      { yL: 288, yR: 320, f: 0.19, w: 13 },
      { yL: 356, yR: 398, f: 0.35, w: 16 },
      { yL: 432, yR: 484, f: 0.52, w: 19 },
      { yL: 512, yR: 572, f: 0.69, w: 22 },
      { yL: 594, yR: 656, f: 0.86, w: 24 },
    ];
    wraps.forEach((seg) => {
      const halfSpan = maxHalfW * Math.pow(seg.f, 0.92) * 0.92;
      const xL = tx - halfSpan;
      const xR = tx + halfSpan;
      const ctrlY = (seg.yL + seg.yR) / 2 + 24 * seg.f;

      // Soft shadow beneath garland band
      ctx.save();
      ctx.strokeStyle = 'rgba(2, 10, 32, 0.58)';
      ctx.lineWidth = seg.w + 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(xL, seg.yL + 5);
      ctx.quadraticCurveTo(tx, ctrlY + 6, xR, seg.yR + 5);
      ctx.stroke();

      // Main silver-ice glitter ribbon body
      const gg = ctx.createLinearGradient(xL, seg.yL, xR, seg.yR);
      gg.addColorStop(0, '#7290b6');
      gg.addColorStop(0.24, '#e6eef8');
      gg.addColorStop(0.54, '#c7d6e9');
      gg.addColorStop(0.78, '#f5f9ff');
      gg.addColorStop(1, '#58759b');
      ctx.strokeStyle = gg;
      ctx.lineWidth = seg.w;
      ctx.beginPath();
      ctx.moveTo(xL, seg.yL);
      ctx.quadraticCurveTo(tx, ctrlY, xR, seg.yR);
      ctx.stroke();

      // Subtle sparkle micro-glitter along garland curve
      const dots = Math.round(halfSpan * 1.1);
      for (let i = 0; i < dots; i++) {
        const t = rand();
        const omt = 1 - t;
        const px = omt * omt * xL + 2 * omt * t * tx + t * t * xR;
        const py = omt * omt * seg.yL + 2 * omt * t * ctrlY + t * t * seg.yR + (rand() - 0.5) * (seg.w - 2);
        const bright = rand();
        ctx.fillStyle = bright > 0.65 ? '#ffffff' : bright > 0.35 ? '#bcd6f5' : '#2a569e';
        ctx.fillRect(px, py, 1.5 + rand() * 1.8, 1.5 + rand() * 1.4);
      }
      ctx.restore();
    });

    // Crisp pinpoint specular glints on royal-blue tree tips
    for (let i = 0; i < 65; i++) {
      const f = 0.08 + rand() * 0.88;
      const rw = maxHalfW * Math.pow(f, 0.92) * 0.92;
      const gx = tx + (rand() * 2 - 1) * rw;
      const gy = tTop + f * tH;
      const gr = 1 + rand() * 2.1;
      ctx.fillStyle = `rgba(235, 245, 255, ${(0.5 + rand() * 0.45).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3D Faceted Metallic Royal-Blue & Silver Star Topper
    const stX = tx;
    const stY = tTop - 22;
    const stOuter = 38;
    const stInner = 15;
    const stPts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? stOuter : stInner;
      stPts.push([stX + Math.cos(a) * r, stY + Math.sin(a) * r]);
    }
    ctx.save();
    ctx.shadowColor = 'rgba(8, 36, 108, 0.35)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    for (let i = 0; i < 10; i++) {
      const p1 = stPts[i];
      const p2 = stPts[(i + 1) % 10];
      const lightFacets = [0, 9, 2, 7];
      const darkFacets = [4, 5, 6, 3];
      ctx.fillStyle = lightFacets.includes(i)
        ? i % 2 === 0 ? '#dcecff' : '#7eaef7'
        : darkFacets.includes(i)
          ? i % 2 === 0 ? '#051f66' : '#0a3aa8'
          : i % 2 === 0 ? '#1c5ed8' : '#072a82';
      ctx.beginPath();
      ctx.moveTo(stX, stY);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = '#041a52';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    stPts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.closePath();
    ctx.stroke();

    // --- 3. Helper: Glossy Metallic Royal-Blue Glass Bauble ---
    const drawRoyalBauble = (cx, cy, r, style) => {
      // Contact shadow
      ctx.save();
      ctx.translate(cx, cy + r + 2);
      ctx.scale(1, 0.16);
      const sg = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 0.9);
      sg.addColorStop(0, 'rgba(6, 20, 62, 0.36)');
      sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Silver hanging ring + fluted metallic cap
      ctx.strokeStyle = '#9aaec2';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy - r - 12, 6, 0, Math.PI * 2);
      ctx.stroke();

      const capW = r * 0.36;
      const capH = r * 0.22;
      const capG = ctx.createLinearGradient(cx - capW / 2, 0, cx + capW / 2, 0);
      capG.addColorStop(0, '#5a6a7d');
      capG.addColorStop(0.32, '#eaf2fa');
      capG.addColorStop(0.68, '#8fa2b8');
      capG.addColorStop(1, '#3d4c5e');
      ctx.fillStyle = capG;
      drawRoundedRectPath(ctx, cx - capW / 2, cy - r - capH * 0.65, capW, capH, 3);
      ctx.fill();

      // Sphere shading
      const og = ctx.createRadialGradient(cx - r * 0.34, cy - r * 0.36, r * 0.08, cx, cy, r * 1.04);
      if (style === 'matte') {
        og.addColorStop(0, '#4f8bf7');
        og.addColorStop(0.45, '#0d44bf');
        og.addColorStop(0.84, '#05226d');
        og.addColorStop(1, '#02103b');
      } else {
        og.addColorStop(0, '#72adff');
        og.addColorStop(0.34, '#1454de');
        og.addColorStop(0.76, '#072a82');
        og.addColorStop(1, '#02123d');
      }
      ctx.fillStyle = og;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Curved soft studio window reflection highlight
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = 'rgba(235, 245, 255, 0.42)';
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.34, cy - r * 0.32, r * 0.24, r * 0.34, 0.52, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.ellipse(cx - r * 0.38, cy - r * 0.40, r * 0.12, r * 0.16, 0.52, 0, Math.PI * 2);
      ctx.fill();

      // Soft icy rim bounce at bottom right
      ctx.fillStyle = 'rgba(130, 185, 255, 0.28)';
      ctx.beginPath();
      ctx.ellipse(cx + r * 0.28, cy + r * 0.42, r * 0.34, r * 0.16, -0.5, 0, Math.PI * 2);
      ctx.fill();

      if (style === 'snowflake') {
        drawCardSnowflake(ctx, cx + r * 0.06, cy - r * 0.54, r * 0.32, 0.18, 'rgba(240, 248, 255, 0.78)');
        drawCardSnowflake(ctx, cx + r * 0.56, cy - r * 0.18, r * 0.24, 0.42, 'rgba(240, 248, 255, 0.58)');
      } else if (style === 'glitter') {
        for (let i = 0; i < 160; i++) {
          const a = rand() * Math.PI * 2;
          const d = Math.sqrt(rand()) * r * 0.96;
          ctx.fillStyle = rand() < 0.65 ? 'rgba(225, 240, 255, 0.75)' : 'rgba(92, 160, 255, 0.7)';
          ctx.fillRect(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.8, 1.8);
        }
      }
      ctx.restore();
    };

    // --- 4. Flowing Sinuous Royal-Blue Glitter Ribbon (Weaved Around Baubles!) ---
    const drawRibbonSegment = (p0, cp1, cp2, p1, halfW, shadeDark) => {
      const steps = 68;
      const topPts = [];
      const botPts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const omt = 1 - t;
        const x = omt ** 3 * p0[0] + 3 * omt ** 2 * t * cp1[0] + 3 * omt * t ** 2 * cp2[0] + t ** 3 * p1[0];
        const y = omt ** 3 * p0[1] + 3 * omt ** 2 * t * cp1[1] + 3 * omt * t ** 2 * cp2[1] + t ** 3 * p1[1];
        // Vertical ribbon twist perspective factor
        const tilt = 0.72 + 0.34 * Math.sin(t * Math.PI);
        topPts.push([x, y - halfW * tilt]);
        botPts.push([x, y + halfW * tilt]);
      }

      const traceRibbon = () => {
        ctx.beginPath();
        ctx.moveTo(topPts[0][0], topPts[0][1]);
        for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i][0], topPts[i][1]);
        for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i][0], botPts[i][1]);
        ctx.closePath();
      };

      ctx.save();
      ctx.shadowColor = 'rgba(4, 18, 56, 0.30)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 6;
      traceRibbon();
      const rg = ctx.createLinearGradient(p0[0], p0[1] - halfW, p1[0], p1[1] + halfW);
      if (shadeDark) {
        rg.addColorStop(0, '#041647');
        rg.addColorStop(0.5, '#093496');
        rg.addColorStop(1, '#041a52');
      } else {
        rg.addColorStop(0, '#0b38a6');
        rg.addColorStop(0.32, '#2466ea');
        rg.addColorStop(0.65, '#0f44be');
        rg.addColorStop(1, '#1e5de0');
      }
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.restore();

      // Sparkly mesh glitter texture inside ribbon
      ctx.save();
      traceRibbon();
      ctx.clip();
      const count = shadeDark ? 180 : 340;
      for (let i = 0; i < count; i++) {
        const t = rand();
        const omt = 1 - t;
        const rx = omt ** 3 * p0[0] + 3 * omt ** 2 * t * cp1[0] + 3 * omt * t ** 2 * cp2[0] + t ** 3 * p1[0];
        const ry = omt ** 3 * p0[1] + 3 * omt ** 2 * t * cp1[1] + 3 * omt * t ** 2 * cp2[1] + t ** 3 * p1[1];
        const wy = (rand() * 2 - 1) * halfW * 1.05;
        ctx.fillStyle =
          rand() < 0.58 ? 'rgba(245, 250, 255, 0.85)' : 'rgba(138, 194, 255, 0.72)';
        const sz = rand() < 0.8 ? 1.8 : 2.9;
        ctx.fillRect(rx, ry + wy, sz, sz);
      }
      ctx.restore();

      // Crisp glittering silver-white stitched ribbon borders
      ctx.save();
      ctx.strokeStyle = shadeDark ? 'rgba(165, 200, 238, 0.72)' : 'rgba(235, 245, 255, 0.94)';
      ctx.lineWidth = shadeDark ? 2.6 : 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      topPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      ctx.beginPath();
      botPts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      ctx.restore();
    };

    // One continuous smooth S-wave ribbon weaving cleanly behind/in-front of baubles
    // Back segments (tucked behind Bauble 2 @ x=602 and Bauble 4 @ x=1112)
    drawRibbonSegment([522, 650], [568, 594], [642, 596], [690, 650], 24, true);
    drawRibbonSegment([1022, 636], [1072, 588], [1142, 590], [1206, 646], 24, true);

    // Draw all 4 glossy royal-blue ornaments along the frosted tabletop
    drawRoyalBauble(116, 644, 52, 'snowflake');
    drawRoyalBauble(602, 626, 56, 'glitter');
    drawRoyalBauble(858, 638, 54, 'matte');
    drawRoyalBauble(1112, 632, 54, 'glitter');

    // Front segments (seamless continuous joins across crests & valleys!)
    drawRibbonSegment([250, 686], [336, 566], [426, 578], [526, 652], 25, false);
    drawRibbonSegment([522, 650], [562, 696], [648, 696], [694, 646], 23, false);
    drawRibbonSegment([690, 650], [748, 568], [806, 568], [872, 652], 25, false);
    drawRibbonSegment([868, 648], [924, 704], [978, 702], [1026, 634], 23, false);
    drawRibbonSegment([1022, 636], [1074, 696], [1144, 696], [1208, 642], 24, false);

    // --- 5. Ornate Royal-Sapphire "MERRY CHRISTMAS" Crest + Leaping Reindeer ---
    const blueInk = '#04308f';
    const blueDeep = '#02226e';
    const hx = 842;

    // Helper: sleek silhouetted leaping reindeer (facing right when dir=1, left when dir=-1)
    const drawLeapingReindeer = (rx, ry, scale, dir) => {
      ctx.save();
      ctx.translate(rx, ry);
      ctx.scale(dir * scale, scale);
      ctx.fillStyle = blueInk;

      // Body, arched neck & head
      ctx.beginPath();
      ctx.moveTo(-26, 2);
      ctx.bezierCurveTo(-18, -10, -2, -10, 12, -8);
      ctx.bezierCurveTo(18, -16, 21, -24, 24, -27);
      // Muzzle & ears
      ctx.lineTo(31, -25);
      ctx.lineTo(29, -21);
      ctx.lineTo(23, -20);
      ctx.bezierCurveTo(22, -12, 20, -4, 16, 3);
      ctx.bezierCurveTo(8, 10, -10, 10, -20, 7);
      // Tail flick
      ctx.lineTo(-29, 3);
      ctx.closePath();
      ctx.fill();

      // Raised front forelegs
      ctx.strokeStyle = blueInk;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(12, 2);
      ctx.lineTo(24, 10);
      ctx.lineTo(18, 22);
      ctx.moveTo(15, 2);
      ctx.lineTo(28, 3);
      ctx.lineTo(32, 13);
      // Trailing hind legs sweeping gracefully down to flourish
      ctx.moveTo(-18, 4);
      ctx.lineTo(-30, 18);
      ctx.lineTo(-38, 30);
      ctx.moveTo(-14, 5);
      ctx.lineTo(-23, 21);
      ctx.lineTo(-28, 32);
      ctx.stroke();

      // Branching antlers
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(22, -26);
      ctx.quadraticCurveTo(14, -36, 4, -39);
      ctx.moveTo(14, -34);
      ctx.lineTo(15, -42);
      ctx.moveTo(9, -37);
      ctx.lineTo(7, -43);
      ctx.moveTo(20, -25);
      ctx.quadraticCurveTo(18, -33, 12, -37);
      ctx.stroke();
      ctx.restore();
    };

    // Decorative calligraphic crest flourish arcs framing MERRY CHRISTMAS (shifted up 34px for generous body clearance)
    ctx.save();
    ctx.translate(0, -34);
    ctx.strokeStyle = blueInk;
    ctx.lineCap = 'round';
    ctx.fillStyle = blueInk;

    // Upper sweeping arch loop above MERRY
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(762, 162);
    ctx.bezierCurveTo(816, 108, 916, 114, 962, 166);
    ctx.stroke();

    // Flowing side flourish tendrils curling into the reindeer paths
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(646, 266);
    ctx.bezierCurveTo(604, 240, 622, 198, 678, 224);
    ctx.moveTo(1038, 266);
    ctx.bezierCurveTo(1080, 240, 1062, 198, 1006, 224);
    ctx.stroke();

    // Bottom sweeping cradle flourish below CHRISTMAS
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(640, 314);
    ctx.bezierCurveTo(626, 370, 706, 396, 796, 376);
    ctx.bezierCurveTo(876, 358, 964, 390, 1044, 364);
    ctx.bezierCurveTo(1078, 352, 1084, 316, 1054, 304);
    ctx.stroke();

    // Delicate inner decorative scroll curl left & right
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(710, 358);
    ctx.bezierCurveTo(682, 368, 672, 346, 688, 340);
    ctx.moveTo(966, 358);
    ctx.bezierCurveTo(996, 368, 1008, 344, 990, 338);
    ctx.stroke();

    // Tiny hanging miniature bauble tucked cleanly inside bottom crest loop (below I)
    ctx.strokeStyle = blueInk;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(hx - 24, 346, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = blueInk;
    ctx.beginPath();
    ctx.arc(hx - 24, 350, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(hx - 29, 329, 10, 6);
    ctx.strokeStyle = '#edf4fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(hx - 27, 346, 6, Math.PI * 0.9, Math.PI * 1.45);
    ctx.stroke();

    // Two leaping reindeer prancing atop the left and right flanks
    drawLeapingReindeer(658, 224, 0.92, 1);
    drawLeapingReindeer(1024, 224, 0.92, -1);

    // Bold high-contrast Royal Sapphire "MERRY" & "CHRISTMAS"
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = blueInk;

    ctx.save();
    ctx.translate(hx, 232);
    ctx.scale(0.84, 1.16);
    ctx.font = '700 84px "Playfair Display", "Bodoni Moda", "Cinzel", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
    ctx.fillText('MERRY', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(hx, 312);
    ctx.scale(0.74, 1.18);
    ctx.fillStyle = blueDeep;
    ctx.font = '700 82px "Playfair Display", "Bodoni Moda", "Cinzel", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
    ctx.fillText('CHRISTMAS', 0, 0);
    ctx.restore();
    ctx.restore();

    // --- 6. Clean Modern Wish Copy Block (Right Column, matching reference with no overlap!) ---
    const textX = 626;
    const maxTextW = 496;
    const cleanReceiver = (receiver || '').trim();
    const cleanSender = (sender || '').trim() || 'A Friend';
    const rawMsg = (message || DEFAULT_MESSAGE).replace(/\s+/g, ' ').trim();

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    let curY = 392;
    if (cleanReceiver) {
      ctx.fillStyle = blueInk;
      ctx.font = '700 21px "Plus Jakarta Sans", "Outfit", sans-serif';
      ctx.fillText(`For ${cleanReceiver},`, textX, curY, maxTextW);
      curY += 30;
    }

    ctx.fillStyle = '#0d1929';
    let fontSize = rawMsg.length > 190 ? 16.5 : rawMsg.length > 130 ? 18 : 20;
    ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", "Outfit", sans-serif`;
    let lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, maxTextW, 6);
    if (lines.length > 5 && fontSize > 15.5) {
      fontSize = 15.5;
      ctx.font = `500 ${fontSize}px "Plus Jakarta Sans", "Outfit", sans-serif`;
      lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, maxTextW, 6);
    }
    const lineStep = Math.round(fontSize * 1.38);
    lines.forEach((line, i) => ctx.fillText(line, textX, curY + i * lineStep, maxTextW));

    const sigY = curY + (lines.length - 1) * lineStep + 26;
    ctx.fillStyle = blueInk;
    ctx.font = '600 17px "Plus Jakarta Sans", "Outfit", sans-serif';
    ctx.fillText(`— ${cleanSender}  ·  2026`, textX, sigY, maxTextW);
    ctx.restore();
  }

  // Layout 2: Antarctic Polar — Crisp White Watercolor Village, Snowman, Gifts, Sage Snowflake & Holly
  function renderAntarcticCard(ctx, { sender, receiver, message, isSpecial }) {
    const W = 1200;
    const H = 800;

    // --- 1. Crisp Pure White Watercolor Paper Backdrop ---
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // Soft pale sage-green watercolor clouds blooming across top-right corner
    [
      [1120, 70, 280, 'rgba(196, 212, 198, 0.46)'],
      [980, 155, 220, 'rgba(208, 222, 210, 0.36)'],
      [1160, 280, 210, 'rgba(202, 216, 204, 0.32)'],
      [880, 70, 180, 'rgba(218, 230, 218, 0.28)'],
    ].forEach(([gx, gy, gr, gc]) => {
      const g = ctx.createRadialGradient(gx, gy, 10, gx, gy, gr);
      g.addColorStop(0, gc);
      g.addColorStop(0.6, gc.replace(/[\d.]+\)$/, '0.12)'));
      g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Oversized delicate sage-green geometric snowflake peeking top-right (drawn cleanly over tree wash)
    const drawCornerSnowflake = () => {
      drawCardSnowflake(ctx, 1126, 78, 128, 0.22, 'rgba(94, 126, 94, 0.72)');
      drawCardSnowflake(ctx, 1126, 78, 128, 0.22 + Math.PI / 6, 'rgba(94, 126, 94, 0.45)');
      [
        [956, 48, 7],
        [924, 106, 5.5],
        [968, 134, 4],
        [1018, 196, 6],
        [1092, 224, 5],
        [890, 184, 3.8],
      ].forEach(([dx, dy, dr]) => {
        ctx.fillStyle = 'rgba(94, 126, 94, 0.85)';
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    // --- 2. Unified Storybook Watercolor Village, Snowman, Gifts & Tree ---
    const art = window.ANTARCTIC_ART_ASSETS;
    if (art && art.scene && art.scene.complete && art.scene.naturalWidth > 0) {
      const drawW = 736;
      const drawH = 680;
      const sx = W - drawW; // 464
      const sy = H - drawH; // 120
      ctx.drawImage(art.scene, sx, sy, drawW, drawH);

      // Smooth pure-white fade strictly on far-left outer edge of the green gift box
      const fadeG = ctx.createLinearGradient(sx, 0, sx + 54, 0);
      fadeG.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      fadeG.addColorStop(0.35, 'rgba(255, 255, 255, 0.45)');
      fadeG.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = fadeG;
      ctx.fillRect(sx, 480, 56, 320);
    }

    // Draw corner snowflake & dots cleanly above soft sage sky wash (zero seam!)
    drawCornerSnowflake();

    // Watercolor Holly Leaf & Red Berry Sprig beside "Merry"
    if (art && art.holly && art.holly.complete && art.holly.naturalWidth > 0) {
      ctx.drawImage(art.holly, 424, 72, 134, 132);
    }

    // --- 3. Cheerful Vintage Crimson "Merry Christmas" Typography ---
    const redInk = '#c33432';
    const forestInk = '#305636';
    const oliveInk = '#4e6334';
    const leftX = 82;

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = redInk;
    ctx.font = 'italic 700 118px "Lobster Two", "Berkshire Swash", cursive';
    ctx.fillText('Merry', leftX, 182);
    ctx.font = 'italic 700 114px "Lobster Two", "Berkshire Swash", cursive';
    ctx.fillText('Christmas', leftX, 294);

    // Bold tracked forest-green subhead + rule bar
    ctx.fillStyle = forestInk;
    ctx.font = '700 28px "Plus Jakarta Sans", "Outfit", sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.8px';
    ctx.fillText('AND HAPPY NEW YEAR', leftX + 4, 348);

    ctx.fillStyle = forestInk;
    ctx.fillRect(leftX + 4, 368, 434, 3.2);
    ctx.restore();

    // --- 4. Warm Personalized Olive-Green Wish Block (Clean Clearance from Gifts!) ---
    const cleanReceiver = (receiver || '').trim();
    const cleanSender = (sender || '').trim() || 'A Friend';
    const maxW = 398;

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    let curY = 418;
    if (cleanReceiver) {
      ctx.fillStyle = forestInk;
      ctx.font = '700 25px "Caveat", "Lora", cursive';
      ctx.fillText(`For ${cleanReceiver},`, leftX + 4, curY, maxW);
      curY += 38;
    }

    const rawMsg = (message || DEFAULT_MESSAGE).replace(/\s+/g, ' ').trim();
    let fontSize = rawMsg.length > 200 ? 23 : rawMsg.length > 130 ? 26 : 31;
    ctx.fillStyle = oliveInk;
    ctx.font = `500 ${fontSize}px "Caveat", "Lora", cursive`;
    let lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, maxW, 8);
    if (lines.length > 6 && fontSize > 22) {
      fontSize = 22;
      ctx.font = `500 ${fontSize}px "Caveat", "Lora", cursive`;
      lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, maxW, 8);
    }
    const lineStep = Math.round(fontSize * 1.24);
    lines.forEach((line, i) => ctx.fillText(line, leftX + 4, curY + i * lineStep, maxW));

    const sigY = Math.min(726, Math.max(612, curY + lines.length * lineStep + 34));
    ctx.fillStyle = redInk;
    ctx.font = 'italic 700 38px "Lobster Two", "Caveat", cursive';
    ctx.fillText(`— ${cleanSender}`, leftX + 4, sigY, 340);
    ctx.fillStyle = forestInk;
    ctx.font = '700 13px "Plus Jakarta Sans", "Outfit", sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '2.4px';
    ctx.fillText('WINTER 2026', leftX + 6, sigY + 26, 260);
    ctx.restore();
  }

  // Layout 3: Snowy Alpine — Winter Wonderland Silver-Slate Foil Snowflakes, Glitter & Calligraphy
  function renderSnowyCard(ctx, { sender, receiver, message, isSpecial }) {
    const W = 1200;
    const H = 800;

    // Deterministic RNG so preview and PNG download look identical
    let seed = 20261223;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // --- 1. Crisp Pure Snow-White Paper Backdrop ---
    const bg = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 820);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.74, '#fdfeff');
    bg.addColorStop(1, '#f3f6fb');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Helper: Metallic Silver-Slate / Periwinkle Foil Hex-Tipped Snowflake
    const drawFoilHexSnowflake = (cx, cy, r, rot, alpha = 1) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;

      const foil = ctx.createLinearGradient(-r, -r, r, r);
      foil.addColorStop(0, '#5a6684');
      foil.addColorStop(0.24, '#cbd4e6');
      foil.addColorStop(0.46, '#7b89a8');
      foil.addColorStop(0.68, '#e3e8f4');
      foil.addColorStop(0.86, '#697798');
      foil.addColorStop(1, '#4f5b78');

      const drawHex = (hx, hy, hr, lw) => {
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const px = hx + Math.cos(a) * hr;
          const py = hy + Math.sin(a) * hr;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.lineWidth = lw;
        ctx.strokeStyle = foil;
        ctx.stroke();
      };

      // Subtle crystalline bevel shadow
      ctx.shadowColor = 'rgba(72, 86, 120, 0.20)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);

        // Tapered faceted main crystal arm
        ctx.fillStyle = foil;
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.055);
        ctx.lineTo(r * 0.82, -r * 0.038);
        ctx.lineTo(r * 0.86, 0);
        ctx.lineTo(r * 0.82, r * 0.038);
        ctx.lineTo(0, r * 0.055);
        ctx.closePath();
        ctx.fill();

        // Diagonal side crystal chevron branches
        [0.34, 0.60].forEach((pos, idx) => {
          const len = idx === 0 ? r * 0.28 : r * 0.20;
          const w = idx === 0 ? r * 0.032 : r * 0.024;
          [-1, 1].forEach((s) => {
            ctx.beginPath();
            ctx.moveTo(r * pos, 0);
            ctx.lineTo(r * pos + len * 0.68, s * len * 0.72);
            ctx.lineTo(r * pos + len * 0.56, s * (len * 0.72 + w));
            ctx.lineTo(r * pos - w * 1.4, s * w * 1.1);
            ctx.closePath();
            ctx.fill();
          });
        });

        // Iconic hollow crystalline hexagon ring at tip
        drawHex(r * 0.92, 0, r * 0.105, Math.max(2, r * 0.044));

        // Inner small diamond facet shimmer
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.moveTo(r * 0.20, 0);
        ctx.lineTo(r * 0.42, -r * 0.02);
        ctx.lineTo(r * 0.66, 0);
        ctx.lineTo(r * 0.42, r * 0.02);
        ctx.closePath();
        ctx.fill();

        ctx.restore();
      }

      // Faceted inner hexagonal collar
      drawHex(0, 0, r * 0.22, Math.max(1.8, r * 0.038));
      ctx.fillStyle = foil;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.085, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // Helper: Intricate Victorian Filigree Lace Snowflake (thin etched silver-lavender)
    const drawFiligreeLaceSnowflake = (cx, cy, r, rot, alpha = 0.85) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#8b96b4';
      ctx.fillStyle = 'rgba(196, 206, 228, 0.24)';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const lw = Math.max(0.9, r * 0.011);

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);

        // Twin delicate spine rays
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(r * 0.84, 0);
        ctx.stroke();

        // Delicate filigree chevron feather ribs along arm
        [0.24, 0.36, 0.48, 0.60, 0.72].forEach((pos, idx) => {
          const span = r * (0.20 - idx * 0.022);
          ctx.lineWidth = lw * 0.9;
          ctx.beginPath();
          ctx.moveTo(r * pos, 0);
          ctx.quadraticCurveTo(r * (pos + 0.05), -span * 0.6, r * (pos + 0.09), -span);
          ctx.moveTo(r * pos, 0);
          ctx.quadraticCurveTo(r * (pos + 0.05), span * 0.6, r * (pos + 0.09), span);
          ctx.stroke();
        });

        // Ornate teardrop / petal finial at tip
        ctx.lineWidth = lw * 1.1;
        ctx.beginPath();
        ctx.moveTo(r * 0.80, 0);
        ctx.bezierCurveTo(r * 0.88, -r * 0.09, r * 1.02, -r * 0.05, r * 1.05, 0);
        ctx.bezierCurveTo(r * 1.02, r * 0.05, r * 0.88, r * 0.09, r * 0.80, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner finial vein
        ctx.lineWidth = lw * 0.65;
        ctx.beginPath();
        ctx.moveTo(r * 0.84, 0);
        ctx.lineTo(r * 0.99, 0);
        ctx.stroke();

        // Intermediate short filigree ray between main arms
        ctx.save();
        ctx.rotate(Math.PI / 6);
        ctx.lineWidth = lw * 0.85;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(r * 0.56, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r * 0.58, 0, r * 0.022, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.restore();
      }

      // Concentric filigree lace spiderweb rings
      [0.16, 0.30, 0.44].forEach((rr, idx) => {
        ctx.lineWidth = lw * (idx === 1 ? 1.1 : 0.85);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          const x = Math.cos(a) * r * rr;
          const y = Math.sin(a) * r * rr;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      });
      ctx.restore();
    };

    // --- 2. Outer Frame of Foil & Filigree Snowflakes (Matches Reference Composition) ---
    // Large lacy filigree snowflakes framing left, bottom-center & right
    drawFiligreeLaceSnowflake(74, 214, 146, 0.14, 0.86);
    drawFiligreeLaceSnowflake(1134, 386, 144, 0.32, 0.84);
    drawFiligreeLaceSnowflake(760, 768, 152, 0.04, 0.82);
    drawFiligreeLaceSnowflake(308, 108, 92, 0.52, 0.72);
    drawFiligreeLaceSnowflake(126, 686, 74, 0.25, 0.70);
    drawFiligreeLaceSnowflake(1002, 712, 46, 0.18, 0.62);

    // Metallic faceted hex-tipped foil snowflakes
    drawFoilHexSnowflake(816, 12, 108, 0.14, 0.94);
    drawFoilHexSnowflake(36, 488, 78, 0.28, 0.90);
    drawFoilHexSnowflake(312, 728, 86, 0.36, 0.90);
    drawFoilHexSnowflake(1096, 150, 62, 0.42, 0.88);
    drawFoilHexSnowflake(1042, 608, 68, 0.14, 0.86);
    drawFoilHexSnowflake(166, 98, 34, 0.6, 0.78);
    drawFoilHexSnowflake(218, 746, 26, 0.3, 0.76);
    drawFoilHexSnowflake(944, 96, 28, 0.2, 0.68);
    drawFoilHexSnowflake(1136, 696, 30, 0.45, 0.78);

    // --- 3. Scattered Sparkling Silver-Slate Glitter Confetti Along Outer Margins ---
    const glitterColors = ['#4d5975', '#6f7fa0', '#97a6c4', '#bcc8dc', '#dde5f0', '#eef3fa'];
    for (let i = 0; i < 420; i++) {
      // Cluster heavily along left (0..260) and right (940..1200) margins, light top/bottom wisps
      const zone = rand();
      let gx;
      let gy;
      if (zone < 0.42) {
        gx = rand() * 255 * Math.pow(rand(), 0.72);
        gy = rand() * H;
      } else if (zone < 0.84) {
        gx = W - rand() * 255 * Math.pow(rand(), 0.72);
        gy = rand() * H;
      } else if (zone < 0.92) {
        gx = 200 + rand() * 800;
        gy = rand() * 96;
      } else {
        gx = 200 + rand() * 800;
        gy = H - rand() * 92;
      }
      const gr = 1.1 + rand() * 3.2;
      ctx.fillStyle = glitterColors[Math.floor(rand() * glitterColors.length)];
      ctx.globalAlpha = 0.28 + rand() * 0.68;
      ctx.beginPath();
      const sides = rand() < 0.5 ? 6 : 4;
      const rot = rand() * Math.PI * 2;
      for (let s = 0; s < sides; s++) {
        const a = rot + (s * Math.PI * 2) / sides;
        const px = gx + Math.cos(a) * gr;
        const py = gy + Math.sin(a) * gr;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // --- 4. Airy Slate-Navy Editorial Calligraphy & Tracked Serif Typography ---
    const slateMain = '#37455c';
    const slateMid = '#4c596e';
    const cx = W / 2;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Quiet tracked serif eyebrow (echoes "please join us for a")
    ctx.fillStyle = slateMid;
    ctx.font = '500 18px "Cinzel", "Cormorant Garamond", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3.6px';
    ctx.fillText('WISHING YOU A MAGICAL', cx, 134);

    // Oversized graceful sweeping calligraphy ("Winter Wonderland")
    ctx.fillStyle = slateMain;
    ctx.font = '400 108px "Alex Brush", "Pinyon Script", cursive';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.fillText('Winter', cx - 6, 224);
    ctx.font = '400 112px "Alex Brush", "Pinyon Script", cursive';
    ctx.fillText('Wonderland', cx + 4, 314);

    // Crisp classic serif divider subtitle
    ctx.fillStyle = slateMid;
    ctx.font = '500 20px "Cinzel", "Cormorant Garamond", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '4.4px';
    ctx.fillText(
      isSpecial ? 'A SPECIAL CHRISTMAS WISH' : 'MERRY CHRISTMAS  ·  2026',
      cx,
      366
    );

    // Personalized calligraphic receiver name
    const cleanReceiver = (receiver || '').trim();
    const cleanSender = (sender || '').trim() || 'A Friend';
    let curY = 428;
    if (cleanReceiver) {
      ctx.fillStyle = slateMain;
      ctx.font = '400 66px "Alex Brush", "Pinyon Script", cursive';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      ctx.fillText(`For ${cleanReceiver}`, cx, curY, 640);
      curY += 52;
    }

    // Refined minimalist wish copy in classic airy serif (centered between snowflakes)
    const rawMsg = (message || DEFAULT_MESSAGE).replace(/\s+/g, ' ').trim();
    let fontSize = rawMsg.length > 210 ? 20 : rawMsg.length > 130 ? 22 : 25;
    ctx.fillStyle = slateMid;
    ctx.font = `500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0.5px';
    let lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 560, 6);
    if (lines.length > 5 && fontSize > 19) {
      fontSize = 19;
      ctx.font = `500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
      lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 580, 6);
    }
    const lineStep = Math.round(fontSize * 1.44);
    lines.forEach((line, i) => ctx.fillText(line, cx, curY + i * lineStep, 620));

    // Delicate tracked bottom signature
    const sigY = Math.min(706, Math.max(628, curY + lines.length * lineStep + 34));
    ctx.fillStyle = slateMain;
    ctx.font = '500 17px "Cinzel", "Cormorant Garamond", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3.4px';
    ctx.fillText(`FROM  ${cleanSender.toUpperCase()}`, cx, sigY, 520);
    ctx.restore();
  }

  // Layout 4: Royal Velvet — Vintage Plaid, Speckled Cream Cardstock & Tied Crimson Velvet Bow
  function renderCrimsonCard(ctx, { sender, receiver, message, isSpecial }) {
    const W = 1200;
    const H = 800;

    // Deterministic RNG so preview and downloaded PNG match identically
    let seed = 20261225;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // --- 1. Diagonal Woven Green, Cream & Gold Plaid Fabric Background ---
    ctx.fillStyle = '#f0ece1';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 4 + 0.08); // Classic angled tartan orientation like reference

    const span = 1800;
    const cell = 128;
    const greenW = 54;
    const goldOff1 = 84;
    const goldOff2 = 93;

    // Woven warp & weft green bands (multiply blends overlaps into rich deep pine)
    ctx.globalCompositeOperation = 'multiply';
    for (let pos = -span; pos <= span; pos += cell) {
      // Vertical weave band
      ctx.fillStyle = 'rgba(38, 66, 30, 0.80)';
      ctx.fillRect(pos, -span, greenW, span * 2);
      ctx.fillStyle = 'rgba(232, 230, 210, 0.14)';
      ctx.fillRect(pos + greenW * 0.45, -span, 5, span * 2);
      // Flanking hairline gold-olive accent threads in cream gap
      ctx.fillStyle = 'rgba(196, 170, 86, 0.72)';
      ctx.fillRect(pos + goldOff1, -span, 3.5, span * 2);
      ctx.fillRect(pos + goldOff2, -span, 3.5, span * 2);
      ctx.fillStyle = 'rgba(58, 84, 42, 0.48)';
      ctx.fillRect(pos + greenW + 6, -span, 2, span * 2);
      ctx.fillRect(pos - 8, -span, 2, span * 2);

      // Horizontal weave band
      ctx.fillStyle = 'rgba(38, 66, 30, 0.80)';
      ctx.fillRect(-span, pos, span * 2, greenW);
      ctx.fillStyle = 'rgba(232, 230, 210, 0.14)';
      ctx.fillRect(-span, pos + greenW * 0.45, span * 2, 5);
      ctx.fillStyle = 'rgba(196, 170, 86, 0.72)';
      ctx.fillRect(-span, pos + goldOff1, span * 2, 3.5);
      ctx.fillRect(-span, pos + goldOff2, span * 2, 3.5);
      ctx.fillStyle = 'rgba(58, 84, 42, 0.48)';
      ctx.fillRect(-span, pos + greenW + 6, span * 2, 2);
      ctx.fillRect(-span, pos - 8, span * 2, 2);
    }

    // Fine linen cross-hatch twill thread texture over the entire cloth
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(255, 252, 244, 0.25)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let t = -span; t <= span; t += 5) {
      ctx.moveTo(t, -span);
      ctx.lineTo(t, span);
      ctx.moveTo(-span, t);
      ctx.lineTo(span, t);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(20, 34, 14, 0.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let t = -span + 2.5; t <= span; t += 5) {
      ctx.moveTo(t, -span);
      ctx.lineTo(t, span);
      ctx.moveTo(-span, t);
      ctx.lineTo(span, t);
    }
    ctx.stroke();
    ctx.restore();

    // Gentle vignette over outer plaid tablecloth so cream card pops
    const clothVig = ctx.createRadialGradient(W / 2, H / 2, 360, W / 2, H / 2, 820);
    clothVig.addColorStop(0, 'rgba(255, 252, 245, 0.04)');
    clothVig.addColorStop(1, 'rgba(14, 24, 10, 0.22)');
    ctx.fillStyle = clothVig;
    ctx.fillRect(0, 0, W, H);

    // --- 2. Centered Rounded Speckled Cream Cotton Cardstock ---
    const cardX = 122;
    const cardY = 42;
    const cardW = 956;
    const cardH = 716;
    const cardR = 32;

    ctx.save();
    ctx.shadowColor = 'rgba(14, 24, 10, 0.30)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
    drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    const paperGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW * 0.6, cardY + cardH);
    paperGrad.addColorStop(0, '#f3efe5');
    paperGrad.addColorStop(0.5, '#ede7db');
    paperGrad.addColorStop(1, '#e7e0d2');
    ctx.fillStyle = paperGrad;
    ctx.fill();
    ctx.restore();

    // Clip organic recycled paper grain strictly inside cardstock (no bokeh circles!)
    ctx.save();
    drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.clip();

    // Very subtle diagonal warm paper tone variation
    const toneWash = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
    toneWash.addColorStop(0, 'rgba(255, 253, 248, 0.16)');
    toneWash.addColorStop(0.5, 'rgba(218, 208, 190, 0.05)');
    toneWash.addColorStop(1, 'rgba(196, 184, 162, 0.12)');
    ctx.fillStyle = toneWash;
    ctx.fillRect(cardX, cardY, cardW, cardH);

    // Recycled cotton flecks & tiny dark organic paper speckles (matches reference texture)
    for (let i = 0; i < 2400; i++) {
      const px = cardX + rand() * cardW;
      const py = cardY + rand() * cardH;
      const pr = 0.4 + rand() * 0.95;
      const pick = rand();
      if (pick < 0.56) {
        ctx.fillStyle = `rgba(148, 134, 114, ${(0.07 + rand() * 0.13).toFixed(2)})`;
      } else if (pick < 0.84) {
        ctx.fillStyle = `rgba(92, 80, 64, ${(0.09 + rand() * 0.19).toFixed(2)})`;
      } else if (pick < 0.95) {
        ctx.fillStyle = `rgba(255, 253, 248, ${(0.25 + rand() * 0.30).toFixed(2)})`;
      } else {
        // Occasional slightly elongated dark cotton fleck
        ctx.fillStyle = `rgba(110, 96, 76, ${(0.12 + rand() * 0.16).toFixed(2)})`;
        ctx.fillRect(px, py, 1.4 + rand() * 2.2, 0.9 + rand() * 0.8);
        continue;
      }
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle fine paper fibers
    ctx.lineWidth = 0.65;
    for (let i = 0; i < 160; i++) {
      const fx = cardX + rand() * cardW;
      const fy = cardY + rand() * cardH;
      const ang = rand() * Math.PI * 2;
      const len = 3 + rand() * 10;
      ctx.strokeStyle =
        rand() < 0.52 ? 'rgba(130, 116, 98, 0.13)' : 'rgba(255, 252, 246, 0.28)';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len);
      ctx.stroke();
    }

    // Crisp subtle cardstock inner bevel highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
    ctx.lineWidth = 2.2;
    drawRoundedRectPath(ctx, cardX + 1.1, cardY + 1.1, cardW - 2.2, cardH - 2.2, cardR - 1);
    ctx.stroke();
    ctx.restore();

    // Subtle warm edge stroke around cardstock
    ctx.strokeStyle = 'rgba(130, 114, 92, 0.20)';
    ctx.lineWidth = 1.2;
    drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
    ctx.stroke();

    // --- 3. Deep Velvet Crimson Typography ---
    const crimsonMain = '#8d0b12';
    const crimsonDeep = '#76080e';
    const cx = W / 2;

    // "CHRISTMAS" tall condensed high-contrast serif (clean spacing beneath "Merry")
    ctx.save();
    ctx.translate(cx, 266);
    ctx.scale(0.73, 1.24);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = crimsonMain;
    ctx.font = '400 106px "Bodoni Moda", "Cormorant Garamond", "Playfair Display", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
    ctx.fillText('CHRISTMAS', 0, 0);
    ctx.restore();

    // "Merry" ornate calligraphic script hovering gracefully just atop CHRISTMAS
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = crimsonMain;
    ctx.font = '400 106px "Pinyon Script", "Great Vibes", "Alex Brush", cursive';
    ctx.fillText('Merry', cx - 10, 146);
    ctx.restore();

    // Subtitle: "AND HAPPY NEW YEAR!" (bold crisp tracked sans)
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = crimsonDeep;
    ctx.font = '700 20px "Plus Jakarta Sans", "Outfit", sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3.5px';
    ctx.fillText('AND HAPPY NEW YEAR!', cx, 304);
    ctx.restore();

    // Personal salutation line for the receiver (keeps card personalized & faithful)
    const cleanReceiver = (receiver || '').trim();
    const cleanSender = (sender || '').trim() || 'A Friend';
    const salutationText = cleanReceiver ? `For ${cleanReceiver},` : '';

    const rawMsg = (message || DEFAULT_MESSAGE).replace(/\s+/g, ' ').trim();
    const useLongStyle = rawMsg.length > 185;
    let bodyTopY = 350;

    if (salutationText) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.fillStyle = crimsonMain;
      ctx.font = '600 italic 25px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(salutationText, cx, bodyTopY, 720);
      ctx.restore();
      bodyTopY += 38;
    } else {
      bodyTopY += 12;
    }

    // Flowing slanted crimson script wish body (generous clearance above velvet bow)
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = crimsonDeep;
    let lines;
    let step;
    if (useLongStyle) {
      ctx.font = 'italic 500 24px "Cormorant Garamond", Georgia, serif';
      lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 740, 6);
      step = lines.length > 4 ? 30 : 34;
      if (lines.length > 5) {
        ctx.font = 'italic 500 22px "Cormorant Garamond", Georgia, serif';
        lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 760, 6);
      }
    } else {
      ctx.font = '400 34px "Pinyon Script", "Great Vibes", "Alex Brush", cursive';
      lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 740, 5);
      step = lines.length > 4 ? 34 : 38;
      if (lines.length > 4) {
        ctx.font = '400 30px "Pinyon Script", "Great Vibes", "Alex Brush", cursive';
      }
    }

    const availBottom = 508;
    const blockH = (lines.length - 1) * step;
    const centerY = (bodyTopY + availBottom) / 2;
    const firstLineY = Math.max(bodyTopY, centerY - blockH / 2 + 6);
    lines.forEach((line, i) => ctx.fillText(line, cx, firstLineY + i * step, 790));
    ctx.restore();

    // --- 4. Iconic Edge-to-Edge Crimson Velvet Ribbon Band (Full Width like Reference) ---
    const ribY = 588;
    const ribH = 29;
    const ribLeft = 0;
    const ribRight = W;
    const ribW = W;

    // Soft cast shadow onto both cream cardstock & outer plaid fabric
    ctx.save();
    ctx.shadowColor = 'rgba(34, 4, 6, 0.34)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#5e060b';
    ctx.fillRect(ribLeft, ribY, ribW, ribH);
    ctx.restore();

    // Plush velvet sheen across horizontal band
    const bandGrad = ctx.createLinearGradient(0, ribY, 0, ribY + ribH);
    bandGrad.addColorStop(0, '#5a0509');
    bandGrad.addColorStop(0.20, '#ab1a22');
    bandGrad.addColorStop(0.48, '#7a090f');
    bandGrad.addColorStop(0.78, '#b51f27');
    bandGrad.addColorStop(1, '#4a0307');
    ctx.fillStyle = bandGrad;
    ctx.fillRect(ribLeft, ribY, ribW, ribH);

    // Subtle folded edge crease lines where ribbon crosses left & right cardstock edges
    ctx.fillStyle = 'rgba(20, 2, 4, 0.28)';
    ctx.fillRect(cardX - 5, ribY, 5, ribH);
    ctx.fillRect(cardX + cardW, ribY, 5, ribH);
    ctx.fillStyle = 'rgba(255, 196, 192, 0.14)';
    ctx.fillRect(0, ribY + 1.5, W, 1.4);
    ctx.fillRect(0, ribY + ribH - 2.6, W, 1.4);

    // Fine velvet nap micro-texture across full ribbon band
    for (let i = 0; i < 820; i++) {
      const rx = ribLeft + rand() * ribW;
      const ry = ribY + rand() * ribH;
      ctx.fillStyle =
        rand() < 0.5 ? 'rgba(255, 165, 160, 0.08)' : 'rgba(28, 2, 4, 0.14)';
      ctx.fillRect(rx, ry, 1.2 + rand() * 3, 1.1);
    }

    // Gentle shadow pinch underneath bow center
    const pinchShadow = ctx.createRadialGradient(cx, ribY + ribH / 2, 6, cx, ribY + ribH / 2, 96);
    pinchShadow.addColorStop(0, 'rgba(24, 2, 4, 0.56)');
    pinchShadow.addColorStop(1, 'transparent');
    ctx.fillStyle = pinchShadow;
    ctx.fillRect(cx - 100, ribY, 200, ribH);

    // --- 5. Sleek Realistic Hand-Tied Crimson Velvet Bow (Open Loops showing Cream Card!) ---
    const bx = cx;
    const by = ribY + ribH / 2;

    const addVelvetNap = (x0, y0, w, h, count) => {
      for (let i = 0; i < count; i++) {
        ctx.fillStyle =
          rand() < 0.5 ? 'rgba(255, 185, 180, 0.09)' : 'rgba(28, 2, 4, 0.15)';
        ctx.fillRect(x0 + rand() * w, y0 + rand() * h, 1.6, 1.3);
      }
    };

    // Ribbon Tails (steeper graceful drape + sharp angled ribbon-cut ends)
    const drawTail = (pathFn, gradPts, highlightFn) => {
      ctx.save();
      ctx.shadowColor = 'rgba(32, 3, 5, 0.30)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 6;
      pathFn();
      const g = ctx.createLinearGradient(...gradPts);
      g.addColorStop(0, '#510408');
      g.addColorStop(0.32, '#9a141b');
      g.addColorStop(0.68, '#be232c');
      g.addColorStop(1, '#580509');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();

      ctx.save();
      pathFn();
      ctx.clip();
      highlightFn();
      addVelvetNap(bx - 165, by, 330, 128, 180);
      ctx.restore();
    };

    // Left draping tail (steeper diagonal, sharp cut tip)
    drawTail(
      () => {
        ctx.beginPath();
        ctx.moveTo(bx - 8, by + 6);
        ctx.quadraticCurveTo(bx - 74, by + 44, bx - 134, by + 84);
        ctx.lineTo(bx - 132, by + 114);
        ctx.quadraticCurveTo(bx - 68, by + 72, bx + 4, by + 20);
        ctx.closePath();
      },
      [bx - 136, by + 112, bx - 4, by + 12],
      () => {
        ctx.strokeStyle = 'rgba(255, 170, 165, 0.25)';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(bx - 10, by + 12);
        ctx.quadraticCurveTo(bx - 70, by + 48, bx - 128, by + 90);
        ctx.stroke();
      }
    );

    // Right draping tail (slightly varied hand-tied angle)
    drawTail(
      () => {
        ctx.beginPath();
        ctx.moveTo(bx + 8, by + 6);
        ctx.quadraticCurveTo(bx + 76, by + 40, bx + 132, by + 78);
        ctx.lineTo(bx + 140, by + 105);
        ctx.quadraticCurveTo(bx + 70, by + 68, bx - 4, by + 20);
        ctx.closePath();
      },
      [bx + 4, by + 12, bx + 142, by + 100],
      () => {
        ctx.strokeStyle = 'rgba(255, 175, 170, 0.24)';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(bx + 12, by + 12);
        ctx.quadraticCurveTo(bx + 72, by + 44, bx + 130, by + 85);
        ctx.stroke();
      }
    );

    // Open-centered Left Loop (back dark ribbon strap peeking inside loop opening!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bx - 10, by - 4);
    ctx.bezierCurveTo(bx - 54, by - 64, bx - 112, by - 78, bx - 126, by - 52);
    ctx.bezierCurveTo(bx - 134, by - 36, bx - 114, by - 10, bx - 74, by + 1);
    ctx.bezierCurveTo(bx - 100, by - 12, bx - 114, by - 34, bx - 104, by - 48);
    ctx.bezierCurveTo(bx - 92, by - 62, bx - 48, by - 44, bx - 10, by + 5);
    ctx.closePath();
    const lBackG = ctx.createLinearGradient(bx - 128, by - 68, bx - 12, by);
    lBackG.addColorStop(0, '#3a0306');
    lBackG.addColorStop(0.55, '#66080d');
    lBackG.addColorStop(1, '#2b0204');
    ctx.fillStyle = lBackG;
    ctx.fill();
    ctx.restore();

    // Left Loop Front Arch (sleek velvet band wrapping gracefully to knot)
    ctx.save();
    ctx.shadowColor = 'rgba(32, 3, 5, 0.28)';
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.moveTo(bx - 12, by - 5);
    ctx.bezierCurveTo(bx - 48, by - 56, bx - 98, by - 82, bx - 120, by - 60);
    ctx.bezierCurveTo(bx - 138, by - 40, bx - 126, by + 14, bx - 16, by + 10);
    ctx.lineTo(bx - 14, by - 2);
    ctx.bezierCurveTo(bx - 98, by + 4, bx - 120, by - 26, bx - 108, by - 47);
    ctx.bezierCurveTo(bx - 96, by - 66, bx - 50, by - 40, bx - 14, by + 4);
    ctx.closePath();
    const lFrontG = ctx.createLinearGradient(bx - 132, by - 64, bx - 16, by + 10);
    lFrontG.addColorStop(0, '#62060b');
    lFrontG.addColorStop(0.32, '#ba222a');
    lFrontG.addColorStop(0.62, '#8b0b12');
    lFrontG.addColorStop(0.9, '#c62c35');
    lFrontG.addColorStop(1, '#4e0408');
    ctx.fillStyle = lFrontG;
    ctx.fill();
    ctx.restore();

    // Left loop soft highlight glint
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 198, 194, 0.30)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 116, by - 52);
    ctx.bezierCurveTo(bx - 100, by - 76, bx - 56, by - 54, bx - 28, by - 18);
    ctx.stroke();
    ctx.restore();

    // Open-centered Right Loop (taller & airy like reference hand-tied bow!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bx + 10, by - 4);
    ctx.bezierCurveTo(bx + 54, by - 76, bx + 110, by - 88, bx + 126, by - 60);
    ctx.bezierCurveTo(bx + 138, by - 38, bx + 116, by - 6, bx + 72, by + 3);
    ctx.bezierCurveTo(bx + 100, by - 10, bx + 116, by - 36, bx + 106, by - 54);
    ctx.bezierCurveTo(bx + 94, by - 72, bx + 50, by - 52, bx + 10, by + 4);
    ctx.closePath();
    const rBackG = ctx.createLinearGradient(bx + 12, by - 8, bx + 130, by - 76);
    rBackG.addColorStop(0, '#2c0204');
    rBackG.addColorStop(0.55, '#68080e');
    rBackG.addColorStop(1, '#3a0306');
    ctx.fillStyle = rBackG;
    ctx.fill();
    ctx.restore();

    // Right Loop Front Arch (sleek velvet band wrapping outward & back)
    ctx.save();
    ctx.shadowColor = 'rgba(32, 3, 5, 0.28)';
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.moveTo(bx + 12, by - 6);
    ctx.bezierCurveTo(bx + 52, by - 66, bx + 104, by - 92, bx + 124, by - 66);
    ctx.bezierCurveTo(bx + 142, by - 42, bx + 128, by + 16, bx + 14, by + 10);
    ctx.lineTo(bx + 14, by - 2);
    ctx.bezierCurveTo(bx + 102, by + 4, bx + 122, by - 30, bx + 110, by - 54);
    ctx.bezierCurveTo(bx + 96, by - 74, bx + 52, by - 48, bx + 14, by + 4);
    ctx.closePath();
    const rFrontG = ctx.createLinearGradient(bx + 16, by + 10, bx + 136, by - 74);
    rFrontG.addColorStop(0, '#500408');
    rFrontG.addColorStop(0.28, '#c62c35');
    rFrontG.addColorStop(0.58, '#8a0a11');
    rFrontG.addColorStop(0.86, '#bc232b');
    rFrontG.addColorStop(1, '#580509');
    ctx.fillStyle = rFrontG;
    ctx.fill();
    ctx.restore();

    // Right loop soft highlight glint
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 198, 194, 0.30)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx + 26, by - 22);
    ctx.bezierCurveTo(bx + 56, by - 66, bx + 100, by - 84, bx + 118, by - 58);
    ctx.stroke();
    ctx.restore();

    // Center tied velvet knot (compact & plush)
    ctx.save();
    ctx.shadowColor = 'rgba(28, 2, 4, 0.44)';
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.moveTo(bx - 16, by - 14);
    ctx.quadraticCurveTo(bx, by - 19, bx + 16, by - 14);
    ctx.quadraticCurveTo(bx + 22, by, bx + 16, by + 15);
    ctx.quadraticCurveTo(bx, by + 19, bx - 16, by + 15);
    ctx.quadraticCurveTo(bx - 22, by, bx - 16, by - 14);
    ctx.closePath();

    const knotGrad = ctx.createRadialGradient(bx - 4, by - 6, 2, bx, by + 1, 22);
    knotGrad.addColorStop(0, '#c82b34');
    knotGrad.addColorStop(0.45, '#8c0b12');
    knotGrad.addColorStop(1, '#3e0306');
    ctx.fillStyle = knotGrad;
    ctx.fill();
    ctx.restore();

    // Subtle knot pinch creases
    ctx.strokeStyle = 'rgba(42, 2, 4, 0.40)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(bx - 12, by - 8);
    ctx.quadraticCurveTo(bx - 1, by - 2, bx + 12, by - 7);
    ctx.moveTo(bx - 11, by + 7);
    ctx.quadraticCurveTo(bx + 1, by + 2, bx + 11, by + 8);
    ctx.stroke();

    // --- 6. Subtle Sender Attribution Footer (replaces @reallygreatsite) ---
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(118, 12, 18, 0.88)';
    ctx.font = '500 17px "Outfit", "Plus Jakarta Sans", sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.2px';
    ctx.fillText(`From ${cleanSender}  ·  2026`, cx, 728, 600);
    ctx.restore();
  }

  // Layout 5: Pine Wreath — Minimalist Stone-Grey Recycled Paper & Pine-Green Vintage Engraving Santa
  function renderEmeraldCard(ctx, { sender, receiver, message, isSpecial }) {
    const W = 1200;
    const H = 800;

    // Deterministic RNG so preview and PNG download look identical
    let seed = 20261226;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    // --- 1. Cool Stone-Grey Recycled Cotton Paper Backdrop ---
    const paperGrad = ctx.createLinearGradient(0, 0, W, H);
    paperGrad.addColorStop(0, '#e5e5e0');
    paperGrad.addColorStop(0.55, '#dfdfda');
    paperGrad.addColorStop(1, '#d6d7d1');
    ctx.fillStyle = paperGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle organic paper speckles, pulp flecks & dark cotton fibers (matches reference)
    for (let i = 0; i < 3400; i++) {
      const px = rand() * W;
      const py = rand() * H;
      const pick = rand();
      if (pick < 0.56) {
        ctx.fillStyle = `rgba(128, 128, 118, ${(0.06 + rand() * 0.14).toFixed(2)})`;
        ctx.fillRect(px, py, 1.2 + rand() * 1.4, 1.2 + rand() * 1.2);
      } else if (pick < 0.84) {
        ctx.fillStyle = `rgba(74, 76, 68, ${(0.09 + rand() * 0.22).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(px, py, 0.45 + rand() * 1.0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255, 255, 252, ${(0.22 + rand() * 0.34).toFixed(2)})`;
        ctx.fillRect(px, py, 1.2 + rand() * 1.8, 1.1 + rand() * 1.1);
      }
    }

    // Scattered short recycled paper hair fibers
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 200; i++) {
      const fx = rand() * W;
      const fy = rand() * H;
      const ang = rand() * Math.PI * 2;
      const len = 3 + rand() * 11;
      ctx.strokeStyle =
        rand() < 0.6 ? 'rgba(92, 92, 82, 0.16)' : 'rgba(255, 255, 252, 0.28)';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len);
      ctx.stroke();
    }

    // --- 2. Vintage Green Screenprint Engraving Santa (Bottom-Right Corner) ---
    const santaImg = window.PINE_SANTA_IMAGE;
    if (santaImg && santaImg.complete && santaImg.naturalWidth > 0) {
      const drawW = 588;
      const drawH = Math.round((drawW * santaImg.naturalHeight) / santaImg.naturalWidth);
      const sx = W - drawW + 10;
      const sy = H - drawH + 4;
      ctx.save();
      ctx.globalAlpha = 0.96;
      ctx.drawImage(santaImg, sx, sy, drawW, drawH);
      ctx.restore();
    }

    // --- 3. Modern Lowercase Pine-Green Headline + Rule Line ---
    const pineInk = '#347a4e';
    const pineDark = '#2d6e45';

    ctx.save();
    ctx.fillStyle = pineInk;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '400 138px "Outfit", "Plus Jakarta Sans", sans-serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-4px';
    ctx.fillText('merry', 112, 168);
    ctx.fillText('christmas', 246, 286);

    // Bold minimalist horizontal accent bar beside "merry"
    ctx.fillRect(548, 128, 536, 7);
    ctx.restore();

    // --- 4. Editorial All-Caps Left Wish Block (clean clearance from Santa!) ---
    const cleanReceiver = (receiver || '').trim();
    const cleanSender = (sender || '').trim() || 'A Friend';
    const leftX = 116;
    const maxW = 472;
    const bodyText = (message || DEFAULT_MESSAGE).replace(/\s+/g, ' ').trim().toUpperCase();
    const salutation = cleanReceiver ? `FOR ${cleanReceiver.toUpperCase()},` : '';

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pineDark;

    let curY = 368;
    if (salutation) {
      ctx.font = '500 22px "Outfit", "Plus Jakarta Sans", sans-serif';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0.8px';
      ctx.fillText(salutation, leftX, curY, maxW);
      curY += 34;
    }

    let fontSize = bodyText.length > 200 ? 18 : bodyText.length > 130 ? 20 : 25;
    ctx.font = `400 ${fontSize}px "Outfit", "Plus Jakarta Sans", sans-serif`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-0.2px';
    let lines = wrapCanvasText(ctx, bodyText, maxW, 8);
    if (lines.length > 6 && fontSize > 17) {
      fontSize = 17;
      ctx.font = `400 ${fontSize}px "Outfit", "Plus Jakarta Sans", sans-serif`;
      lines = wrapCanvasText(ctx, bodyText, maxW, 8);
    }
    const lineStep = Math.round(fontSize * 1.18);
    lines.forEach((line, i) => ctx.fillText(line, leftX, curY + i * lineStep, maxW));
    ctx.restore();

    // --- 5. Delicate Handwritten Signature (Replaces "Ketut Susilo's family") ---
    const sigBaseY = Math.min(676, Math.max(545, curY + lines.length * lineStep + 62));
    ctx.save();
    ctx.translate(leftX + 4, sigBaseY);
    ctx.rotate(-0.07);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pineDark;
    ctx.font = '400 72px "Sacramento", "Alex Brush", cursive';
    ctx.fillText(cleanSender, 0, 0, 410);
    ctx.font = '400 32px "Caveat", "Sacramento", cursive';
    ctx.fillText('Christmas 2026', 6, 38, 280);
    ctx.restore();
  }

  // Layout 6: Gold Parchment — Cozy Candlelit Glowing Christmas Tree Photo + Champagne-Gold Line Art
  function renderParchmentCard(ctx, { sender, receiver, message, isSpecial }) {
    const W = 1200;
    const H = 800;
    const goldLine = '#ebd59b';
    const goldSoft = 'rgba(235, 213, 155, 0.78)';
    const creamText = '#f5ebd6';

    // --- 1. Deep Warm Candlelit Living-Room Dark Espresso Backdrop ---
    const bg = ctx.createRadialGradient(420, 400, 60, 760, 420, 860);
    bg.addColorStop(0, '#221811');
    bg.addColorStop(0.5, '#140f0b');
    bg.addColorStop(1, '#0b0806');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle warm fireplace glow wash behind right edge
    const hearthGlow = ctx.createRadialGradient(1120, 560, 30, 1080, 520, 360);
    hearthGlow.addColorStop(0, 'rgba(138, 72, 28, 0.24)');
    hearthGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = hearthGlow;
    ctx.fillRect(0, 0, W, H);

    // --- 2. Cozy Glowing Christmas Tree & Gifts Photo on Left (Seamless Espresso Blend) ---
    const art = window.PARCHMENT_ART_ASSETS;
    const photo = art && (art.photo || null);
    if (photo && photo.complete && photo.naturalWidth > 0) {
      const drawH = H;
      const drawW = Math.round((drawH * photo.naturalWidth) / photo.naturalHeight); // ~341px
      ctx.drawImage(photo, 0, 0, drawW, drawH);

      // Seamless feathered fade blending photo right edge cleanly into dark espresso backdrop
      const fade = ctx.createLinearGradient(drawW - 120, 0, drawW + 2, 0);
      fade.addColorStop(0, 'rgba(18, 13, 10, 0)');
      fade.addColorStop(0.55, 'rgba(18, 13, 10, 0.70)');
      fade.addColorStop(1, 'rgba(18, 13, 10, 1)');
      ctx.fillStyle = fade;
      ctx.fillRect(drawW - 120, 0, 124, H);

      // Clean solid seamless bridge from photo edge to right espresso canvas
      const bridge = ctx.createLinearGradient(drawW, 0, drawW + 180, 0);
      bridge.addColorStop(0, 'rgba(18, 13, 10, 1)');
      bridge.addColorStop(1, 'rgba(18, 13, 10, 0)');
      ctx.fillStyle = bridge;
      ctx.fillRect(drawW, 0, 180, H);
    }

    // Soft dark vignette over entire card so golden calligraphy glows brightly
    const vig = ctx.createRadialGradient(740, 390, 260, 620, 400, 820);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(6, 4, 3, 0.42)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // --- 3. Diagonal Draping Warm String Fairy Lights (Top-Left & Top-Right) ---
    const drawFairyStrand = (x0, y0, cx, cy, x1, y1, bulbs) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(232, 206, 148, 0.46)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.stroke();
      for (let i = 1; i <= bulbs; i++) {
        const t = i / (bulbs + 1);
        const omt = 1 - t;
        const bx = omt * omt * x0 + 2 * omt * t * cx + t * t * x1;
        const by = omt * omt * y0 + 2 * omt * t * cy + t * t * y1;
        const halo = ctx.createRadialGradient(bx, by, 1, bx, by, 16);
        halo.addColorStop(0, 'rgba(255, 245, 204, 0.96)');
        halo.addColorStop(0.32, 'rgba(246, 204, 118, 0.42)');
        halo.addColorStop(1, 'rgba(246, 204, 118, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(bx, by, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff9df';
        ctx.beginPath();
        ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    drawFairyStrand(195, -6, 360, 88, 520, -6, 6);
    drawFairyStrand(935, -6, 1080, 118, 1210, 210, 6);
    drawFairyStrand(1010, -6, 1120, 66, 1210, 112, 4);

    // --- 4. Helper: Delicate Champagne-Gold Star-Snowflake Line Art ---
    const drawGoldLineSnowflake = (cx, cy, r, rot, alpha = 0.92) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = goldLine;
      ctx.fillStyle = goldLine;
      ctx.lineWidth = Math.max(1.1, r * 0.032);
      ctx.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(r * 0.9, 0);
        ctx.stroke();
        // Diagonal chevron barbs
        [0.42, 0.66].forEach((pos, idx) => {
          const sp = idx === 0 ? r * 0.22 : r * 0.14;
          ctx.beginPath();
          ctx.moveTo(r * pos, 0);
          ctx.lineTo(r * (pos + 0.14), -sp);
          ctx.moveTo(r * pos, 0);
          ctx.lineTo(r * (pos + 0.14), sp);
          ctx.stroke();
        });
        ctx.beginPath();
        ctx.arc(r * 0.95, 0, Math.max(1.6, r * 0.055), 0, Math.PI * 2);
        ctx.fill();
        // Minor intermediate spoke
        ctx.rotate(Math.PI / 6);
        ctx.beginPath();
        ctx.moveTo(r * 0.18, 0);
        ctx.lineTo(r * 0.62, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(r * 0.67, 0, Math.max(1.2, r * 0.036), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = '#140f0b';
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    // Place crisp golden snowflakes around margins matching reference
    drawGoldLineSnowflake(428, 286, 30, 0.15, 0.88);
    drawGoldLineSnowflake(394, 178, 17, 0.4, 0.72);
    drawGoldLineSnowflake(1088, 668, 56, 0.08, 0.92);
    drawGoldLineSnowflake(1108, 492, 34, 0.25, 0.88);
    drawGoldLineSnowflake(1168, 578, 22, 0.12, 0.72);
    drawGoldLineSnowflake(436, 706, 20, 0.22, 0.82);
    drawGoldLineSnowflake(928, 766, 30, 0.0, 0.85);
    drawGoldLineSnowflake(1088, 74, 18, 0.3, 0.72);

    // --- 5. Three Delicate Outlined Gold Poinsettia / Winter Lily Blossoms ---
    const drawGoldBlossom = (fx, fy, fr, rot) => {
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(rot);
      ctx.strokeStyle = goldLine;
      ctx.lineWidth = 1.45;
      ctx.fillStyle = 'rgba(18, 13, 9, 0.55)';
      const petals = 6;
      for (let i = 0; i < petals; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / petals);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(fr * 0.34, -fr * 0.28, fr * 0.72, -fr * 0.22, fr, 0);
        ctx.bezierCurveTo(fr * 0.72, fr * 0.22, fr * 0.34, fr * 0.28, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Delicate central vein & side lines
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(fr * 0.18, 0);
        ctx.lineTo(fr * 0.78, 0);
        ctx.moveTo(fr * 0.28, -fr * 0.04);
        ctx.lineTo(fr * 0.56, -fr * 0.10);
        ctx.moveTo(fr * 0.28, fr * 0.04);
        ctx.lineTo(fr * 0.56, fr * 0.10);
        ctx.stroke();
        ctx.lineWidth = 1.45;
        ctx.restore();
      }
      // Center dotted stamen cluster
      ctx.fillStyle = '#140f0b';
      ctx.beginPath();
      ctx.arc(0, 0, fr * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let d = 0; d < 6; d++) {
        const a = (d * Math.PI) / 3;
        ctx.fillStyle = goldLine;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * fr * 0.09, Math.sin(a) * fr * 0.09, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };
    drawGoldBlossom(752, 108, 42, -0.2);
    drawGoldBlossom(698, 166, 36, 0.35);
    drawGoldBlossom(818, 160, 32, 0.12);

    // --- 6. Geometric Gold Line-Art Christmas Tree & Gift Boxes (Right Edge) ---
    ctx.save();
    ctx.translate(1098, 250);
    ctx.strokeStyle = goldLine;
    ctx.lineWidth = 1.55;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Star topper
    drawStarShape(ctx, 0, -98, 12, 4.5, 5);
    ctx.stroke();
    // Stylized zigzag gold garland tree outline
    ctx.beginPath();
    ctx.moveTo(0, -82);
    ctx.lineTo(-24, -40);
    ctx.lineTo(24, -40);
    ctx.moveTo(-14, -40);
    ctx.lineTo(-42, 10);
    ctx.lineTo(42, 10);
    ctx.moveTo(-26, 10);
    ctx.lineTo(-56, 66);
    ctx.lineTo(56, 66);
    ctx.moveTo(0, -82);
    ctx.lineTo(24, -40);
    ctx.moveTo(14, -40);
    ctx.lineTo(42, 10);
    ctx.moveTo(26, 10);
    ctx.lineTo(56, 66);
    ctx.stroke();
    // Diagonal garland strokes + bauble circles
    ctx.beginPath();
    ctx.moveTo(-18, -56);
    ctx.lineTo(18, -32);
    ctx.moveTo(-34, -8);
    ctx.lineTo(34, 18);
    ctx.moveTo(-46, 38);
    ctx.lineTo(46, 64);
    ctx.stroke();
    [[-12, -48], [16, -24], [-22, -4], [24, 18], [-28, 42], [20, 48]].forEach(([ox, oy]) => {
      ctx.fillStyle = '#140f0b';
      ctx.beginPath();
      ctx.arc(ox, oy, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    // Outlined geometric gifts below tree
    ctx.strokeRect(-72, 34, 34, 42);
    ctx.beginPath();
    ctx.moveTo(-55, 34);
    ctx.lineTo(-55, 76);
    ctx.moveTo(-72, 55);
    ctx.lineTo(-38, 55);
    ctx.stroke();
    ctx.strokeRect(24, 46, 36, 30);
    ctx.beginPath();
    ctx.moveTo(42, 46);
    ctx.lineTo(42, 76);
    ctx.moveTo(24, 61);
    ctx.lineTo(60, 61);
    ctx.stroke();
    // Delicate line-art base horizon
    ctx.beginPath();
    ctx.moveTo(-82, 76);
    ctx.lineTo(82, 76);
    ctx.stroke();
    ctx.restore();

    // --- 7. Warm Ivory & Champagne-Gold Invitation Typography (Center x = 762) ---
    const cx = 762;
    const cleanReceiver = (receiver || '').trim();
    const cleanSender = (sender || '').trim() || 'A Friend';

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Top soft ivory intro line
    ctx.fillStyle = creamText;
    ctx.font = '400 22px "Lora", "Cormorant Garamond", Georgia, serif';
    ctx.fillText(isSpecial ? 'A special holiday wish for you' : 'Wishing you a joyful', cx, 234);

    // Sweeping Champagne-Gold Calligraphic "Christmas" + Signature Underline Swoosh
    ctx.fillStyle = '#f2dfa6';
    ctx.font = '400 124px "Great Vibes", "Alex Brush", cursive';
    ctx.shadowColor = 'rgba(242, 214, 134, 0.25)';
    ctx.shadowBlur = 14;
    ctx.fillText('Christmas', cx - 6, 348);
    ctx.shadowBlur = 0;

    // Graceful curved flourish swoosh looping beneath "Christmas"
    ctx.strokeStyle = '#f0daa0';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 216, 358);
    ctx.bezierCurveTo(cx - 196, 396, cx + 18, 356, cx + 216, 366);
    ctx.stroke();

    // Sub-headline beneath swoosh right-offset like "Celebration" in reference
    ctx.fillStyle = creamText;
    ctx.font = '400 28px "Lora", Georgia, serif';
    ctx.fillText('& Happy New Year', cx + 106, 404);

    // Personalized salutation
    let curY = 454;
    if (cleanReceiver) {
      ctx.fillStyle = goldLine;
      ctx.font = 'italic 600 30px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`For ${cleanReceiver},`, cx, curY, 540);
      curY += 36;
    }

    // Wish body in warm cream serif
    const rawMsg = (message || DEFAULT_MESSAGE).replace(/\s+/g, ' ').trim();
    let fontSize = rawMsg.length > 210 ? 18 : rawMsg.length > 130 ? 20 : 22;
    ctx.fillStyle = 'rgba(245, 236, 218, 0.94)';
    ctx.font = `400 ${fontSize}px "Lora", "Crimson Pro", Georgia, serif`;
    let lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 575, 6);
    if (lines.length > 5 && fontSize > 17) {
      fontSize = 17;
      ctx.font = `400 ${fontSize}px "Lora", "Crimson Pro", Georgia, serif`;
      lines = wrapCanvasText(ctx, message || DEFAULT_MESSAGE, 590, 6);
    }
    const lineStep = Math.round(fontSize * 1.42);
    lines.forEach((line, i) => ctx.fillText(line, cx, curY + i * lineStep, 600));

    // Ornate Gold Filigree Divider Bar with Central Medallion Star
    const divY = Math.min(646, Math.max(596, curY + lines.length * lineStep + 22));
    ctx.strokeStyle = goldSoft;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 210, divY);
    ctx.lineTo(cx - 26, divY);
    ctx.moveTo(cx + 26, divY);
    ctx.lineTo(cx + 210, divY);
    ctx.stroke();

    // Flanking diamond tips
    ctx.fillStyle = goldLine;
    [-210, 210].forEach((off) => {
      ctx.beginPath();
      ctx.moveTo(cx + off, divY - 5);
      ctx.lineTo(cx + off + 5, divY);
      ctx.lineTo(cx + off, divY + 5);
      ctx.lineTo(cx + off - 5, divY);
      ctx.closePath();
      ctx.fill();
    });

    // Central star circle medallion
    ctx.fillStyle = '#140f0b';
    ctx.beginPath();
    ctx.arc(cx, divY, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = goldLine;
    drawStarShape(ctx, cx, divY, 8.5, 3, 6);
    ctx.fill();

    // Bottom Sender Attribution & Date
    ctx.fillStyle = creamText;
    ctx.font = '500 17px "Cinzel", "Outfit", serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3.2px';
    ctx.fillText(`FROM  ${cleanSender.toUpperCase()}`, cx, divY + 42, 480);

    ctx.fillStyle = goldLine;
    ctx.font = '400 18px "Lora", Georgia, serif';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.2px';
    ctx.fillText('December 25  ·  2026', cx, divY + 72, 360);
    ctx.restore();
  }

  function renderKeepsakeCardToCanvas(canvas, { sender, receiver, message, isSpecial = false, styleId }) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const chosenId = styleId || state.activeCardStyle || state.activeTheme || 'gold';
    const renderers = {
      gold: renderGoldCard,
      antarctic: renderAntarcticCard,
      snowy: renderSnowyCard,
      crimson: renderCrimsonCard,
      emerald: renderEmeraldCard,
      parchment: renderParchmentCard,
    };
    const draw = renderers[chosenId] || renderGoldCard;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    draw(ctx, { sender, receiver, message, isSpecial });
    return chosenId;
  }

  function getAllCardArtImages() {
    const list = [];
    if (window.PINE_SANTA_IMAGE) list.push(window.PINE_SANTA_IMAGE);
    if (window.PARCHMENT_ART_ASSETS) {
      Object.values(window.PARCHMENT_ART_ASSETS).forEach((im) => {
        if (im) list.push(im);
      });
    }
    if (window.ANTARCTIC_ART_ASSETS) {
      Object.values(window.ANTARCTIC_ART_ASSETS).forEach((im) => {
        if (im) list.push(im);
      });
    }
    return list;
  }

  function waitForCardImage(img, timeoutMs = 4500) {
    if (!img) return Promise.resolve();
    const waitLoad = new Promise((resolve) => {
      if (img.complete && img.naturalWidth > 0) {
        resolve();
        return;
      }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        img.removeEventListener('load', finish);
        img.removeEventListener('error', finish);
        resolve();
      };
      img.addEventListener('load', finish, { once: true });
      img.addEventListener('error', finish, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        // Trigger one clean re-decode on mobile WebViews that reported complete before decoding data URI
        const savedSrc = img.getAttribute('src') || img.src;
        if (savedSrc) img.src = savedSrc;
      }
      window.setTimeout(finish, timeoutMs);
    });
    return waitLoad.then(() => {
      if (img.naturalWidth > 0 && typeof img.decode === 'function') {
        return img.decode().catch(() => {});
      }
      return undefined;
    });
  }

  // Repaint inline Save Wish preview automatically if any card image finishes loading late on mobile
  getAllCardArtImages().forEach((img) => {
    if (img.complete && img.naturalWidth > 0) return;
    img.addEventListener(
      'load',
      () => {
        if (state.currentChapter === 5) renderInlineSaveCardPreview();
      },
      { once: true }
    );
  });

  async function ensureCardFontsLoaded() {
    try {
      const assetImgs = getAllCardArtImages();
      const fontsPromise = (async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready;
          const specs = [
            '700 54px "Cinzel"',
            'italic 500 29px "EB Garamond"',
            '400 68px "Great Vibes"',
            '700 48px "Space Grotesk"',
            '400 138px "Outfit"',
            '500 22px "Outfit"',
            '400 72px "Sacramento"',
            '400 32px "Caveat"',
            '400 24px "Outfit"',
            '700 64px "Caveat"',
            '400 50px "Berkshire Swash"',
            '400 22px "Merriweather"',
            '700 58px "Dancing Script"',
            '400 108px "Bodoni Moda"',
            '400 118px "Pinyon Script"',
            '400 35px "Pinyon Script"',
            '700 21px "Plus Jakarta Sans"',
            '600 italic 26px "Cormorant Garamond"',
            '500 17px "Outfit"',
            '700 54px "Playfair Display"',
            'italic 700 118px "Lobster Two"',
            'italic 700 38px "Lobster Two"',
            '700 28px "Plus Jakarta Sans"',
            '500 28px "Caveat"',
            '700 80px "Libre Baskerville"',
            '700 78px "Libre Baskerville"',
            '400 52px "Parisienne"',
            'italic 400 23px "Libre Baskerville"',
            '400 112px "Alex Brush"',
            '400 66px "Alex Brush"',
            '500 20px "Cinzel"',
            '500 22px "Cormorant Garamond"',
            'italic 700 52px "Philosopher"',
            'italic 400 26px "Lora"',
            '400 68px "Sacramento"',
            'italic 700 54px "Cormorant Garamond"',
            '400 27px "Crimson Pro"',
            '400 66px "Parisienne"',
          ];
          await Promise.allSettled(specs.map((s) => document.fonts.load(s)));
        }
      })();

      await Promise.allSettled([
        fontsPromise,
        ...assetImgs.map((img) => waitForCardImage(img)),
      ]);
    } catch {
      // ignore font/image loading timeout
    }
  }

  function generateKeepsakePng({ sender, receiver, message, isSpecial = false, styleId }) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const chosenId = renderKeepsakeCardToCanvas(canvas, {
      sender,
      receiver,
      message,
      isSpecial,
      styleId,
    });

    const safeFileName = (receiver || 'Friend').replace(/[^a-z0-9]/gi, '_') || 'Friend';
    const link = document.createElement('a');
    link.download = `Christmas-Wish-${chosenId}-for-${safeFileName}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  async function renderInlineSaveCardPreview() {
    if (!inlineCardPreviewCanvas) return;
    await ensureCardFontsLoaded();
    const current = state.wishList && state.wishList[state.wishIndex];
    const isSpecial = Boolean(current && current.type === 'personal');
    renderKeepsakeCardToCanvas(inlineCardPreviewCanvas, {
      sender: state.sender,
      receiver: state.receiver,
      message: state.message,
      isSpecial,
      styleId: state.activeCardStyle,
    });
  }

  async function renderPreviewCanvasModal() {
    if (!cardPreviewCanvas) return;
    await ensureCardFontsLoaded();
    const current = state.wishList && state.wishList[state.wishIndex];
    const isSpecial = Boolean(current && current.type === 'personal');
    renderKeepsakeCardToCanvas(cardPreviewCanvas, {
      sender: state.sender,
      receiver: state.receiver,
      message: state.message,
      isSpecial,
      styleId: state.activeCardStyle,
    });
  }

  async function downloadKeepsakeCard() {
    await ensureCardFontsLoaded();
    const current = state.wishList && state.wishList[state.wishIndex];
    const isSpecial = Boolean(current && current.type === 'personal');
    generateKeepsakePng({
      sender: state.sender,
      receiver: state.receiver,
      message: state.message,
      isSpecial,
      styleId: state.activeCardStyle,
    });
    recordCardSave(state.sender, state.receiver, state.accessTier);
    showToast('Keepsake card saved to your downloads!');
  }

  // =========================================================================
  // 6. EVENT LISTENERS & INTERACTIVITY
  // =========================================================================
  // Subtle 3D tilt on desktop envelope gate
  if (window.matchMedia('(pointer: fine)').matches) {
    envelopeTiltCard.addEventListener('mousemove', (e) => {
      if (keepsakeEnvelope.classList.contains('unsealing')) return;
      const rect = envelopeTiltCard.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      keepsakeEnvelope.style.transform = `rotateY(${nx * 6}deg) rotateX(${-ny * 5}deg)`;
    });

    envelopeTiltCard.addEventListener('mouseleave', () => {
      keepsakeEnvelope.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  function getFirebaseBaseUrl() {
    return (HOST_CONFIG.firebaseDbUrl || '').trim().replace(/\/+$/, '');
  }

  function safeFirebaseKey(str) {
    return str.toLowerCase().replace(/[^a-z0-9_-]/g, '_').slice(0, 64) || 'guest';
  }

  async function recordVisit(sender, receiver, accessTier) {
    const nowIso = new Date().toISOString();
    const key = `${safeFirebaseKey(receiver)}__${safeFirebaseKey(sender)}`;

    // Local tracking fallback
    let localVisits = {};
    try {
      localVisits = JSON.parse(localStorage.getItem(STORAGE_VISITS_KEY) || '{}');
    } catch {
      localVisits = {};
    }
    const prevLocal = localVisits[key] || { receiver, sender, visits: 0, cardSaves: 0 };
    localVisits[key] = {
      receiver,
      sender,
      accessTier,
      visits: (prevLocal.visits || 0) + 1,
      cardSaves: prevLocal.cardSaves || 0,
      lastVisitedAt: nowIso,
      lastSavedAt: prevLocal.lastSavedAt || null,
    };
    localStorage.setItem(STORAGE_VISITS_KEY, JSON.stringify(localVisits));

    // Render + Neon backend API
    if (state.serverMode) {
      try {
        await fetch('/api/visits', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ receiver, sender, accessTier }),
        });
        return;
      } catch {
        // Continue to fallback
      }
    }

    // Optional Firebase RTDB Cloud Sync
    const fb = getFirebaseBaseUrl();
    if (fb) {
      try {
        const res = await fetch(`${fb}/visits/${key}.json`);
        const existing = res.ok ? await res.json() : null;
        const nextCount = existing && typeof existing.visits === 'number' ? existing.visits + 1 : 1;
        await fetch(`${fb}/visits/${key}.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            receiver,
            sender,
            accessTier,
            visits: nextCount,
            lastVisitedAt: nowIso,
          }),
        });
      } catch {
        // Ignore network errors silently for visitor UX
      }
    }
  }

  async function recordCardSave(sender, receiver, accessTier) {
    if (!sender || !receiver) return;
    const nowIso = new Date().toISOString();
    const key = `${safeFirebaseKey(receiver)}__${safeFirebaseKey(sender)}`;

    let localVisits = {};
    try {
      localVisits = JSON.parse(localStorage.getItem(STORAGE_VISITS_KEY) || '{}');
    } catch {
      localVisits = {};
    }
    const prevLocal = localVisits[key] || { receiver, sender, accessTier, visits: 1, cardSaves: 0 };
    localVisits[key] = {
      ...prevLocal,
      receiver,
      sender,
      accessTier,
      cardSaves: (prevLocal.cardSaves || 0) + 1,
      lastSavedAt: nowIso,
    };
    localStorage.setItem(STORAGE_VISITS_KEY, JSON.stringify(localVisits));

    if (state.serverMode) {
      try {
        await fetch('/api/card-saved', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ receiver, sender, accessTier }),
        });
        return;
      } catch {
        // Ignore network errors silently
      }
    }

    const fb = getFirebaseBaseUrl();
    if (fb) {
      try {
        const res = await fetch(`${fb}/visits/${key}.json`);
        const existing = res.ok ? await res.json() : null;
        const nextSaves = existing && typeof existing.cardSaves === 'number' ? existing.cardSaves + 1 : 1;
        await fetch(`${fb}/visits/${key}.json`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cardSaves: nextSaves, lastSavedAt: nowIso }),
        });
      } catch {
        // Ignore network errors silently
      }
    }
  }

  async function saveReplyForSender(fromReceiver, toSender, wishText) {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      fromReceiver,
      toSender,
      wishText,
      createdAt: new Date().toISOString(),
    };

    let localReplies = [];
    try {
      localReplies = JSON.parse(localStorage.getItem(STORAGE_REPLIES_KEY) || '[]');
    } catch {
      localReplies = [];
    }
    localReplies.unshift(entry);
    localStorage.setItem(STORAGE_REPLIES_KEY, JSON.stringify(localReplies.slice(0, 100)));

    if (state.serverMode) {
      try {
        await fetch('/api/replies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fromReceiver, toSender, wishText }),
        });
        return;
      } catch {
        // Fallback already saved locally
      }
    }

    const fb = getFirebaseBaseUrl();
    if (fb) {
      try {
        await fetch(`${fb}/replies.json`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        });
      } catch {
        // Fallback already saved locally
      }
    }
  }

  async function fetchAnalyticsData() {
    let visitsObj = {};
    let repliesArr = [];
    let storageMode = 'local';

    if (state.serverMode && state.studioPinSession) {
      try {
        const res = await fetch('/api/admin/analytics', {
          headers: { 'x-studio-pin': state.studioPinSession },
        });
        if (res.ok) {
          const data = await res.json();
          if (state.serverConfig) {
            state.serverConfig.defaultWishes = data.defaultWishes || state.serverConfig.defaultWishes;
          }
          state.serverFriends = Array.isArray(data.friends) ? data.friends : [];
          renderSavedLinks();
          return {
            visits: Array.isArray(data.visits) ? data.visits : [],
            replies: Array.isArray(data.replies) ? data.replies : [],
            storageMode: data.dbConnected ? 'neon' : 'server-no-db',
          };
        }
      } catch {
        // Fall through to local
      }
    }

    try {
      visitsObj = JSON.parse(localStorage.getItem(STORAGE_VISITS_KEY) || '{}');
    } catch {
      visitsObj = {};
    }
    try {
      repliesArr = JSON.parse(localStorage.getItem(STORAGE_REPLIES_KEY) || '[]');
    } catch {
      repliesArr = [];
    }

    const fb = getFirebaseBaseUrl();
    if (fb) {
      try {
        const [vRes, rRes] = await Promise.all([
          fetch(`${fb}/visits.json`),
          fetch(`${fb}/replies.json`),
        ]);
        if (vRes.ok) {
          const cloudVisits = await vRes.json();
          if (cloudVisits && typeof cloudVisits === 'object') {
            visitsObj = cloudVisits;
          }
          storageMode = 'firebase';
        }
        if (rRes.ok) {
          const cloudReplies = await rRes.json();
          if (cloudReplies && typeof cloudReplies === 'object') {
            repliesArr = Object.values(cloudReplies);
          } else if (cloudReplies === null) {
            repliesArr = [];
          }
          storageMode = 'firebase';
        }
      } catch {
        storageMode = 'local';
      }
    }

    const visits = Object.values(visitsObj).sort(
      (a, b) => new Date(b.lastVisitedAt || 0) - new Date(a.lastVisitedAt || 0)
    );
    const replies = repliesArr.sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );

    return { visits, replies, storageMode };
  }

  function triggerGateError(message, invalidFields = []) {
    formError.textContent = message;
    invalidFields.forEach((input) => {
      input.classList.remove('input-invalid');
      void input.offsetWidth;
      input.classList.add('input-invalid');
    });
  }

  function getLockedSenderName() {
    return formatName(
      (state.serverConfig && state.serverConfig.defaultSender) ||
        HOST_CONFIG.defaultSender ||
        'Arun'
    );
  }

  wishGateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const sender = getLockedSenderName();
    senderInput.value = sender;
    const receiver = formatName(receiverInput.value);
    const passcode = passcodeInput ? passcodeInput.value : '';

    senderInput.classList.remove('input-invalid');
    receiverInput.classList.remove('input-invalid');
    if (passcodeInput) passcodeInput.classList.remove('input-invalid');
    formError.textContent = '';

    if (!receiver) {
      triggerGateError('Please enter your name to unseal your wish.', [receiverInput]);
      return;
    }

    if (state.activeEnvelope && state.activeEnvelope.m !== 'open') {
      // Check if this friend was later removed/cleared from the sender's friends list
      let wasRemoved = isEnvelopeLocallyRemoved(state.activeEnvelope, await computeFriendId(sender, receiver));
      if (!wasRemoved && state.serverMode) {
        try {
          const chk = await fetch('/api/check-friend-removed', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sender, receiver }),
          });
          if (chk.ok) {
            const chkData = await chk.json();
            if (chkData.removed) {
              wasRemoved = true;
              state.activeEnvelope = null;
              passcodeGroup.classList.add('hidden');
              state.sender = chkData.sender || sender;
              state.receiver = chkData.receiver || receiver;
              state.wishList = chkData.wishList && chkData.wishList.length ? chkData.wishList : buildWishItems([], true);
              state.wishIndex = 0;
              state.accessTier = 'Default Only';
            }
          }
        } catch {
          // ignore
        }
      } else if (wasRemoved) {
        state.activeEnvelope = null;
        passcodeGroup.classList.add('hidden');
        state.sender = sender;
        state.receiver = receiver;
        state.wishList = buildWishItems([], true);
        state.wishIndex = 0;
        state.accessTier = 'Default Only';
      }

      if (!wasRemoved) {
        if (state.activeEnvelope.p === 1 && !passcode.trim()) {
          passcodeGroup.classList.remove('hidden');
          triggerGateError('Please enter the secret passcode to unlock this private wish.', [passcodeInput]);
          return;
        }
        const unlocked = await decryptWishEnvelope(state.activeEnvelope, sender, receiver, passcode);
        if (!unlocked) {
          triggerGateError(
            'The wax seal stays locked — the sender name, receiver name, or passcode does not match this wish.',
            state.activeEnvelope.p === 1 ? [senderInput, receiverInput, passcodeInput] : [senderInput, receiverInput]
          );
          return;
        }
        state.sender = unlocked.sender;
        state.receiver = unlocked.receiver;
        state.wishList = buildWishItems(unlocked.wishes, unlocked.includeDefaults);
        state.wishIndex = 0;
        state.accessTier = 'Private Link';
      }
    } else if (state.activeEnvelope && state.activeEnvelope.m === 'open') {
      const openUnlocked = await decryptWishEnvelope(state.activeEnvelope, sender, receiver, '');
      state.sender = openUnlocked.sender;
      state.receiver = openUnlocked.receiver;
      state.wishList = buildWishItems(openUnlocked.wishes, openUnlocked.includeDefaults);
      state.wishIndex = 0;
      state.accessTier = 'Shared Link';
    } else if (state.serverMode) {
      try {
        const res = await fetch('/api/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sender, receiver, passcode }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          if (data.needsPasscode) {
            passcodeGroup.classList.remove('hidden');
            if (data.hint) {
              gateHint.textContent = `💡 Hint from sender: ${data.hint}`;
              gateHint.classList.remove('hidden');
            }
            if (passcodeInput) passcodeInput.focus();
          }
          const badFields = data.needsPasscode
            ? [passcodeInput]
            : [senderInput, receiverInput];
          triggerGateError(data.error || 'Could not unlock wish.', badFields);
          return;
        }
        state.sender = data.sender;
        state.receiver = data.receiver;
        state.wishList = data.wishList && data.wishList.length ? data.wishList : buildWishItems([], true);
        state.wishIndex = 0;
        state.accessTier = data.accessTier || 'Default Only';
      } catch {
        triggerGateError('Network error while checking your wish. Please try again.', [senderInput, receiverInput]);
        return;
      }
    } else {
      const matched = matchConfigWish(sender, receiver, passcode);
      if (matched.error) {
        if (matched.needsPasscode) {
          passcodeGroup.classList.remove('hidden');
          if (matched.hint) {
            gateHint.textContent = `💡 Hint from sender: ${matched.hint}`;
            gateHint.classList.remove('hidden');
          }
          if (passcodeInput) passcodeInput.focus();
        }
        const badFields = matched.needsPasscode
          ? [passcodeInput]
          : [senderInput, receiverInput];
        triggerGateError(matched.error, badFields);
        return;
      }
      state.sender = matched.sender;
      state.receiver = matched.receiver;
      state.wishList = matched.wishList;
      state.wishIndex = 0;
      state.accessTier = matched.accessTier;
    }

    // Track visit count & opened name for Sender Dashboard
    recordVisit(state.sender, state.receiver, state.accessTier);

    // Trigger sound + wax seal burst + envelope flap unfold
    audio.startMusic();
    audio.playSparkleSweep();

    const btnRect = document.getElementById('openWishBtn').getBoundingClientRect();
    spawnBurst(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 56, 0.78);

    keepsakeEnvelope.style.transform = '';
    keepsakeEnvelope.classList.add('unsealing');

    scheduleTimer(() => {
      startAnimaticSequence();
    }, 1050);
  });

  audioToggleBtn.addEventListener('click', () => {
    if (state.introActive && introVideo) {
      if (audioLabel.textContent === 'Tap for Sound ♪' || (!state.muted && introVideo.muted)) {
        introVideo.muted = false;
        introVideo.volume = 0.88;
        if (introSoundPrompt) introSoundPrompt.classList.add('hidden');
        setIntroSoundUi(true, false);
        primeBgAudioOnGesture();
        return;
      }
      state.muted = !state.muted;
      introVideo.muted = state.muted;
      if (firecrackers) firecrackers.setSoundEnabled(!state.muted);
      if (introSoundPrompt) introSoundPrompt.classList.add('hidden');
      setIntroSoundUi(!state.muted, false);
      if (!state.muted) {
        primeBgAudioOnGesture();
      }
      return;
    }

    if (audioLabel.textContent === 'Tap for Music ♪' && !state.muted) {
      audio.startMusic();
      return;
    }
    state.muted = !state.muted;
    audioToggleBtn.classList.toggle('muted', state.muted);
    audioLabel.textContent = state.muted ? 'Sound Off' : 'Sound On';
    audio.setMuted(state.muted);
    if (!state.muted) {
      audio.startMusic();
    }
  });

  skipCinemaBtn.addEventListener('click', () => {
    audio.playSparkleSweep();
    jumpToFinale();
  });

  chapterPills.forEach((pill) => {
    pill.style.cursor = 'pointer';
    pill.addEventListener('click', () => {
      const ch = Number(pill.dataset.chapter);
      if (ch === 5) {
        jumpToSaveWish();
      } else if (ch === 4) {
        jumpToFinale();
      } else {
        clearAllTimers();
        document.body.classList.remove('finale-mode');
        document.body.classList.add('cinema-mode');
        activateChapter(ch);
        if (ch === 1) {
          scheduleTimer(() => activateChapter(2), 4500);
          scheduleTimer(() => activateChapter(3), 9800);
          scheduleTimer(() => activateChapter(4), 13800);
        } else if (ch === 2) {
          scheduleTimer(() => activateChapter(3), 5000);
          scheduleTimer(() => activateChapter(4), 9000);
        } else if (ch === 3) {
          scheduleTimer(() => activateChapter(4), 4000);
        }
      }
    });
  });

  // Interactive Ornaments during Scene 2
  document.querySelectorAll('.ornament').forEach((orn) => {
    orn.addEventListener('click', () => {
      const rect = orn.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26, 0.85);
      audio.playBell(880 + Math.random() * 260, 1.1, 0.18);
      if (treeBlessingHint && orn.dataset.wish) {
        treeBlessingHint.textContent = `✦ "${orn.dataset.wish}"`;
      }
    });
  });

  // Subtle Cursor Stardust Trail
  if (window.matchMedia('(pointer: fine)').matches) {
    let lastTrailTime = 0;
    window.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastTrailTime < 45) return;
      lastTrailTime = now;
      particles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.4 - Math.random() * 0.7,
        r: 1.2 + Math.random() * 1.4,
        life: 0.75,
        decay: 0.025,
        color: '255, 224, 144',
      });
    });
  }

  lanternBtn.addEventListener('click', () => {
    spawnLantern();
    scheduleTimer(() => spawnLantern(), 160);
    scheduleTimer(() => spawnLantern(), 320);
    audio.playBell(783.99, 1.4, 0.16);
    const randomWish = drawRandomLanternWish();
    showToast(`🏮 Lantern released for ${state.receiver}: "${randomWish}"`);
  });

  if (santaFlybyBtn) {
    santaFlybyBtn.addEventListener('click', () => {
      if (santaRoamer.active) {
        pickSantaWaypoint();
        dropGiftsFromSanta(4);
      } else {
        triggerSantaFlyby(true);
      }
      audio.playSparkleSweep();
      showToast(`Ho ho ho! Santa dropped gifts from the sleigh for ${state.receiver}!`);
    });
  }

  // Catch falling parachute gifts or click sky anywhere to fire a colorful firecracker at that spot
  window.addEventListener('click', (e) => {
    if (state.introActive) return;
    if (e.target.closest('button, a, input, textarea, label, .keepsake-card, .finale-card, .save-wish-card, .studio-panel, .hud-bar, .cinema-controls, .card-preview-dialog, .intro-stage')) {
      return;
    }

    for (let i = 0; i < fallingGifts.length; i++) {
      const g = fallingGifts[i];
      const dx = e.clientX - g.x;
      const dy = e.clientY - g.y;
      if (dx * dx + dy * dy < 1800) {
        g.caught = true;
        if (firecrackers) firecrackers.burstAt(g.x, g.y, 0.42);
        audio.playBell(1046.5, 1.2, 0.2);
        const giftBlessing = drawRandomGiftBlessing();
        showToast(`🎁 Caught Santa's gift! "${giftBlessing}"`);
        return;
      }
    }

    if (state.currentChapter === 4) {
      spawnParachuteGift(
        santaRoamer.active ? santaRoamer.x : e.clientX,
        santaRoamer.active ? santaRoamer.y + 18 : Math.min(e.clientY, state.height * 0.35)
      );
    }
    launchFirework(e.clientX, e.clientY);
  });

  if (fireworksBtn) {
    fireworksBtn.addEventListener('click', () => {
      if (firecrackers) {
        firecrackers.finale();
      } else {
        for (let i = 0; i < 4; i++) {
          scheduleTimer(() => launchFirework(), i * 240);
        }
      }
      showToast(`Celebrating with ${state.receiver}!`);
    });
  }

  function syncCardStyleSelection(styleId) {
    state.activeCardStyle = styleId;
    cardStylePills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.cardStyle === styleId);
    });
    if (cardPreviewModal && cardPreviewModal.open) {
      renderPreviewCanvasModal();
    }
    if (state.currentChapter === 5) {
      renderInlineSaveCardPreview();
    }
  }

  themeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const theme = chip.dataset.theme || 'gold';
      state.activeTheme = theme;
      document.body.classList.remove('theme-antarctic', 'theme-snowy', 'theme-crimson', 'theme-aurora');
      if (theme === 'antarctic') document.body.classList.add('theme-antarctic');
      if (theme === 'snowy') document.body.classList.add('theme-snowy');
      if (theme === 'crimson') document.body.classList.add('theme-crimson');
      if (theme === 'aurora') document.body.classList.add('theme-aurora');
      themeChips.forEach((c) => c.classList.toggle('active', c === chip));

      const matchedStyle = theme === 'aurora' ? 'emerald' : theme;
      syncCardStyleSelection(matchedStyle);
      const themeLabels = {
        gold: 'Midnight Gold sky',
        antarctic: 'Antarctic Glacier & Aurora sky',
        snowy: 'Snowy Alpine winter sky',
        crimson: 'Crimson Velvet hearth',
        aurora: 'Northern Aurora forest',
      };
      showToast(`✦ Switched scene & card style to ${themeLabels[theme] || theme}`);
    });
  });

  cardStylePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const styleId = pill.dataset.cardStyle || 'gold';
      syncCardStyleSelection(styleId);
      showToast(`🖼 Download card style set to "${pill.textContent.trim()}"`);
    });
  });

  if (previewCardStyleBtn && cardPreviewModal) {
    previewCardStyleBtn.addEventListener('click', async () => {
      if (typeof cardPreviewModal.showModal === 'function') {
        cardPreviewModal.showModal();
      } else {
        cardPreviewModal.setAttribute('open', 'true');
      }
      await renderPreviewCanvasModal();
    });
  }

  if (closeCardPreviewBtn && cardPreviewModal) {
    closeCardPreviewBtn.addEventListener('click', () => {
      if (typeof cardPreviewModal.close === 'function') {
        cardPreviewModal.close();
      } else {
        cardPreviewModal.removeAttribute('open');
      }
    });
  }

  if (cardPreviewModal) {
    cardPreviewModal.addEventListener('click', (e) => {
      if (e.target === cardPreviewModal && typeof cardPreviewModal.close === 'function') {
        cardPreviewModal.close();
      }
    });
  }

  if (confirmDownloadCardBtn) {
    confirmDownloadCardBtn.addEventListener('click', async () => {
      await downloadKeepsakeCard();
      if (cardPreviewModal && typeof cardPreviewModal.close === 'function') {
        cardPreviewModal.close();
      }
    });
  }

  reactionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const rect = btn.getBoundingClientRect();
      const emoji = btn.dataset.emoji || '✨';
      for (let i = 0; i < 3; i++) {
        const span = document.createElement('span');
        span.className = 'floating-reaction';
        span.textContent = emoji;
        span.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 24}px`;
        span.style.top = `${rect.top}px`;
        span.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 70}px`);
        document.body.appendChild(span);
        window.setTimeout(() => span.remove(), 1850);
      }
      spawnBurst(rect.left + rect.width / 2, rect.top, 20, 0.75);
      audio.playBell(784 + Math.random() * 240, 0.9, 0.15);
    });
  });

  prevWishBtn.addEventListener('click', () => {
    state.wishIndex -= 1;
    renderCurrentWish();
  });

  nextWishBtn.addEventListener('click', () => {
    state.wishIndex += 1;
    renderCurrentWish();
  });

  leaveReplyToggleBtn.addEventListener('click', () => {
    leaveReplyForm.classList.toggle('hidden');
    if (!leaveReplyForm.classList.contains('hidden')) {
      replyMessageInput.focus();
      leaveReplyForm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  cancelReplyBtn.addEventListener('click', () => {
    leaveReplyForm.classList.add('hidden');
  });

  leaveReplyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = replyMessageInput.value.trim();
    if (!text) return;

    await saveReplyForSender(state.receiver, state.sender, text);
    replyMessageInput.value = '';
    leaveReplyForm.classList.add('hidden');
    spawnLantern();
    audio.playSparkleSweep();
    showToast(`Your Christmas wish was sent privately to ${state.sender}!`);
  });

  if (goToSaveWishBtn) {
    goToSaveWishBtn.addEventListener('click', () => {
      audio.playSparkleSweep();
      jumpToSaveWish();
    });
  }

  if (backToWishBtn) {
    backToWishBtn.addEventListener('click', () => {
      jumpToFinale();
    });
  }

  if (savePrevWishBtn) {
    savePrevWishBtn.addEventListener('click', () => {
      state.wishIndex -= 1;
      renderCurrentWish();
    });
  }

  if (saveNextWishBtn) {
    saveNextWishBtn.addEventListener('click', () => {
      state.wishIndex += 1;
      renderCurrentWish();
    });
  }

  if (downloadCardBtn) {
    downloadCardBtn.addEventListener('click', downloadKeepsakeCard);
  }

  shareLinkBtn.addEventListener('click', async () => {
    let shareUrl = window.location.href;
    if (!state.activeEnvelope) {
      const personalWishes = state.wishList
        .filter((w) => w.type === 'personal')
        .map((w) => w.text);
      const token = await encryptWishToken({
        sender: state.sender,
        receiver: state.receiver,
        wishes: personalWishes.length ? personalWishes : [state.message],
        passcode: '',
        hint: '',
        includeDefaults: true,
        locked: true,
      });
      const url = new URL(window.location.href.split('#')[0]);
      url.hash = `w=${token}`;
      shareUrl = url.toString();
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Locked wish link copied! Only matching names can open it.');
    } catch {
      showToast('Copy the URL from your address bar to share this wish.');
    }
  });

  replayBtn.addEventListener('click', () => {
    audio.playSparkleSweep();
    startAnimaticSequence();
  });

  resetNamesBtn.addEventListener('click', () => {
    clearAllTimers();
    disableSantaRoamer();
    leaveReplyForm.classList.add('hidden');
    cinemaStage.classList.remove('stage-active');
    cinemaStage.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cinema-mode', 'finale-mode', 'cinema-zoom');
    keepsakeEnvelope.classList.remove('unsealing');

    gateStage.classList.add('stage-active');
    gateStage.setAttribute('aria-hidden', 'false');
    senderInput.value = getLockedSenderName();
    senderInput.readOnly = true;
    receiverInput.focus();
  });

  // =========================================================================
  // 7. SENDER-ONLY PORTAL (MULTI-WISH FRIENDS, DEFAULTS, INBOX & VISITOR LOG)
  // =========================================================================
  const STORAGE_SENDER_KEY = 'christmas_wish_default_sender';
  const STORAGE_LINKS_KEY = 'christmas_wish_saved_links';

  function addFriendWishInput(initialText = '') {
    const row = document.createElement('div');
    row.className = 'wish-input-row';

    const textarea = document.createElement('textarea');
    textarea.rows = 3;
    textarea.maxLength = 600;
    textarea.placeholder = 'Write a personal Christmas wish for this friend...';
    textarea.value = initialText;

    row.appendChild(textarea);

    if (friendWishesContainer.children.length > 0) {
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-wish-btn';
      removeBtn.textContent = '✕';
      removeBtn.title = 'Remove this wish';
      removeBtn.addEventListener('click', () => row.remove());
      row.appendChild(removeBtn);
    }

    friendWishesContainer.appendChild(row);
  }

  function getFriendWishInputs() {
    return Array.from(friendWishesContainer.querySelectorAll('textarea'))
      .map((ta) => ta.value.trim())
      .filter(Boolean);
  }

  function saveFriendLocally(friendObj) {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE_FRIENDS_KEY) || '[]');
    } catch {
      list = [];
    }
    const filtered = list.filter(
      (item) =>
        !(
          normalizeKeyPart(item.sender) === normalizeKeyPart(friendObj.sender) &&
          normalizeKeyPart(item.receiver) === normalizeKeyPart(friendObj.receiver)
        )
    );
    filtered.unshift(friendObj);
    localStorage.setItem(STORAGE_FRIENDS_KEY, JSON.stringify(filtered));
  }

  function getSavedLinks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_LINKS_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function saveLinkRecord(record) {
    const list = getSavedLinks().filter((item) => item.url !== record.url);
    list.unshift(record);
    localStorage.setItem(STORAGE_LINKS_KEY, JSON.stringify(list.slice(0, 30)));
    renderSavedLinks();
  }

  async function removeFriendEntry(sender, receiver) {
    const nSender = normalizeKeyPart(sender);
    const nReceiver = normalizeKeyPart(receiver);

    // Remove from local friends list
    try {
      const friends = JSON.parse(localStorage.getItem(STORAGE_FRIENDS_KEY) || '[]');
      const filtered = friends.filter(
        (f) => !(normalizeKeyPart(f.sender) === nSender && normalizeKeyPart(f.receiver) === nReceiver)
      );
      localStorage.setItem(STORAGE_FRIENDS_KEY, JSON.stringify(filtered));
    } catch {
      // ignore
    }

    // Remove from local saved links list
    const remainingLinks = getSavedLinks().filter(
      (item) => !(normalizeKeyPart(item.sender) === nSender && normalizeKeyPart(item.receiver) === nReceiver)
    );
    localStorage.setItem(STORAGE_LINKS_KEY, JSON.stringify(remainingLinks));

    // Mark removed locally
    const fid = await computeFriendId(sender, receiver);
    markLocalFriendRemoved(fid);

    // Remove from serverFriends cache and Neon DB
    state.serverFriends = (state.serverFriends || []).filter(
      (f) => !(normalizeKeyPart(f.sender) === nSender && normalizeKeyPart(f.receiver) === nReceiver)
    );
    if (state.serverMode && state.studioPinSession) {
      try {
        const res = await fetch('/api/admin/friends/remove', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-studio-pin': state.studioPinSession,
          },
          body: JSON.stringify({ sender, receiver }),
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.friends)) {
            state.serverFriends = data.friends;
          }
        }
      } catch {
        // ignore
      }
    }

    renderSavedLinks();
    configureGateFromRoute();
  }

  async function buildFriendUrlFromRecord(item) {
    if (item.url) return item.url;
    const token = await encryptWishToken({
      sender: item.sender,
      receiver: item.receiver,
      wishes: Array.isArray(item.wishes) && item.wishes.length ? item.wishes : [item.previewWish || DEFAULT_MESSAGE],
      passcode: item.passcode || '',
      hint: item.hint || '',
      includeDefaults: item.includeDefaults !== false,
      locked: true,
    });
    const baseUrl = window.location.href.split('#')[0].split('?')[0];
    return `${baseUrl}#w=${token}`;
  }

  function renderSavedLinks() {
    const localItems = getSavedLinks();
    const serverItems = Array.isArray(state.serverFriends) ? state.serverFriends : [];
    const mergedMap = new Map();

    serverItems.forEach((f) => {
      if (!f || !f.sender || !f.receiver) return;
      const key = `${normalizeKeyPart(f.sender)}|${normalizeKeyPart(f.receiver)}`;
      mergedMap.set(key, {
        sender: f.sender,
        receiver: f.receiver,
        locked: true,
        hasPin: Boolean(f.passcode && String(f.passcode).trim()),
        passcode: f.passcode || '',
        hint: f.hint || '',
        includeDefaults: f.includeDefaults !== false,
        wishCount: Array.isArray(f.wishes) ? f.wishes.length : 1,
        wishes: f.wishes,
        previewWish: Array.isArray(f.wishes) && f.wishes.length ? f.wishes[0] : DEFAULT_MESSAGE,
      });
    });

    localItems.forEach((item) => {
      if (!item || !item.sender || !item.receiver) return;
      const key = `${normalizeKeyPart(item.sender)}|${normalizeKeyPart(item.receiver)}`;
      const existing = mergedMap.get(key) || {};
      mergedMap.set(key, { ...existing, ...item });
    });

    const items = Array.from(mergedMap.values());
    if (!items.length) {
      savedLinksSection.classList.add('hidden');
      savedLinksList.innerHTML = '';
      return;
    }
    savedLinksSection.classList.remove('hidden');
    savedLinksList.innerHTML = '';

    items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'saved-link-item';

      const meta = document.createElement('div');
      meta.className = 'saved-link-meta';
      const title = document.createElement('strong');
      title.textContent = `For ${item.receiver} (from ${item.sender})`;
      const sub = document.createElement('span');
      const countLabel = `${item.wishCount || 1} personal wish${(item.wishCount || 1) > 1 ? 'es' : ''}`;
      sub.textContent = `${item.locked ? '🔒 Locked' : '✨ Open'} · ${countLabel}${item.hasPin ? ' · PIN' : ''}`;
      meta.append(title, sub);

      const actions = document.createElement('div');
      actions.className = 'saved-link-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'mini-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', async () => {
        const linkUrl = await buildFriendUrlFromRecord(item);
        try {
          await navigator.clipboard.writeText(linkUrl);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => {
            copyBtn.textContent = 'Copy';
          }, 1600);
        } catch {
          generatedLinkInput.value = linkUrl;
          generatedBox.classList.remove('hidden');
        }
      });

      const testBtn = document.createElement('button');
      testBtn.type = 'button';
      testBtn.className = 'mini-btn';
      testBtn.textContent = 'Test';
      testBtn.addEventListener('click', async () => {
        const linkUrl = await buildFriendUrlFromRecord(item);
        closeStudio();
        window.location.hash = new URL(linkUrl).hash;
      });

      const cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.className = 'mini-btn';
      cardBtn.textContent = 'Save Card';
      cardBtn.addEventListener('click', async () => {
        await ensureCardFontsLoaded();
        generateKeepsakePng({
          sender: item.sender,
          receiver: item.receiver,
          message: item.previewWish || DEFAULT_MESSAGE,
          isSpecial: true,
        });
      });

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'mini-btn';
      removeBtn.textContent = 'Remove';
      removeBtn.addEventListener('click', () => {
        removeFriendEntry(item.sender, item.receiver);
      });

      actions.append(copyBtn, testBtn, cardBtn, removeBtn);
      li.append(meta, actions);
      savedLinksList.appendChild(li);
    });
  }

  function renderDefaultWishesTab() {
    const defaults = getDefaultWishes();
    defaultWishesList.innerHTML = '';

    defaults.forEach((wishText, idx) => {
      const li = document.createElement('li');
      li.className = 'saved-link-item';

      const meta = document.createElement('div');
      meta.className = 'saved-link-meta';
      const title = document.createElement('strong');
      title.textContent = `Default Wish #${idx + 1}`;
      const body = document.createElement('span');
      body.className = 'wish-preview-text';
      body.textContent = wishText;
      meta.append(title, body);

      const actions = document.createElement('div');
      actions.className = 'saved-link-actions';

      if (defaults.length > 1) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'mini-btn';
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', async () => {
          const updated = getDefaultWishes().filter((_, i) => i !== idx);
          await saveDefaultWishes(updated);
          renderDefaultWishesTab();
        });
        actions.appendChild(delBtn);
      }

      li.append(meta, actions);
      defaultWishesList.appendChild(li);
    });
  }

  function formatDateTime(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleString([], {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  }

  async function renderAnalyticsTab() {
    const { visits, replies, storageMode } = await fetchAnalyticsData();

    if (storageMode === 'neon') {
      syncStatusText.textContent = '🐘 Neon PostgreSQL Connected (Live Cross-Device Sync)';
    } else if (storageMode === 'server-no-db') {
      syncStatusText.textContent = '⚠ Render Server Running — Add DATABASE_URL in Render to connect Neon DB';
    } else if (storageMode === 'firebase') {
      syncStatusText.textContent = '☁ Cloud Sync Active (Firebase)';
    } else {
      syncStatusText.textContent = '💾 Local Browser Mode (Host on Render + Neon for live cross-device tracking)';
    }

    const totalOpens = visits.reduce((sum, v) => sum + (v.visits || 0), 0);
    const totalCardSaves = visits.reduce((sum, v) => sum + (v.cardSaves || 0), 0);
    statTotalVisits.textContent = String(totalOpens);
    statUniqueReceivers.textContent = String(visits.length);
    if (statCardsSaved) statCardsSaved.textContent = String(totalCardSaves);
    statRepliesCount.textContent = String(replies.length);

    if (replies.length > 0) {
      unreadBadge.textContent = String(replies.length);
      unreadBadge.classList.remove('hidden');
    } else {
      unreadBadge.classList.add('hidden');
    }

    visitorsList.innerHTML = '';
    if (!visits.length) {
      const empty = document.createElement('li');
      empty.className = 'saved-link-item';
      empty.innerHTML = '<span style="color: var(--muted-ivory)">No opens recorded yet.</span>';
      visitorsList.appendChild(empty);
    } else {
      visits.forEach((v) => {
        const li = document.createElement('li');
        li.className = 'saved-link-item';

        const meta = document.createElement('div');
        meta.className = 'saved-link-meta';
        const title = document.createElement('strong');
        title.textContent = `${v.receiver} (entered sender: ${v.sender})`;
        const sub = document.createElement('span');
        sub.textContent = `${v.accessTier || 'Opened'} · Last seen ${formatDateTime(v.lastVisitedAt)}`;
        meta.append(title, sub);

        const pillsWrap = document.createElement('div');
        pillsWrap.className = 'visitor-pills';

        if (v.cardSaves && v.cardSaves > 0) {
          const savedPill = document.createElement('span');
          savedPill.className = 'saved-pill';
          savedPill.textContent = v.cardSaves > 1 ? `🖼 Saved Card (${v.cardSaves}×)` : '🖼 Saved Card';
          pillsWrap.appendChild(savedPill);
        }

        const countPill = document.createElement('span');
        countPill.className = 'mini-btn';
        countPill.textContent = `${v.visits} visit${v.visits === 1 ? '' : 's'}`;
        pillsWrap.appendChild(countPill);

        li.append(meta, pillsWrap);
        visitorsList.appendChild(li);
      });
    }

    repliesList.innerHTML = '';
    if (!replies.length) {
      const empty = document.createElement('li');
      empty.className = 'saved-link-item';
      empty.innerHTML = '<span style="color: var(--muted-ivory)">No wishes left for you yet.</span>';
      repliesList.appendChild(empty);
    } else {
      replies.forEach((r) => {
        const li = document.createElement('li');
        li.className = 'saved-link-item reply-card-item';

        const head = document.createElement('div');
        head.className = 'reply-card-head';
        const fromTo = document.createElement('strong');
        fromTo.textContent = `From ${r.fromReceiver} → To ${r.toSender}`;
        const timeEl = document.createElement('span');
        timeEl.textContent = formatDateTime(r.createdAt);
        head.append(fromTo, timeEl);

        const body = document.createElement('p');
        body.className = 'reply-card-body';
        body.textContent = r.wishText;

        li.append(head, body);
        repliesList.appendChild(li);
      });
    }
  }

  function switchStudioTab(tabName) {
    studioTabs.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    Object.entries(tabPanels).forEach(([key, panel]) => {
      panel.classList.toggle('hidden', key !== tabName);
    });
    if (tabName === 'defaults') renderDefaultWishesTab();
    if (tabName === 'analytics') renderAnalyticsTab();
  }

  studioTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchStudioTab(btn.dataset.tab));
  });

  function openStudio() {
    studioModal.classList.remove('hidden');
    studioError.textContent = '';
    studioPinError.textContent = '';

    const needsPin = state.serverMode ? !state.studioUnlocked : Boolean(HOST_CONFIG.studioPin) && !state.studioUnlocked;

    if (needsPin) {
      studioPinGate.classList.remove('hidden');
      studioBody.classList.add('hidden');
      studioPinInput.focus();
    } else {
      studioPinGate.classList.add('hidden');
      studioBody.classList.remove('hidden');
      const serverSender = state.serverConfig && state.serverConfig.defaultSender;
      const savedSender = localStorage.getItem(STORAGE_SENDER_KEY) || serverSender || HOST_CONFIG.defaultSender || '';
      if (!studioSender.value && savedSender) {
        studioSender.value = savedSender;
      }
      if (friendWishesContainer.children.length === 0) {
        addFriendWishInput(DEFAULT_MESSAGE);
      }
      renderSavedLinks();
      renderAnalyticsTab();
    }
  }

  function closeStudio() {
    studioModal.classList.add('hidden');
  }

  openStudioBtn.addEventListener('click', openStudio);
  inlineStudioBtn.addEventListener('click', openStudio);
  closeStudioBtn.addEventListener('click', closeStudio);
  studioBackdrop.addEventListener('click', closeStudio);

  unlockStudioBtn.addEventListener('click', async () => {
    const enteredPin = studioPinInput.value.trim();
    if (!enteredPin) {
      studioPinError.textContent = 'Please enter your Sender PIN.';
      return;
    }

    if (state.serverMode) {
      try {
        const res = await fetch('/api/admin/verify', {
          method: 'POST',
          headers: { 'x-studio-pin': enteredPin },
        });
        if (!res.ok) {
          studioPinError.textContent = 'Incorrect Sender PIN.';
          return;
        }
        state.studioPinSession = enteredPin;
        state.studioUnlocked = true;
        studioPinInput.value = '';
        openStudio();
      } catch {
        studioPinError.textContent = 'Could not reach server to verify PIN.';
      }
      return;
    }

    if (enteredPin === String(HOST_CONFIG.studioPin || '2512').trim()) {
      state.studioUnlocked = true;
      studioPinInput.value = '';
      openStudio();
    } else {
      studioPinError.textContent = 'Incorrect Sender PIN.';
    }
  });

  addFriendWishBtn.addEventListener('click', () => addFriendWishInput(''));

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.preset;
      const firstTextarea = friendWishesContainer.querySelector('textarea');
      if (WISH_PRESETS[key] && firstTextarea) {
        firstTextarea.value = WISH_PRESETS[key];
      }
    });
  });

  studioForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    studioError.textContent = '';

    const sender = formatName(studioSender.value);
    const receiver = formatName(studioReceiver.value);
    const wishes = getFriendWishInputs();
    const passcode = studioPasscode.value.trim();
    const hint = studioHint.value.trim();
    const includeDefaults = studioIncludeDefaults.checked;
    const locked = studioLockToggle.checked;

    if (!sender || !receiver || !wishes.length) {
      studioError.textContent = 'Please fill in your name, your friend’s name, and at least one wish.';
      return;
    }

    localStorage.setItem(STORAGE_SENDER_KEY, sender);

    const friendObj = {
      sender,
      receiver,
      passcode,
      hint,
      includeDefaults,
      wishes,
    };

    saveFriendLocally(friendObj);
    markLocalFriendRestored(await computeFriendId(sender, receiver));

    if (state.serverMode && state.studioPinSession) {
      try {
        const res = await fetch('/api/admin/friends', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-studio-pin': state.studioPinSession,
          },
          body: JSON.stringify({ friend: friendObj }),
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.friends)) {
            state.serverFriends = data.friends;
          }
        }
      } catch {
        // Local & encrypted URL still work
      }
    }

    const token = await encryptWishToken({
      sender,
      receiver,
      wishes,
      passcode,
      hint,
      includeDefaults,
      locked,
    });

    const baseUrl = window.location.href.split('#')[0].split('?')[0];
    const finalUrl = `${baseUrl}#w=${token}`;

    generatedBox.classList.remove('hidden');
    generatedLinkInput.value = finalUrl;
    generatedNote.textContent = locked
      ? `Locked for "${receiver}" (${wishes.length} personal wish${wishes.length > 1 ? 'es' : ''}${includeDefaults ? ' + defaults' : ''}). Others cannot open it!`
      : `Unsealed link ready for "${receiver}".`;

    try {
      await navigator.clipboard.writeText(finalUrl);
      generatedNote.textContent += ' Copied to clipboard!';
    } catch {
      // Clipboard may require manual copy on file://
    }

    saveLinkRecord({
      sender,
      receiver,
      locked,
      hasPin: Boolean(passcode),
      wishCount: wishes.length,
      previewWish: wishes[0],
      url: finalUrl,
    });
  });

  exportConfigBtn.addEventListener('click', () => {
    const sender = formatName(studioSender.value) || HOST_CONFIG.defaultSender || '';
    if (sender) localStorage.setItem(STORAGE_SENDER_KEY, sender);

    const exportObj = {
      defaultSender: sender,
      studioPin: HOST_CONFIG.studioPin || '2512',
      allowUnlistedDefaults: HOST_CONFIG.allowUnlistedDefaults !== false,
      firebaseDbUrl: HOST_CONFIG.firebaseDbUrl || '',
      defaultWishes: getDefaultWishes(),
      friends: getConfiguredFriends(),
    };

    const fileContent = `/**\n * Host Configuration Exported from Sender Portal\n */\nwindow.CHRISTMAS_WISH_CONFIG = ${JSON.stringify(exportObj, null, 2)};\n`;
    const blob = new Blob([fileContent], { type: 'application/javascript' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'config.js';
    link.click();
    URL.revokeObjectURL(link.href);
  });

  addDefaultWishBtn.addEventListener('click', async () => {
    const text = newDefaultWishInput.value.trim();
    if (!text) return;
    const list = getDefaultWishes();
    list.push(text);
    await saveDefaultWishes(list);
    newDefaultWishInput.value = '';
    renderDefaultWishesTab();
  });

  refreshAnalyticsBtn.addEventListener('click', renderAnalyticsTab);

  clearVisitsBtn.addEventListener('click', async () => {
    localStorage.removeItem(STORAGE_VISITS_KEY);
    if (state.serverMode && state.studioPinSession) {
      try {
        await fetch('/api/admin/visits', {
          method: 'DELETE',
          headers: { 'x-studio-pin': state.studioPinSession },
        });
      } catch {
        // ignore
      }
    }
    renderAnalyticsTab();
  });

  clearRepliesBtn.addEventListener('click', async () => {
    localStorage.removeItem(STORAGE_REPLIES_KEY);
    if (state.serverMode && state.studioPinSession) {
      try {
        await fetch('/api/admin/replies', {
          method: 'DELETE',
          headers: { 'x-studio-pin': state.studioPinSession },
        });
      } catch {
        // ignore
      }
    }
    renderAnalyticsTab();
  });

  copyGeneratedBtn.addEventListener('click', async () => {
    if (!generatedLinkInput.value) return;
    generatedLinkInput.select();
    try {
      await navigator.clipboard.writeText(generatedLinkInput.value);
      copyGeneratedBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyGeneratedBtn.textContent = 'Copy';
      }, 1600);
    } catch {
      document.execCommand('copy');
    }
  });

  previewGeneratedBtn.addEventListener('click', () => {
    if (!generatedLinkInput.value) return;
    closeStudio();
    window.location.hash = new URL(generatedLinkInput.value).hash;
  });

  clearSavedLinksBtn.addEventListener('click', async () => {
    localStorage.removeItem(STORAGE_LINKS_KEY);
    localStorage.removeItem(STORAGE_FRIENDS_KEY);
    markLocalFriendsCleared();
    state.serverFriends = [];
    if (state.serverConfig) {
      state.serverConfig.hasPasscodeFriends = false;
    }
    if (state.serverMode && state.studioPinSession) {
      try {
        await fetch('/api/admin/friends', {
          method: 'DELETE',
          headers: { 'x-studio-pin': state.studioPinSession },
        });
      } catch {
        // ignore
      }
    }
    generatedBox.classList.add('hidden');
    renderSavedLinks();
    configureGateFromRoute();
  });

  // =========================================================================
  // 8. OPENING INTRO VIDEO STAGE & TRANSITION INTO GATE STAGE
  // =========================================================================
  let introBufferTimer = null;
  let introWebGLState = null;

  function syncAmbientVideo(forceSeek = false) {
    if (!introVideoAmbient || !introVideo) return;
    if (introWebGLState && introWebGLState.active) {
      if (!introVideoAmbient.paused) introVideoAmbient.pause();
      return;
    }
    const style = window.getComputedStyle(introVideoAmbient);
    if (style.display === 'none') {
      if (!introVideoAmbient.paused) introVideoAmbient.pause();
      return;
    }
    if (forceSeek || Math.abs((introVideoAmbient.currentTime || 0) - (introVideo.currentTime || 0)) > 0.25) {
      try {
        introVideoAmbient.currentTime = introVideo.currentTime || 0;
      } catch {
        // ignore
      }
    }
    if (introVideo.paused && !introVideoAmbient.paused) {
      introVideoAmbient.pause();
    } else if (!introVideo.paused && introVideoAmbient.paused && state.introActive) {
      introVideoAmbient.muted = true;
      introVideoAmbient.play().catch(() => {});
    }
  }

  function disableIntroWebGL() {
    if (introWebGLState) {
      introWebGLState.disabled = true;
      introWebGLState.active = false;
      if (introWebGLState.rafId) {
        cancelAnimationFrame(introWebGLState.rafId);
        introWebGLState.rafId = 0;
      }
    }
    if (introRenderCanvas) introRenderCanvas.classList.remove('active');
    if (introStage) introStage.classList.remove('webgl-active');
    syncAmbientVideo(true);
  }

  function initIntroWebGL() {
    if (!introRenderCanvas || !introVideo) return null;
    if (introWebGLState && introWebGLState.disabled) return null;
    if (introWebGLState) return introWebGLState;

    const gl = introRenderCanvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return null;

    const vsSrc = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

    const fsSrc = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexSize;
uniform vec2 uViewSize;
in vec2 vUv;
out vec4 fragColor;

float catmullRomWeight(float x) {
  float ax = abs(x);
  if (ax < 1.0) {
    return 0.5 * (2.0 - 5.0 * ax * ax + 3.0 * ax * ax * ax);
  }
  if (ax < 2.0) {
    return 0.5 * (-ax * ax * ax + 5.0 * ax * ax - 8.0 * ax + 4.0);
  }
  return 0.0;
}

vec3 sampleBicubic(vec2 uv) {
  vec2 texCoord = uv * uTexSize - 0.5;
  vec2 base = floor(texCoord);
  vec2 f = texCoord - base;
  vec2 invSize = 1.0 / max(uTexSize, vec2(1.0));
  vec3 acc = vec3(0.0);
  float wSum = 0.0;
  for (int j = -1; j <= 2; j++) {
    float wy = catmullRomWeight(float(j) - f.y);
    for (int i = -1; i <= 2; i++) {
      float wx = catmullRomWeight(float(i) - f.x);
      float w = wx * wy;
      vec2 suv = clamp((base + vec2(float(i), float(j)) + 0.5) * invSize, vec2(0.0005), vec2(0.9995));
      acc += texture(uTex, suv).rgb * w;
      wSum += w;
    }
  }
  return clamp(acc / max(wSum, 0.0001), 0.0, 1.0);
}

vec3 sharpenCAS(vec2 uv, vec3 center) {
  vec2 inv = 1.0 / max(uTexSize, vec2(1.0));
  vec3 up    = texture(uTex, clamp(uv + vec2(0.0, -inv.y), 0.0, 1.0)).rgb;
  vec3 down  = texture(uTex, clamp(uv + vec2(0.0,  inv.y), 0.0, 1.0)).rgb;
  vec3 left  = texture(uTex, clamp(uv + vec2(-inv.x, 0.0), 0.0, 1.0)).rgb;
  vec3 right = texture(uTex, clamp(uv + vec2( inv.x, 0.0), 0.0, 1.0)).rgb;

  vec3 mn = min(min(up, down), min(left, right));
  mn = min(mn, center);
  vec3 mx = max(max(up, down), max(left, right));
  mx = max(mx, center);

  vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, vec3(0.001)), 0.0, 1.0);
  amp = sqrt(amp);
  float peak = -1.0 / 5.85;
  vec3 weight = amp * peak;
  return clamp((center + (up + down + left + right) * weight) / (1.0 + 4.0 * weight), 0.0, 1.0);
}

vec3 polishTone(vec3 col) {
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 sat = mix(vec3(luma), col, 1.09);
  vec3 contrasted = (sat - 0.5) * 1.065 + 0.506;
  return clamp(contrasted, 0.0, 1.0);
}

vec3 sampleBlurredAmbient(vec2 uv) {
  vec2 d = 14.0 / max(uTexSize, vec2(1.0));
  vec3 sum = vec3(0.0);
  sum += texture(uTex, clamp(uv, 0.0, 1.0)).rgb * 0.24;
  sum += texture(uTex, clamp(uv + vec2( d.x,  0.0), 0.0, 1.0)).rgb * 0.12;
  sum += texture(uTex, clamp(uv + vec2(-d.x,  0.0), 0.0, 1.0)).rgb * 0.12;
  sum += texture(uTex, clamp(uv + vec2( 0.0,  d.y), 0.0, 1.0)).rgb * 0.12;
  sum += texture(uTex, clamp(uv + vec2( 0.0, -d.y), 0.0, 1.0)).rgb * 0.12;
  sum += texture(uTex, clamp(uv + vec2( d.x,  d.y), 0.0, 1.0)).rgb * 0.07;
  sum += texture(uTex, clamp(uv + vec2(-d.x,  d.y), 0.0, 1.0)).rgb * 0.07;
  sum += texture(uTex, clamp(uv + vec2( d.x, -d.y), 0.0, 1.0)).rgb * 0.07;
  sum += texture(uTex, clamp(uv + vec2(-d.x, -d.y), 0.0, 1.0)).rgb * 0.07;
  float lum = dot(sum, vec3(0.2126, 0.7152, 0.0722));
  return mix(vec3(lum), sum, 1.24) * 0.55;
}

void main() {
  float vAspect = max(uTexSize.x / max(uTexSize.y, 1.0), 0.01);
  float sAspect = max(uViewSize.x / max(uViewSize.y, 1.0), 0.01);

  if (sAspect >= 1.45 && sAspect <= 2.35) {
    vec2 uv = vUv;
    if (sAspect > vAspect) {
      float sy = vAspect / sAspect;
      uv.y = (1.0 - sy) * 0.25 + vUv.y * sy;
    } else {
      float sx = sAspect / vAspect;
      uv.x = (1.0 - sx) * 0.5 + vUv.x * sx;
    }
    vec3 sharp = sharpenCAS(uv, sampleBicubic(uv));
    fragColor = vec4(polishTone(sharp), 1.0);
    return;
  }

  // Portrait mobile or ultra-wide: crisp uncropped center over warm blurred extension
  vec2 fgUv = vUv;
  if (sAspect < vAspect) {
    float hRatio = sAspect / vAspect;
    float yMin = (1.0 - hRatio) * 0.5;
    fgUv.y = (vUv.y - yMin) / hRatio;
  } else {
    float wRatio = vAspect / sAspect;
    float xMin = (1.0 - wRatio) * 0.5;
    fgUv.x = (vUv.x - xMin) / wRatio;
  }

  vec2 bgUv = vUv;
  if (sAspect > vAspect) {
    float sy = vAspect / sAspect;
    bgUv.y = (1.0 - sy) * 0.5 + vUv.y * sy;
  } else {
    float sx = sAspect / vAspect;
    bgUv.x = (1.0 - sx) * 0.5 + vUv.x * sx;
  }
  vec3 bg = sampleBlurredAmbient(bgUv);

  float edgeX = smoothstep(0.0, 0.015, fgUv.x) * smoothstep(1.0, 0.985, fgUv.x);
  float edgeY = smoothstep(0.0, 0.015, fgUv.y) * smoothstep(1.0, 0.985, fgUv.y);
  float mask = edgeX * edgeY;

  if (mask <= 0.001) {
    fragColor = vec4(bg, 1.0);
    return;
  }
  vec2 safeFg = clamp(fgUv, vec2(0.0), vec2(1.0));
  vec3 fg = polishTone(sharpenCAS(safeFg, sampleBicubic(safeFg)));
  fragColor = vec4(mix(bg, fg, mask), 1.0);
}`;

    function compile(type, source) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    introWebGLState = {
      gl,
      prog,
      tex,
      uTexSize: gl.getUniformLocation(prog, 'uTexSize'),
      uViewSize: gl.getUniformLocation(prog, 'uViewSize'),
      active: false,
      disabled: false,
      rafId: 0,
      lastVideoTime: -1,
    };
    return introWebGLState;
  }

  function renderIntroWebGLFrame() {
    if (!state.introActive || !introVideo) return;
    const glState = initIntroWebGL();
    if (!glState || glState.disabled) return;

    const { gl, prog, tex, uTexSize, uViewSize } = glState;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(1, Math.round((introRenderCanvas.clientWidth || window.innerWidth) * dpr));
    const targetH = Math.max(1, Math.round((introRenderCanvas.clientHeight || window.innerHeight) * dpr));
    const resized = introRenderCanvas.width !== targetW || introRenderCanvas.height !== targetH;
    if (resized) {
      introRenderCanvas.width = targetW;
      introRenderCanvas.height = targetH;
      gl.viewport(0, 0, targetW, targetH);
    }

    if (introVideo.readyState >= 2 && introVideo.videoWidth > 0) {
      if (resized || introVideo.currentTime !== glState.lastVideoTime || !glState.active) {
        try {
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, introVideo);
          glState.lastVideoTime = introVideo.currentTime;

          gl.useProgram(prog);
          gl.uniform2f(uTexSize, introVideo.videoWidth, introVideo.videoHeight);
          gl.uniform2f(uViewSize, targetW, targetH);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

          if (!glState.active) {
            glState.active = true;
            introRenderCanvas.classList.add('active');
            if (introStage) introStage.classList.add('webgl-active');
            if (introVideoAmbient && !introVideoAmbient.paused) introVideoAmbient.pause();
          }
        } catch {
          disableIntroWebGL();
          return;
        }
      }
    }

    glState.rafId = requestAnimationFrame(renderIntroWebGLFrame);
  }

  function startIntroWebGL() {
    // Skip heavy 20-tap WebGL2 shader upscaler on mobile/touch GPUs; use native hardware video decode
    if (isMobilePerf()) return;
    const glState = initIntroWebGL();
    if (!glState || glState.disabled) return;
    if (glState.rafId) cancelAnimationFrame(glState.rafId);
    glState.lastVideoTime = -1;
    glState.rafId = requestAnimationFrame(renderIntroWebGLFrame);
  }

  function stopIntroWebGL() {
    if (!introWebGLState) return;
    if (introWebGLState.rafId) {
      cancelAnimationFrame(introWebGLState.rafId);
      introWebGLState.rafId = 0;
    }
    introWebGLState.active = false;
    if (introRenderCanvas) introRenderCanvas.classList.remove('active');
    if (introStage) introStage.classList.remove('webgl-active');
  }

  function showIntroBufferDeferred() {
    window.clearTimeout(introBufferTimer);
    introBufferTimer = window.setTimeout(() => {
      if (state.introActive && introBufferHint && introVideo && !introVideo.paused) {
        introBufferHint.classList.remove('hidden');
      } else if (state.introActive && introBufferHint && introPlayOverlay && introPlayOverlay.classList.contains('hidden')) {
        introBufferHint.classList.remove('hidden');
      }
    }, 350);
  }

  function hideIntroBuffer() {
    window.clearTimeout(introBufferTimer);
    if (introBufferHint) introBufferHint.classList.add('hidden');
  }

  function setIntroSoundUi(hasSound, waitingForTap) {
    audioToggleBtn.classList.toggle('muted', state.muted);
    if (state.muted) {
      audioLabel.textContent = 'Sound Off';
    } else if (waitingForTap) {
      audioLabel.textContent = 'Tap for Sound ♪';
    } else {
      audioLabel.textContent = hasSound ? 'Sound On' : 'Tap for Sound ♪';
    }
  }

  function pauseBgMusicForIntro() {
    audio.clearUnlockListeners();
    if (audio.loopTimer) {
      window.clearTimeout(audio.loopTimer);
      audio.loopTimer = null;
    }
    audio.isPlaying = false;
    if (bgMusicAudio && !bgMusicAudio.paused) {
      bgMusicAudio.pause();
      try {
        bgMusicAudio.currentTime = 0;
      } catch {
        // ignore
      }
    }
  }

  function primeBgAudioOnGesture() {
    if (!bgMusicAudio || bgMusicAudio._primed || state.muted || !state.introActive) return;
    try {
      bgMusicAudio.muted = true;
      const p = bgMusicAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          bgMusicAudio._primed = true;
          if (!state.introActive) {
            bgMusicAudio.muted = state.muted;
            return;
          }
          bgMusicAudio.pause();
          try {
            bgMusicAudio.currentTime = 0;
          } catch {
            // ignore
          }
          bgMusicAudio.muted = state.muted;
        }).catch(() => {
          bgMusicAudio.muted = state.muted;
        });
      }
    } catch {
      // ignore
    }
  }

  function completeIntroAndOpenGate({ instant = false } = {}) {
    if (state.introCompleted && !state.introActive) return;
    state.introActive = false;
    state.introCompleted = true;
    hideIntroBuffer();

    if (introPlayOverlay) introPlayOverlay.classList.add('hidden');
    if (introSoundPrompt) introSoundPrompt.classList.add('hidden');
    if (introProgressFill) introProgressFill.style.width = '100%';

    if (introVideo) {
      introVideo.pause();
    }
    if (introVideoAmbient) {
      introVideoAmbient.pause();
    }
    stopIntroWebGL();

    document.body.classList.remove('intro-mode');
    if (introStage) {
      introStage.classList.remove('stage-active');
      introStage.setAttribute('aria-hidden', 'true');
    }

    gateStage.classList.add('stage-active');
    gateStage.setAttribute('aria-hidden', 'false');

    if (!instant) {
      spawnBurst(state.width * 0.5, state.height * 0.36, 54, 0.72);
    }

    if (state.muted) {
      audioToggleBtn.classList.add('muted');
      audioLabel.textContent = 'Sound Off';
    } else {
      audioToggleBtn.classList.remove('muted');
      audioLabel.textContent = 'Sound On';
      audio.startMusic();
    }
  }

  async function startIntroSequence({ forceFromUserClick = false } = {}) {
    const params = new URLSearchParams(window.location.search);
    const shouldBypass =
      !introStage ||
      !introVideo ||
      (!forceFromUserClick && (params.get('studio') === '1' || params.get('skipIntro') === '1'));

    if (shouldBypass) {
      completeIntroAndOpenGate({ instant: true });
      return;
    }

    pauseBgMusicForIntro();
    state.introActive = true;
    state.introCompleted = false;

    document.body.classList.remove('cinema-mode', 'finale-mode', 'cinema-zoom');
    document.body.classList.add('intro-mode');
    gateStage.classList.remove('stage-active');
    gateStage.setAttribute('aria-hidden', 'true');
    introStage.classList.add('stage-active');
    introStage.setAttribute('aria-hidden', 'false');

    if (introPlayOverlay) introPlayOverlay.classList.add('hidden');
    if (introSoundPrompt) introSoundPrompt.classList.add('hidden');
    if (introProgressFill) introProgressFill.style.width = '0%';

    try {
      introVideo.currentTime = 0;
    } catch {
      // ignore if metadata not ready yet
    }
    if (introVideoAmbient) {
      try {
        introVideoAmbient.currentTime = 0;
      } catch {
        // ignore
      }
    }
    startIntroWebGL();

    if (introVideo.readyState < 2) {
      showIntroBufferDeferred();
    }

    if (state.muted) {
      introVideo.muted = true;
      setIntroSoundUi(false, false);
      try {
        await introVideo.play();
        hideIntroBuffer();
      } catch {
        hideIntroBuffer();
        if (introPlayOverlay) introPlayOverlay.classList.remove('hidden');
      }
      return;
    }

    // Attempt full-sound autoplay first
    introVideo.muted = false;
    introVideo.volume = 0.88;
    try {
      await introVideo.play();
      hideIntroBuffer();
      setIntroSoundUi(true, false);
      if (introSoundPrompt) introSoundPrompt.classList.add('hidden');
      return;
    } catch {
      // Browser blocked unmuted autoplay: fall back cleanly to muted autoplay + unmute prompt
    }

    introVideo.muted = true;
    try {
      await introVideo.play();
      hideIntroBuffer();
      setIntroSoundUi(false, true);
      if (introSoundPrompt) introSoundPrompt.classList.remove('hidden');
    } catch {
      // Even muted autoplay blocked (e.g. strict battery saver): show tap-to-play overlay
      hideIntroBuffer();
      setIntroSoundUi(false, true);
      if (introPlayOverlay) introPlayOverlay.classList.remove('hidden');
    }
  }

  if (introVideo) {
    introVideo.addEventListener('timeupdate', () => {
      syncAmbientVideo(false);
      if (!introProgressFill || !introVideo.duration) return;
      const pct = Math.min(100, Math.max(0, (introVideo.currentTime / introVideo.duration) * 100));
      introProgressFill.style.width = `${pct.toFixed(1)}%`;
    });

    introVideo.addEventListener('waiting', showIntroBufferDeferred);
    introVideo.addEventListener('playing', () => {
      hideIntroBuffer();
      if (introPlayOverlay) introPlayOverlay.classList.add('hidden');
      syncAmbientVideo(true);
    });
    introVideo.addEventListener('pause', () => syncAmbientVideo(false));
    introVideo.addEventListener('seeked', () => syncAmbientVideo(true));
    introVideo.addEventListener('canplay', hideIntroBuffer);

    introVideo.addEventListener('ended', () => {
      completeIntroAndOpenGate();
    });

    introVideo.addEventListener('error', () => {
      completeIntroAndOpenGate({ instant: true });
    });
  }

  function handleIntroUnmuteOrPlay() {
    if (!state.introActive || !introVideo) return;
    if (introPlayOverlay && !introPlayOverlay.classList.contains('hidden')) return;
    primeBgAudioOnGesture();
    if (introVideo.muted) {
      state.muted = false;
      introVideo.muted = false;
      introVideo.volume = 0.88;
      if (introSoundPrompt) introSoundPrompt.classList.add('hidden');
      setIntroSoundUi(true, false);
    }
    if (introVideo.paused) {
      introVideo.play().catch(() => {});
    }
  }

  if (introVideoShell) {
    introVideoShell.addEventListener('click', handleIntroUnmuteOrPlay);
  }

  if (introSoundPrompt) {
    introSoundPrompt.addEventListener('click', (e) => {
      e.stopPropagation();
      handleIntroUnmuteOrPlay();
    });
  }

  if (introPlayOverlay) {
    introPlayOverlay.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!introVideo) return;
      introPlayOverlay.classList.add('hidden');
      state.muted = false;
      introVideo.muted = false;
      introVideo.volume = 0.88;
      primeBgAudioOnGesture();
      introVideo
        .play()
        .then(() => {
          hideIntroBuffer();
          setIntroSoundUi(true, false);
        })
        .catch(() => {
          introVideo.muted = true;
          introVideo.play().catch(() => completeIntroAndOpenGate({ instant: true }));
        });
    });
  }

  if (skipIntroBtn) {
    skipIntroBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      completeIntroAndOpenGate();
    });
  }

  if (replayIntroBtn) {
    replayIntroBtn.addEventListener('click', () => {
      startIntroSequence({ forceFromUserClick: true });
    });
  }

  // =========================================================================
  // 9. INITIALIZE GATE MODE FROM HASH / QUERY / CONFIG
  // =========================================================================
  async function configureGateFromRoute() {
    const hash = window.location.hash || '';
    const params = new URLSearchParams(window.location.search);
    const rawToken = hash.startsWith('#w=')
      ? hash.slice(3)
      : params.get('w') || '';

    state.activeEnvelope = parseWishToken(rawToken);
    formError.textContent = '';
    const lockedSender = getLockedSenderName();
    senderInput.value = lockedSender;
    senderInput.readOnly = true;
    senderInput.setAttribute('aria-readonly', 'true');
    receiverInput.value = '';
    if (passcodeInput) passcodeInput.value = '';

    const forceStudio = params.get('studio') === '1';

    if (state.activeEnvelope) {
      let removed = isEnvelopeLocallyRemoved(state.activeEnvelope);
      if (!removed && state.serverMode && state.activeEnvelope.fid) {
        try {
          const res = await fetch(
            `/api/link-status?fid=${encodeURIComponent(state.activeEnvelope.fid)}&ts=${encodeURIComponent(state.activeEnvelope.ts || 0)}`
          );
          if (res.ok) {
            const data = await res.json();
            removed = Boolean(data.removed);
          }
        } catch {
          removed = false;
        }
      }
      if (removed) {
        state.activeEnvelope = null;
      }
    }

    if (state.activeEnvelope) {
      const env = state.activeEnvelope;
      if (env.m === 'open') {
        lockStatusBadge.classList.add('hidden');
        passcodeGroup.classList.add('hidden');
        gateTitle.textContent = 'A Christmas Wish For You';
        gateSubtitle.textContent = `Confirm your name below and break the wax seal to open your wish from ${lockedSender}.`;
        senderInput.value = lockedSender;
        receiverInput.value = env.r || '';
      } else {
        lockStatusBadge.classList.remove('hidden');
        lockStatusBadge.querySelector('span:last-child').textContent = `Private Wish · From ${lockedSender}`;
        gateTitle.textContent = 'Unlock Your Private Wish';
        gateSubtitle.textContent =
          `This wish is sealed exclusively for you by ${lockedSender}. Enter your name below to open it.`;
        senderInput.value = lockedSender;
        passcodeGroup.classList.toggle('hidden', env.p !== 1);
      }

      if (env.h) {
        gateHint.textContent = `💡 Hint from sender: ${env.h}`;
        gateHint.classList.remove('hidden');
      } else {
        gateHint.classList.add('hidden');
      }

      if (!forceStudio) {
        inlineStudioBtn.classList.add('hidden');
        openStudioBtn.classList.add('hidden');
      }
      if (forceStudio) openStudio();
      return;
    }

    const allowUnlisted =
      state.serverConfig && typeof state.serverConfig.allowUnlistedDefaults === 'boolean'
        ? state.serverConfig.allowUnlistedDefaults
        : HOST_CONFIG.allowUnlistedDefaults !== false && HOST_CONFIG.strictHostLock !== true;
    const strictBlocked = !allowUnlisted;
    const defaultSenderVal = (state.serverConfig && state.serverConfig.defaultSender) || HOST_CONFIG.defaultSender || '';

    // Never show passcode upfront on root URL — only reveal it dynamically if the matched friend has a passcode
    passcodeGroup.classList.add('hidden');

    if (strictBlocked) {
      lockStatusBadge.classList.remove('hidden');
      lockStatusBadge.querySelector('span:last-child').textContent = 'Host Locked · Invited Friends Only';
      gateTitle.textContent = 'Unlock Your Private Wish';
      gateSubtitle.textContent =
        `Enter your invited receiver name to break the wax seal and open your wish from ${lockedSender}.`;
      gateHint.classList.add('hidden');
      inlineStudioBtn.classList.toggle('hidden', Boolean(HOST_CONFIG.studioPin) && !forceStudio);
      if (HOST_CONFIG.studioPin && !forceStudio) {
        openStudioBtn.classList.add('hidden');
      }
    } else {
      lockStatusBadge.classList.add('hidden');
      gateHint.classList.add('hidden');
      gateTitle.textContent = 'Unseal Your Christmas Wish';
      gateSubtitle.textContent =
        `Enter your name below to break the wax seal and open your wish from ${lockedSender}.`;
      inlineStudioBtn.classList.remove('hidden');
      openStudioBtn.classList.remove('hidden');

      const toParam = params.get('to');
      senderInput.value = lockedSender;
      if (toParam) {
        receiverInput.value = formatName(toParam);
      }
    }

    if (forceStudio) {
      openStudio();
    }
  }

  // Initialize
  window.addEventListener('resize', () => {
    resizeCanvases();
    seedAtmosphere();
    if (state.introActive) syncAmbientVideo(false);
  });
  window.addEventListener('hashchange', () => {
    if (cinemaStage.classList.contains('stage-active')) {
      resetNamesBtn.click();
    }
    configureGateFromRoute();
  });

  function updateChristmasCountdown() {
    if (!christmasCountdown) return;
    const now = new Date();
    const year = now.getFullYear();
    let target = new Date(year, 11, 25, 0, 0, 0);
    if (now.getMonth() === 11 && now.getDate() === 25) {
      christmasCountdown.textContent = '✦ Merry Christmas Today!';
      return;
    }
    if (now > target) {
      target = new Date(year + 1, 11, 25, 0, 0, 0);
    }
    const diffMs = target - now;
    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor((diffMs % 86400000) / 3600000);
    const mins = Math.floor((diffMs % 3600000) / 60000);
    christmasCountdown.textContent = `${days}d ${hours}h ${mins}m to Dec 25`;
  }

  async function bootstrapApp() {
    updateChristmasCountdown();
    window.setInterval(updateChristmasCountdown, 60000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !mainLoopTimer && !mainLoopRafId) {
        mainLoopRafId = requestAnimationFrame(renderLoop);
      }
    });
    startIntroSequence();
    scheduleMainLoop();
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('/api/public-config');
        if (res.ok) {
          const cfg = await res.json();
          if (cfg && cfg.serverMode) {
            state.serverMode = true;
            state.dbConnected = Boolean(cfg.dbConnected);
            state.serverConfig = cfg;
          }
        }
      } catch {
        state.serverMode = false;
      }
    }
    if (!state.serverMode) {
      state.studioUnlocked = !HOST_CONFIG.studioPin;
    }
    await configureGateFromRoute();
  }

  resizeCanvases();
  seedAtmosphere();
  bootstrapApp();
})();
