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
  const confirmDownloadCardBtn = document.getElementById('confirmDownloadCardBtn');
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

  const openSantaPhotoBtn = document.getElementById('openSantaPhotoBtn');
  const santaPhotoSection = document.getElementById('santaPhotoSection');
  const santaSetupNotice = document.getElementById('santaSetupNotice');
  const santaDropzone = document.getElementById('santaDropzone');
  const santaDropzoneEmpty = document.getElementById('santaDropzoneEmpty');
  const santaPhotoInput = document.getElementById('santaPhotoInput');
  const santaUploadPreview = document.getElementById('santaUploadPreview');
  const santaChangePhotoBtn = document.getElementById('santaChangePhotoBtn');
  const santaQuotaBadge = document.getElementById('santaQuotaBadge');
  const santaScenePills = Array.from(document.querySelectorAll('.santa-scene-pill'));
  const generateSantaPhotoBtn = document.getElementById('generateSantaPhotoBtn');
  const santaPhotoError = document.getElementById('santaPhotoError');
  const santaResultPlaceholder = document.getElementById('santaResultPlaceholder');
  const santaResultLoading = document.getElementById('santaResultLoading');
  const santaResultImg = document.getElementById('santaResultImg');
  const santaResultActions = document.getElementById('santaResultActions');
  const downloadSantaPhotoBtn = document.getElementById('downloadSantaPhotoBtn');
  const resetSantaPhotoBtn = document.getElementById('resetSantaPhotoBtn');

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
    wishToast.textContent = message;
    wishToast.classList.add('visible');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      wishToast.classList.remove('visible');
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
      timelineFill.style.width = '100%';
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

  // Layout 1: Midnight Gold — Symmetrical Starlit Constellation Keepsake (Cinzel + Cormorant + Great Vibes)
  function renderGoldCard(ctx, { sender, receiver, message, isSpecial }) {
    const bg = ctx.createRadialGradient(600, 240, 70, 600, 420, 780);
    bg.addColorStop(0, '#142c40');
    bg.addColorStop(0.58, '#091522');
    bg.addColorStop(1, '#040910');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 800);

    // Constellation network lines & warm stars
    const constPts = [
      [140, 155], [220, 118], [305, 168], [245, 225],
      [965, 140], [1045, 192], [935, 228], [1070, 122],
    ];
    ctx.strokeStyle = 'rgba(234, 185, 92, 0.24)';
    ctx.lineWidth = 1.2;
    [[0, 1], [1, 2], [2, 3], [0, 3], [4, 5], [5, 6], [4, 7]].forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(constPts[a][0], constPts[a][1]);
      ctx.lineTo(constPts[b][0], constPts[b][1]);
      ctx.stroke();
    });
    constPts.forEach(([x, y]) => {
      ctx.fillStyle = '#ffe59c';
      drawStarShape(ctx, x, y, 7, 2.2, 4);
      ctx.fill();
    });

    for (let i = 0; i < 120; i++) {
      ctx.beginPath();
      ctx.arc((i * 197) % 1200, (i * 131) % 720, (i % 3) * 0.7 + 0.7, 0, Math.PI * 2);
      ctx.fillStyle = i % 4 === 0 ? 'rgba(255, 226, 152, 0.62)' : 'rgba(255, 255, 255, 0.34)';
      ctx.fill();
    }

    // Moonlit rolling horizon silhouette
    ctx.fillStyle = '#06111c';
    ctx.beginPath();
    ctx.moveTo(42, 758);
    ctx.lineTo(42, 668);
    ctx.quadraticCurveTo(320, 610, 600, 662);
    ctx.quadraticCurveTo(910, 710, 1158, 646);
    ctx.lineTo(1158, 758);
    ctx.closePath();
    ctx.fill();
    drawCardPineTree(ctx, 118, 745, 140, '#091b2b', 'rgba(220,238,252,0.28)');
    drawCardPineTree(ctx, 1082, 745, 138, '#091b2b', 'rgba(220,238,252,0.28)');

    // Double filigree gold frame + corner arcs
    ctx.strokeStyle = '#eab95c';
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 2.2;
    ctx.strokeRect(42, 42, 1116, 716);
    ctx.globalAlpha = 0.34;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(54, 54, 1092, 692);
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#eab95c';
    drawStarShape(ctx, 600, 106, 28, 8.5, 4);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#eab95c';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText(isSpecial ? '✦  SPECIAL CHRISTMAS WISH  ✦' : '✦  MERRY CHRISTMAS 2026  ✦', 600, 168);

    ctx.fillStyle = '#fff3d1';
    ctx.font = '700 54px "Cinzel", Georgia, serif';
    ctx.fillText(`Dear ${receiver},`, 600, 248, 960);

    ctx.fillStyle = 'rgba(250, 245, 235, 0.92)';
    ctx.font = 'italic 500 29px "EB Garamond", Georgia, serif';
    const lines = wrapCanvasText(ctx, message, 900, 8);
    const step = lines.length > 6 ? 37 : 44;
    if (lines.length > 6) ctx.font = 'italic 500 25px "EB Garamond", Georgia, serif';
    const startY = Math.max(304, 426 - (lines.length * step) / 2);
    lines.forEach((line, i) => ctx.fillText(line, 600, startY + i * step));

    ctx.fillStyle = 'rgba(250, 245, 235, 0.62)';
    ctx.font = '500 15px "Cinzel", Georgia, serif';
    ctx.fillText('WITH WARMEST CHRISTMAS WISHES FROM', 600, 622);

    ctx.fillStyle = '#f5cb73';
    ctx.font = '400 68px "Great Vibes", Georgia, cursive';
    ctx.fillText(sender, 600, 692, 580);

    drawCardWaxSeal(ctx, 945, 668, '#961727', '#d9384a');
  }

  // Layout 2: Antarctic Polar — Asymmetric Frosted Glass Panel + Glacier Peaks + Aurora (Space Grotesk + Sacramento)
  function renderAntarcticCard(ctx, { sender, receiver, message, isSpecial }) {
    const bg = ctx.createLinearGradient(0, 0, 1200, 800);
    bg.addColorStop(0, '#041322');
    bg.addColorStop(0.45, '#0b324e');
    bg.addColorStop(1, '#020b15');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 800);

    // Sweeping Aurora Borealis Curtain Ribbons
    const aur1 = ctx.createLinearGradient(250, 40, 1100, 380);
    aur1.addColorStop(0, 'rgba(72, 245, 212, 0.34)');
    aur1.addColorStop(0.5, 'rgba(92, 198, 255, 0.28)');
    aur1.addColorStop(1, 'rgba(130, 145, 255, 0.05)');
    ctx.fillStyle = aur1;
    ctx.beginPath();
    ctx.moveTo(0, 220);
    ctx.bezierCurveTo(320, 40, 640, 280, 1200, 90);
    ctx.lineTo(1200, 320);
    ctx.bezierCurveTo(680, 410, 360, 170, 0, 380);
    ctx.closePath();
    ctx.fill();

    // Polar Cratered Full Moon Top-Right
    const moonHalo = ctx.createRadialGradient(990, 155, 20, 990, 155, 160);
    moonHalo.addColorStop(0, 'rgba(214, 248, 255, 0.38)');
    moonHalo.addColorStop(1, 'transparent');
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(990, 155, 160, 0, Math.PI * 2);
    ctx.fill();
    const moonDisc = ctx.createRadialGradient(972, 140, 8, 990, 155, 56);
    moonDisc.addColorStop(0, '#ffffff');
    moonDisc.addColorStop(0.65, '#d8f1ff');
    moonDisc.addColorStop(1, '#7ea8c7');
    ctx.fillStyle = moonDisc;
    ctx.beginPath();
    ctx.arc(990, 155, 54, 0, Math.PI * 2);
    ctx.fill();

    // Dramatic Antarctic Icebergs & Shimmering Glacial Shelf Bottom-Right
    ctx.fillStyle = '#072238';
    ctx.beginPath();
    ctx.moveTo(0, 800);
    ctx.lineTo(0, 675);
    ctx.lineTo(520, 615);
    ctx.lineTo(740, 520);
    ctx.lineTo(895, 588);
    ctx.lineTo(1045, 458);
    ctx.lineTo(1200, 562);
    ctx.lineTo(1200, 800);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(218, 245, 255, 0.56)';
    [
      [1045, 458, 1140, 526, 1052, 548],
      [740, 520, 825, 565, 748, 586],
    ].forEach(([x0, y0, x1, y1, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
    });

    // Large Crystalline Snowflake Emblem on Open Right Side
    drawCardSnowflake(ctx, 995, 365, 84, 0.25, 'rgba(195, 240, 255, 0.42)');
    for (let i = 0; i < 24; i++) {
      drawCardSnowflake(
        ctx,
        820 + (i * 83) % 350,
        (i * 119) % 740,
        6 + (i % 4) * 2.5,
        i * 0.4,
        'rgba(220, 246, 255, 0.32)'
      );
    }

    // Left Frosted Glass Card Slab (Modern Asymmetric Layout)
    ctx.save();
    drawRoundedRectPath(ctx, 64, 68, 740, 664, 28);
    ctx.fillStyle = 'rgba(6, 24, 42, 0.78)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(158, 226, 255, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner cyan frost stripe on left edge of slab
    drawRoundedRectPath(ctx, 88, 112, 4, 576, 2);
    ctx.fillStyle = '#7de8ff';
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#8ee6ff';
    ctx.font = '700 15px "Space Grotesk", sans-serif';
    ctx.fillText(
      isSpecial ? "66°33'S  ·  SPECIAL ANTARCTIC KEEPSAKE" : "66°33'S  ·  POLAR WINTER WISH  ·  DEC 25",
      124,
      138
    );

    ctx.fillStyle = '#f2fbff';
    ctx.font = '700 48px "Space Grotesk", sans-serif';
    ctx.fillText(`Merry Christmas, ${receiver}`, 124, 212, 640);

    ctx.fillStyle = 'rgba(158, 226, 255, 0.45)';
    ctx.fillRect(124, 238, 140, 3);

    ctx.fillStyle = 'rgba(236, 248, 255, 0.94)';
    ctx.font = '400 24px "Outfit", sans-serif';
    const lines = wrapCanvasText(ctx, message, 625, 8);
    const step = lines.length > 6 ? 36 : 42;
    if (lines.length > 6) ctx.font = '400 22px "Outfit", sans-serif';
    lines.forEach((line, i) => ctx.fillText(line, 124, 305 + i * step));

    ctx.fillStyle = 'rgba(182, 224, 248, 0.74)';
    ctx.font = '500 15px "Outfit", sans-serif';
    ctx.fillText('WARMLY SENT ACROSS THE SNOW FROM', 124, 626);

    ctx.fillStyle = '#a9ecff';
    ctx.font = '700 64px "Caveat", cursive';
    ctx.fillText(sender, 124, 692, 640);
  }

  // Layout 3: Snowy Alpine — 3D Glass Snowglobe Postcard Split (Lora + Great Vibes)
  function renderSnowyCard(ctx, { sender, receiver, message, isSpecial }) {
    const bg = ctx.createRadialGradient(340, 380, 80, 620, 420, 820);
    bg.addColorStop(0, '#20415e');
    bg.addColorStop(0.55, '#0f2336');
    bg.addColorStop(1, '#050d16');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 800);

    // Outer frosty postcard border
    ctx.strokeStyle = 'rgba(226, 244, 255, 0.46)';
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 38, 1124, 724);

    // Subtle snow flurries in card background
    for (let i = 0; i < 60; i++) {
      const sx = (i * 211) % 1200;
      const sy = (i * 157) % 800;
      if (i % 4 === 0) drawCardSnowflake(ctx, sx, sy, 8 + (i % 5) * 2, i, 'rgba(232,246,255,0.34)');
      else {
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + (i % 3), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.38)';
        ctx.fill();
      }
    }

    // LEFT: Illustrated 3D Glass Snowglobe on Carved Pedestal
    const gx = 305;
    const gy = 370;
    const gr = 205;

    // Pedestal base
    const pedGrad = ctx.createLinearGradient(gx - 150, 555, gx + 150, 640);
    pedGrad.addColorStop(0, '#783b20');
    pedGrad.addColorStop(0.5, '#4b2210');
    pedGrad.addColorStop(1, '#261007');
    ctx.fillStyle = pedGrad;
    drawRoundedRectPath(ctx, gx - 146, 560, 292, 68, 16);
    ctx.fill();
    ctx.strokeStyle = '#eac26b';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Brass plaque on pedestal
    ctx.fillStyle = '#e7bd61';
    drawRoundedRectPath(ctx, gx - 68, 578, 136, 30, 6);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3b1909';
    ctx.font = '400 14px "Merriweather", Georgia, serif';
    ctx.fillText('WINTER · 2026', gx, 598);

    // Clipped Snowglobe Interior Scene
    ctx.save();
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.clip();

    const globeSky = ctx.createRadialGradient(gx, gy - 40, 20, gx, gy, gr);
    globeSky.addColorStop(0, '#1e4a70');
    globeSky.addColorStop(0.68, '#0b2238');
    globeSky.addColorStop(1, '#04101c');
    ctx.fillStyle = globeSky;
    ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);

    // Crescent Moon inside globe
    ctx.fillStyle = '#fff4c8';
    ctx.beginPath();
    ctx.arc(gx + 85, gy - 82, 26, 0, Math.PI * 2);
    ctx.fill();

    // Snowdrifts & Cozy Glowing Chalet + Frosted Pines inside globe
    ctx.fillStyle = '#dceefa';
    ctx.beginPath();
    ctx.arc(gx, gy + 150, 175, Math.PI, 0, false);
    ctx.fill();
    drawCardPineTree(ctx, gx - 88, gy + 108, 128, '#113a2f', '#eff8ff');
    drawCardPineTree(ctx, gx + 92, gy + 114, 118, '#0d3128', '#eff8ff');
    // Cozy cabin in center of globe
    ctx.fillStyle = '#3a2216';
    ctx.fillRect(gx - 38, gy + 58, 76, 56);
    ctx.fillStyle = '#eef8ff';
    ctx.beginPath();
    ctx.moveTo(gx - 48, gy + 60);
    ctx.lineTo(gx, gy + 24);
    ctx.lineTo(gx + 48, gy + 60);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd573';
    ctx.fillRect(gx - 22, gy + 74, 16, 18);
    ctx.fillRect(gx + 6, gy + 74, 16, 18);

    for (let s = 0; s < 35; s++) {
      ctx.beginPath();
      ctx.arc(gx - 180 + (s * 43) % 360, gy - 170 + (s * 67) % 300, 1.8 + (s % 2), 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.fill();
    }
    ctx.restore();

    // Outer Glass Rim & Specular Highlight Arc
    ctx.save();
    ctx.strokeStyle = 'rgba(220, 244, 255, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(gx, gy, gr - 14, -2.5, -1.75);
    ctx.stroke();
    ctx.restore();

    // RIGHT COLUMN: Warm Postcard Letter Layout (center x = 845)
    // Circular North Pole Express Postmark top-right
    ctx.save();
    ctx.strokeStyle = 'rgba(226, 242, 255, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(1055, 118, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(1055, 118, 38, 0, Math.PI * 2);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(226, 242, 255, 0.65)';
    ctx.font = '400 9px "Merriweather", Georgia, serif';
    ctx.fillText('NORTH POLE', 1055, 108);
    ctx.fillText('DEC 25', 1055, 126);
    drawCardSnowflake(ctx, 1055, 140, 8, 0, 'rgba(226,242,255,0.65)');
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#a9dcf9';
    ctx.font = 'italic 400 18px "Merriweather", Georgia, serif';
    ctx.fillText(isSpecial ? '✦ Special Alpine Wish' : '✦ Winter Greetings', 575, 152);

    ctx.fillStyle = '#ffffff';
    ctx.font = '400 50px "Berkshire Swash", Georgia, serif';
    ctx.fillText(`Dearest ${receiver},`, 575, 224, 540);

    ctx.fillStyle = 'rgba(240, 249, 255, 0.93)';
    ctx.font = '400 22px "Merriweather", Georgia, serif';
    const lines = wrapCanvasText(ctx, message, 540, 8);
    const step = lines.length > 6 ? 35 : 41;
    if (lines.length > 6) ctx.font = '400 20px "Merriweather", Georgia, serif';
    lines.forEach((line, i) => ctx.fillText(line, 575, 286 + i * step));

    ctx.strokeStyle = 'rgba(255, 226, 152, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(575, 618);
    ctx.lineTo(860, 618);
    ctx.stroke();

    ctx.fillStyle = 'rgba(210, 232, 248, 0.72)';
    ctx.font = '400 14px "Merriweather", Georgia, serif';
    ctx.fillText('WARMLY YOURS,', 575, 650);

    ctx.fillStyle = '#ffe59c';
    ctx.font = '700 58px "Dancing Script", cursive';
    ctx.fillText(sender, 575, 708, 540);
  }

  // Layout 4: Royal Velvet — Satin Ribbon Book Cover + Holly Wreath (Playfair Display + Parisienne)
  function renderCrimsonCard(ctx, { sender, receiver, message, isSpecial }) {
    const bg = ctx.createRadialGradient(720, 380, 60, 640, 400, 780);
    bg.addColorStop(0, '#541527');
    bg.addColorStop(0.58, '#280914');
    bg.addColorStop(1, '#0d0206');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 800);

    // Subtle damask diagonal shimmer ribs
    ctx.strokeStyle = 'rgba(255, 212, 168, 0.04)';
    ctx.lineWidth = 22;
    for (let x = -400; x < 1400; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 420, 800);
      ctx.stroke();
    }

    // LEFT VERTICAL CRIMSON VELVET RIBBON BANNER + SWALLOWTAIL END
    const ribGrad = ctx.createLinearGradient(84, 0, 264, 0);
    ribGrad.addColorStop(0, '#6e0d1a');
    ribGrad.addColorStop(0.5, '#b81d30');
    ribGrad.addColorStop(1, '#580914');
    ctx.fillStyle = ribGrad;
    ctx.beginPath();
    ctx.moveTo(84, 0);
    ctx.lineTo(264, 0);
    ctx.lineTo(264, 710);
    ctx.lineTo(174, 652);
    ctx.lineTo(84, 710);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#f5ca74';
    ctx.lineWidth = 3;
    ctx.strokeRect(94, -4, 160, 690);

    // Botanical Evergreen & Holly Berry Wreath Emblem over Ribbon
    const wx = 174;
    const wy = 235;
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const lx = wx + Math.cos(a) * 66;
      const ly = wy + Math.sin(a) * 66;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(a + 0.5);
      ctx.fillStyle = i % 2 === 0 ? '#18543e' : '#267859';
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (i % 3 === 0) {
        ctx.fillStyle = '#ff384d';
        ctx.beginPath();
        ctx.arc(lx + Math.cos(a) * 6, ly + Math.sin(a) * 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#ffe59c';
    drawStarShape(ctx, wx, wy, 24, 9, 4);
    ctx.fill();

    // Right Editorial Frame & Playfair Display Typography (center x = 735)
    ctx.strokeStyle = 'rgba(245, 202, 116, 0.52)';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(320, 48, 832, 704);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5ca74';
    ctx.font = '700 15px "Libre Baskerville", Georgia, serif';
    ctx.fillText(isSpecial ? 'A PRIVATE HOLIDAY KEEPSAKE' : 'SEASONAL EDITION · CHRISTMAS 2026', 736, 130);

    ctx.fillStyle = '#fff2df';
    ctx.font = '700 54px "Playfair Display", Georgia, serif';
    ctx.fillText(`Merry Christmas,`, 736, 202);
    ctx.font = 'italic 700 54px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#ffcf86';
    ctx.fillText(`${receiver}`, 736, 266, 720);

    ctx.fillStyle = 'rgba(255, 244, 236, 0.92)';
    ctx.font = 'italic 400 23px "Libre Baskerville", Georgia, serif';
    const lines = wrapCanvasText(ctx, message, 700, 7);
    const step = lines.length > 5 ? 38 : 44;
    if (lines.length > 5) ctx.font = 'italic 400 21px "Libre Baskerville", Georgia, serif';
    const startY = Math.max(330, 438 - (lines.length * step) / 2);
    lines.forEach((line, i) => ctx.fillText(line, 736, startY + i * step));

    ctx.fillStyle = 'rgba(248, 214, 196, 0.72)';
    ctx.font = '400 14px "Libre Baskerville", Georgia, serif';
    ctx.fillText('WITH LOVE & WARMEST WISHES FROM', 736, 622);

    ctx.fillStyle = '#f8cc7c';
    ctx.font = '400 66px "Alex Brush", cursive';
    ctx.fillText(sender, 736, 692, 500);

    drawCardWaxSeal(ctx, 1055, 675, '#7e0f1d', '#dc3449');
  }

  // Layout 5: Pine Wreath / Forest — Botanical Archway Window + Dangling Fairy Lights (Lora + Sacramento)
  function renderEmeraldCard(ctx, { sender, receiver, message, isSpecial }) {
    const bg = ctx.createRadialGradient(600, 320, 70, 600, 420, 780);
    bg.addColorStop(0, '#124a40');
    bg.addColorStop(0.55, '#072222');
    bg.addColorStop(1, '#020b0e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 800);

    // Warm forest bokeh fairy orbs outside window
    [
      [110, 180, 44, 'rgba(255, 224, 144, 0.16)'],
      [1095, 210, 52, 'rgba(130, 243, 214, 0.14)'],
      [130, 580, 62, 'rgba(130, 243, 214, 0.12)'],
      [1070, 610, 48, 'rgba(255, 224, 144, 0.15)'],
    ].forEach(([bx, by, br, bc]) => {
      const g = ctx.createRadialGradient(bx, by, 4, bx, by, br);
      g.addColorStop(0, bc);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    });

    // Cathedral Arch Window Silhouette
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(180, 745);
    ctx.lineTo(180, 330);
    ctx.arc(600, 330, 420, Math.PI, 0, false);
    ctx.lineTo(1020, 745);
    ctx.closePath();
    ctx.fillStyle = 'rgba(5, 22, 20, 0.78)';
    ctx.fill();
    ctx.strokeStyle = '#9cf5da';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Inner gold arch border
    ctx.beginPath();
    ctx.moveTo(196, 730);
    ctx.lineTo(196, 330);
    ctx.arc(600, 330, 404, Math.PI, 0, false);
    ctx.lineTo(1004, 730);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(234, 185, 92, 0.58)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Evergreen Pine Garland + Glowing Fairy Bulbs Tracing Upper Arch
    for (let deg = 195; deg <= 345; deg += 11) {
      const rad = (deg * Math.PI) / 180;
      const px = 600 + Math.cos(rad) * 412;
      const py = 330 + Math.sin(rad) * 412;
      ctx.fillStyle = deg % 2 === 0 ? '#185942' : '#26785a';
      ctx.beginPath();
      ctx.arc(px, py, 16, 0, Math.PI * 2);
      ctx.fill();

      // Dangling golden / ruby twinkle bulbs every second tuft
      if (deg % 22 === 0) {
        const bulbY = py + 24;
        ctx.strokeStyle = 'rgba(234, 185, 92, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px, py + 8);
        ctx.lineTo(px, bulbY);
        ctx.stroke();
        ctx.fillStyle = deg % 44 === 0 ? '#ff697a' : '#ffe696';
        ctx.beginPath();
        ctx.arc(px, bulbY + 5, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9cf5da';
    ctx.font = '700 17px "Philosopher", Georgia, serif';
    ctx.fillText(isSpecial ? '✦  ENCHANTED FOREST WISH  ✦' : '✦  EVERGREEN BLESSINGS  ✦', 600, 215);

    ctx.fillStyle = '#f2fff9';
    ctx.font = 'italic 700 52px "Philosopher", Georgia, serif';
    ctx.fillText(`Dear ${receiver},`, 600, 286, 740);

    ctx.fillStyle = 'rgba(236, 252, 246, 0.92)';
    ctx.font = 'italic 400 26px "Lora", Georgia, serif';
    const lines = wrapCanvasText(ctx, message, 720, 7);
    const step = lines.length > 5 ? 38 : 44;
    if (lines.length > 5) ctx.font = 'italic 400 23px "Lora", Georgia, serif';
    const startY = Math.max(345, 445 - (lines.length * step) / 2);
    lines.forEach((line, i) => ctx.fillText(line, 600, startY + i * step));

    ctx.fillStyle = 'rgba(182, 234, 216, 0.74)';
    ctx.font = '700 15px "Philosopher", Georgia, serif';
    ctx.fillText('WITH EVERGREEN WARMTH FROM', 600, 622);

    ctx.fillStyle = '#f5d27a';
    ctx.font = '400 68px "Sacramento", cursive';
    ctx.fillText(sender, 600, 692, 740);
  }

  // Layout 6: Gold Parchment — Handmade Cream Paper Letter + Drop Cap + Stationery Fold (Cormorant + Parisienne)
  function renderParchmentCard(ctx, { sender, receiver, message, isSpecial }) {
    const bg = ctx.createRadialGradient(600, 380, 90, 600, 400, 790);
    bg.addColorStop(0, '#fdf8ec');
    bg.addColorStop(0.65, '#f2e4ca');
    bg.addColorStop(1, '#dcc299');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 800);

    // Subtle cotton-paper horizontal fibers
    ctx.strokeStyle = 'rgba(138, 96, 46, 0.045)';
    ctx.lineWidth = 1;
    for (let y = 18; y < 800; y += 11) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1200, y);
      ctx.stroke();
    }

    // Envelope stationery fold crease lines across top corners
    ctx.strokeStyle = 'rgba(148, 102, 42, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(44, 44);
    ctx.lineTo(600, 225);
    ctx.lineTo(1156, 44);
    ctx.stroke();

    // Antique gold deckle border
    ctx.strokeStyle = '#a47228';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(44, 44, 1112, 712);
    ctx.strokeStyle = 'rgba(164, 114, 40, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(56, 56, 1088, 688);

    // Botanical pine sprig illustration lower-left corner
    drawCardPineTree(ctx, 132, 725, 130, '#2a4d3b', 'rgba(255,250,240,0.65)');
    drawCardPineTree(ctx, 186, 732, 86, '#39634d', 'rgba(255,250,240,0.65)');

    // Formal Stationery Letterhead (left-aligned editorial letter x = 132)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9c6b21';
    ctx.font = '600 15px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(
      isSpecial ? 'PRIVATE CORRESPONDENCE  ·  DECEMBER 25, 2026' : 'FROM THE WINTER DESK  ·  DECEMBER 25, 2026',
      132,
      128
    );

    ctx.strokeStyle = 'rgba(156, 107, 33, 0.42)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(132, 144);
    ctx.lineTo(1068, 144);
    ctx.stroke();

    ctx.fillStyle = '#3d1911';
    ctx.font = 'italic 700 54px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`Dearest ${receiver},`, 132, 224, 920);

    // Illuminated Gold Drop Cap for first character of the wish message
    const rawMsg = (message || DEFAULT_MESSAGE).trim();
    const firstChar = (rawMsg.charAt(0) || 'M').toUpperCase();
    const restMsg = rawMsg.slice(1);

    drawRoundedRectPath(ctx, 132, 266, 74, 74, 10);
    ctx.fillStyle = '#9c1b29';
    ctx.fill();
    ctx.strokeStyle = '#c8943c';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fdf4dc';
    ctx.font = '700 48px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(firstChar, 169, 320);

    // Remaining paragraph wrapped nicely beside & below drop cap
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(54, 34, 24, 0.92)';
    ctx.font = '400 27px "Crimson Pro", Georgia, serif';
    const firstPartLines = wrapCanvasText(ctx, restMsg, 835, 2);
    firstPartLines.forEach((line, idx) => {
      ctx.fillText(line, 224, 298 + idx * 38);
    });

    // Compute remaining words that came after those 2 lines beside Drop Cap
    const consumedWords = firstPartLines.join(' ').trim().split(/\s+/).filter(Boolean).length;
    const remainingWords = restMsg.split(/\s+/).filter(Boolean).slice(consumedWords).join(' ');
    if (remainingWords) {
      const lowerLines = wrapCanvasText(ctx, remainingWords, 925, 5);
      lowerLines.forEach((line, idx) => {
        ctx.fillText(line, 132, 378 + idx * 39);
      });
    }

    ctx.fillStyle = 'rgba(92, 62, 42, 0.78)';
    ctx.font = '600 16px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('FOREVER WITH WARMTH,', 272, 616);

    ctx.fillStyle = '#9c1828';
    ctx.font = '400 66px "Parisienne", cursive';
    ctx.fillText(sender, 272, 686, 620);

    drawCardWaxSeal(ctx, 972, 650, '#9c1828', '#df3d4f');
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

  async function ensureCardFontsLoaded() {
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
        const specs = [
          '700 54px "Cinzel"',
          'italic 500 29px "EB Garamond"',
          '400 68px "Great Vibes"',
          '700 48px "Space Grotesk"',
          '400 24px "Outfit"',
          '700 64px "Caveat"',
          '400 50px "Berkshire Swash"',
          '400 22px "Merriweather"',
          '700 58px "Dancing Script"',
          '700 54px "Playfair Display"',
          'italic 400 23px "Libre Baskerville"',
          '400 66px "Alex Brush"',
          'italic 700 52px "Philosopher"',
          'italic 400 26px "Lora"',
          '400 68px "Sacramento"',
          'italic 700 54px "Cormorant Garamond"',
          '400 27px "Crimson Pro"',
          '400 66px "Parisienne"',
        ];
        await Promise.allSettled(specs.map((s) => document.fonts.load(s)));
      }
    } catch {
      // ignore font loading timeout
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

  wishGateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const sender = formatName(senderInput.value);
    const receiver = formatName(receiverInput.value);
    const passcode = passcodeInput ? passcodeInput.value : '';

    senderInput.classList.remove('input-invalid');
    receiverInput.classList.remove('input-invalid');
    if (passcodeInput) passcodeInput.classList.remove('input-invalid');
    formError.textContent = '';

    if (!sender || !receiver) {
      const missing = [];
      if (!sender) missing.push(senderInput);
      if (!receiver) missing.push(receiverInput);
      triggerGateError('Please enter both the sender name and receiver name to unseal your wish.', missing);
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
      if (ch === 4) {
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
    if (e.target.closest('button, a, input, textarea, label, .keepsake-card, .finale-card, .santa-photo-card, .studio-panel, .hud-bar, .cinema-controls, .card-preview-dialog, .intro-stage')) {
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

  downloadCardBtn.addEventListener('click', downloadKeepsakeCard);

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
    senderInput.focus();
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
    senderInput.value = '';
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
        gateSubtitle.textContent = 'Confirm your names below and break the wax seal to begin.';
        senderInput.value = env.s || '';
        receiverInput.value = env.r || '';
      } else {
        lockStatusBadge.classList.remove('hidden');
        lockStatusBadge.querySelector('span:last-child').textContent = 'Private Wish · Locked to Intended Names';
        gateTitle.textContent = 'Unlock Your Private Wish';
        gateSubtitle.textContent =
          'This wish is sealed exclusively for you. Enter the sender name and your name to open it.';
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
        'Enter the sender name and your invited receiver name to break the wax seal.';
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
        'Enter the sender’s name and your name below to break the wax seal and begin the story.';
      inlineStudioBtn.classList.remove('hidden');
      openStudioBtn.classList.remove('hidden');

      const fromParam = params.get('from');
      const toParam = params.get('to');
      if (fromParam) {
        senderInput.value = formatName(fromParam);
      } else if (defaultSenderVal) {
        senderInput.value = formatName(defaultSenderVal);
      }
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
    refreshSantaPhotoStatus();
  }

  // =========================================================================
  // 10. AI "TAKE A PHOTO WITH SANTA" STUDIO
  // =========================================================================
  const santaPhotoState = {
    enabled: false,
    remaining: null,
    limitPerIp: 3,
    scene: 'cozy',
    imageBase64: '',
    mimeType: 'image/jpeg',
    resultDataUrl: '',
    resultMime: 'image/png',
    busy: false,
  };

  function updateSantaGenerateButton() {
    if (!generateSantaPhotoBtn) return;
    const canGenerate =
      Boolean(santaPhotoState.imageBase64) &&
      !santaPhotoState.busy &&
      state.serverMode &&
      santaPhotoState.enabled &&
      (santaPhotoState.remaining === null || santaPhotoState.remaining > 0);
    generateSantaPhotoBtn.disabled = !canGenerate;
  }

  function renderSantaQuotaUI() {
    if (!santaQuotaBadge) return;
    if (!state.serverMode) {
      if (santaSetupNotice) santaSetupNotice.classList.remove('hidden');
      santaQuotaBadge.textContent = 'Connect backend & GEMINI_API_KEY on Render';
      updateSantaGenerateButton();
      return;
    }
    if (!santaPhotoState.enabled) {
      if (santaSetupNotice) santaSetupNotice.classList.remove('hidden');
      santaQuotaBadge.textContent = 'Waiting for GEMINI_API_KEY';
      updateSantaGenerateButton();
      return;
    }
    if (santaSetupNotice) santaSetupNotice.classList.add('hidden');
    if (typeof santaPhotoState.remaining === 'number') {
      santaQuotaBadge.textContent =
        santaPhotoState.remaining > 0
          ? `✨ ${santaPhotoState.remaining} of ${santaPhotoState.limitPerIp} AI photos left today`
          : `Daily limit reached (${santaPhotoState.limitPerIp}/${santaPhotoState.limitPerIp})`;
    } else {
      santaQuotaBadge.textContent = 'Ready to create your portrait';
    }
    updateSantaGenerateButton();
  }

  async function refreshSantaPhotoStatus() {
    if (!santaPhotoSection) return;
    if (!state.serverMode) {
      santaPhotoState.enabled = false;
      renderSantaQuotaUI();
      return;
    }
    try {
      const res = await fetch('/api/photo-with-santa/status');
      if (res.ok) {
        const data = await res.json();
        santaPhotoState.enabled = Boolean(data.enabled);
        santaPhotoState.remaining = typeof data.remaining === 'number' ? data.remaining : null;
        santaPhotoState.limitPerIp = Number(data.limitPerIp) || 3;
      }
    } catch {
      // Fall back to public-config flag if available
      santaPhotoState.enabled = Boolean(state.serverConfig && state.serverConfig.santaPhotoEnabled);
    }
    renderSantaQuotaUI();
  }

  function compressPhotoForSanta(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        reject(new Error('Please choose a valid image file (JPG, PNG, or WebP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read the selected photo.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Could not decode this photo. Try another image.'));
        img.onload = () => {
          const maxSide = 1024;
          let { width, height } = img;
          if (width > maxSide || height > maxSide) {
            const ratio = Math.min(maxSide / width, maxSide / height);
            width = Math.max(1, Math.round(width * ratio));
            height = Math.max(1, Math.round(height * ratio));
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          resolve({
            dataUrl,
            mimeType: 'image/jpeg',
            base64: dataUrl.split(',')[1] || '',
          });
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleSantaFileSelected(file) {
    if (!file) return;
    if (santaPhotoError) santaPhotoError.textContent = '';
    try {
      const processed = await compressPhotoForSanta(file);
      santaPhotoState.imageBase64 = processed.base64;
      santaPhotoState.mimeType = processed.mimeType;
      if (santaUploadPreview) {
        santaUploadPreview.src = processed.dataUrl;
        santaUploadPreview.classList.remove('hidden');
      }
      if (santaDropzoneEmpty) santaDropzoneEmpty.classList.add('hidden');
      if (santaChangePhotoBtn) santaChangePhotoBtn.classList.remove('hidden');
      updateSantaGenerateButton();
    } catch (err) {
      if (santaPhotoError) santaPhotoError.textContent = err.message || 'Could not load photo.';
    }
  }

  if (openSantaPhotoBtn && santaPhotoSection) {
    openSantaPhotoBtn.addEventListener('click', () => {
      santaPhotoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      refreshSantaPhotoStatus();
    });
  }

  if (santaPhotoInput) {
    santaPhotoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleSantaFileSelected(file);
    });
  }

  if (santaChangePhotoBtn && santaPhotoInput) {
    santaChangePhotoBtn.addEventListener('click', () => {
      santaPhotoInput.value = '';
      santaPhotoInput.click();
    });
  }

  if (santaDropzone) {
    santaDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      santaDropzone.classList.add('drag-over');
    });
    santaDropzone.addEventListener('dragleave', () => {
      santaDropzone.classList.remove('drag-over');
    });
    santaDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      santaDropzone.classList.remove('drag-over');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleSantaFileSelected(file);
    });
  }

  santaScenePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      santaScenePills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      santaPhotoState.scene = pill.dataset.santaScene || 'cozy';
    });
  });

  if (generateSantaPhotoBtn) {
    generateSantaPhotoBtn.addEventListener('click', async () => {
      if (!santaPhotoState.imageBase64 || santaPhotoState.busy) return;
      if (santaPhotoError) santaPhotoError.textContent = '';

      santaPhotoState.busy = true;
      updateSantaGenerateButton();
      generateSantaPhotoBtn.innerHTML = '<span>⏳</span> Creating Your Photo…';
      if (santaResultPlaceholder) santaResultPlaceholder.classList.add('hidden');
      if (santaResultImg) santaResultImg.classList.add('hidden');
      if (santaResultActions) santaResultActions.classList.add('hidden');
      if (santaResultLoading) santaResultLoading.classList.remove('hidden');

      try {
        const res = await fetch('/api/photo-with-santa', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: santaPhotoState.imageBase64,
            mimeType: santaPhotoState.mimeType,
            scene: santaPhotoState.scene,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (typeof data.remaining === 'number') {
          santaPhotoState.remaining = data.remaining;
        }
        if (!res.ok || !data.ok || !data.imageDataUrl) {
          throw new Error(data.error || 'Could not generate your Santa photo. Please try again.');
        }

        santaPhotoState.resultDataUrl = data.imageDataUrl;
        santaPhotoState.resultMime = data.mimeType || 'image/png';
        if (santaResultImg) {
          santaResultImg.src = data.imageDataUrl;
          santaResultImg.classList.remove('hidden');
        }
        if (santaResultActions) santaResultActions.classList.remove('hidden');
        spawnBurst(state.width * 0.5, state.height * 0.45, 58, 0.78);
        audio.playSparkleSweep();
        showToast('Your photo with Santa is ready! Click Download Photo to save it.');
      } catch (err) {
        if (santaResultPlaceholder) santaResultPlaceholder.classList.remove('hidden');
        if (santaPhotoError) santaPhotoError.textContent = err.message || 'Generation failed.';
      } finally {
        santaPhotoState.busy = false;
        if (santaResultLoading) santaResultLoading.classList.add('hidden');
        generateSantaPhotoBtn.innerHTML = '<span>✨</span> Generate Photo with Santa';
        renderSantaQuotaUI();
      }
    });
  }

  if (downloadSantaPhotoBtn) {
    downloadSantaPhotoBtn.addEventListener('click', () => {
      if (!santaPhotoState.resultDataUrl) return;
      const ext =
        santaPhotoState.resultMime === 'image/jpeg'
          ? 'jpg'
          : santaPhotoState.resultMime === 'image/webp'
            ? 'webp'
            : 'png';
      const safeName = (state.receiver || 'friend').replace(/[^a-z0-9-_]+/gi, '_');
      const a = document.createElement('a');
      a.href = santaPhotoState.resultDataUrl;
      a.download = `Photo-With-Santa-${safeName}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Santa portrait downloaded!');
    });
  }

  if (resetSantaPhotoBtn && santaResultImg && santaResultActions && santaResultPlaceholder) {
    resetSantaPhotoBtn.addEventListener('click', () => {
      santaPhotoState.resultDataUrl = '';
      santaResultImg.classList.add('hidden');
      santaResultImg.src = '';
      santaResultActions.classList.add('hidden');
      santaResultPlaceholder.classList.remove('hidden');
      if (santaPhotoError) santaPhotoError.textContent = '';
    });
  }

  resizeCanvases();
  seedAtmosphere();
  bootstrapApp();
})();
