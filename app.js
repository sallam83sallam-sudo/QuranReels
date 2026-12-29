const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');
const tabsContainer = document.getElementById('category-tabs');
const durationBar = document.getElementById('duration-bar');
const shareModal = document.getElementById('share-modal');
const btnNativeShare = document.getElementById('btn-native-share');
const btnFallbackSave = document.getElementById('btn-fallback-save');
const btnCloseModal = document.getElementById('btn-close-modal');

const hooksModal = document.getElementById('hooks-modal');
const openingHooksList = document.getElementById('opening-hooks-list');
const closingHooksList = document.getElementById('closing-hooks-list');
const btnCopyFullCaption = document.getElementById('btn-copy-full-caption');
const btnCloseHooks = document.getElementById('btn-close-hooks');

const RECITER_STORAGE_KEY = 'quran_reels_reciter_v42';
const WISDOM_STORAGE_KEY = 'quran_reels_wisdom_v42';
const SHARE_DURATION_SEC = 15;
const SALAM_BRAND_THEME = { label: 'جبال وطبيعة', query: 'mountain valley nature', colors: ['#071526', '#0f2d4a'] };

const RECITERS = [
  { id: 'alafasy', name: 'مشاري راشد العفاسي', folders: ['Alafasy_128kbps'], region: 'الخليج' },
  { id: 'maher-muaiqly', name: 'ماهر المعيقلي', folders: ['MaherAlMuaiqly128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'yasser-dussary', name: 'ياسر الدوسري', folders: ['Yasser_Ad-Dussary_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'nasser-qatami', name: 'ناصر القطامي', folders: ['Nasser_Alqatami_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'saad-ghamdi', name: 'سعد الغامدي', folders: ['Ghamadi_40kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'fares-abbad', name: 'فارس عباد', folders: ['Fares_Abbad_64kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'muhammad-ayyoub', name: 'محمد أيوب', folders: ['Muhammad_Ayyoub_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'sudais', name: 'عبد الرحمن السديس', folders: ['Abdurrahmaan_As-Sudais_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'shuraym', name: 'سعود الشريم', folders: ['Saood_ash-Shuraym_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'ahmed-ajmi', name: 'أحمد العجمي', folders: ['Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'hani-rifai', name: 'هاني الرفاعي', folders: ['Hani_Rifai_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'salah-budair', name: 'صلاح البدير', folders: ['Salah_Al_Budair_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'ibrahim-akhdar', name: 'إبراهيم الأخضر', folders: ['Ibrahim_Akhdar_32kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'abdul-basit-muj', name: 'عبد الباسط عبد الصمد (مجود)', folders: ['Abdul_Basit_Mujawwad_128kbps', 'Abdul_Basit_Murattal_192kbps'], region: 'مصر' },
  { id: 'abdul-basit-mur', name: 'عبد الباسط عبد الصمد (مرتل)', folders: ['Abdul_Basit_Murattal_192kbps'], region: 'مصر' },
  { id: 'husary-mur', name: 'محمود خليل الحصري (مرتل)', folders: ['Husary_128kbps'], region: 'مصر' },
  { id: 'husary-muj', name: 'محمود خليل الحصري (مجود)', folders: ['Husary_Mujawwad_128kbps', 'Husary_128kbps'], region: 'مصر' },
  { id: 'minshawy-muj', name: 'محمد صديق المنشاوي (مجود)', folders: ['Minshawy_Mujawwad_192kbps', 'Minshawy_Murattal_128kbps'], region: 'مصر' },
  { id: 'minshawy-mur', name: 'محمد صديق المنشاوي (مرتل)', folders: ['Minshawy_Murattal_192kbps'], region: 'مصر' },
  { id: 'mustafa-ismail', name: 'مصطفى إسماعيل', folders: ['Mustafa_Ismail_48kbps', 'Husary_128kbps'], region: 'مصر' }
];

const BG_THEMES = [
  { label: 'جبال ووديان', query: 'mountain valley mist nature', colors: ['#0f2027', '#203a43'] },
  { label: 'سهول خضراء', query: 'green plains hills landscape', colors: ['#134e5e', '#2c5364'] },
  { label: 'شاطئ وأمواج', query: 'ocean waves beach shore', colors: ['#0f2027', '#203a43'] },
  { label: 'أفق وغيوم الغروب', query: 'sunset clouds horizon', colors: ['#1e3c72', '#2a5298'] },
  { label: 'مطر وأوراق شجر', query: 'rain drops leaves forest', colors: ['#141e30', '#243b55'] },
  { label: 'نجوم الليل', query: 'night stars sky trees', colors: ['#090a0f', '#1b2735'] },
  { label: 'نهر وشلال', query: 'river stream waterfall forest', colors: ['#134e5e', '#2c5364'] },
  { label: 'غروب على البحر', query: 'golden sunset sea waves', colors: ['#3a1c71', '#8e4466'] }
];

const AERIAL_BLACKLIST = [
  'drone', 'aerial', 'bird', 'birds eye', 'top view', 'top down',
  'overhead', 'from above', 'helicopter', 'flyover', 'flying over', 'topview'
];

const QURAN_OPENING_HOOKS = [
  'توقّف لحظة.. هذه الآية رسالة لقلبك اليوم ✨',
  'اسمع هذه التلاوة بقلبك قبل أذنك 🤍',
  'لا تتجاوز هذا المقطع قبل أن تستشعر هذه الآية 📖',
  'ثوانٍ من القرآن تُصلح بها يومك كله 🌿',
  'لعلّ هذه الآية هي الجواب الذي تنتظره 🤲',
  'خذ نفساً عميقاً واستمع لكلام الله 🌙'
];

const QURAN_CLOSING_HOOKS = [
  'احفظها وارجع لها وقت الحاجة 🔖',
  'شاركها بنية الصدقة الجارية 🤍',
  'اكتب «سبحان الله» في التعليقات 🌿',
  'أرسلها لمن تحب له الخير والطمأنينة ✨',
  'دع غيرك يرتاح قلبه بهذه التلاوة 🤲'
];

const WISDOM_OPENING_HOOKS = [
  'حكمة قصيرة قد تغيّر نظرتك ليومك ✨',
  'تأمّل هذه الكلمات جيداً.. ستحتاجها يوماً 💡',
  'جملة واحدة تختصر سنيناً من التجربة 🌿',
  'قف لثوانٍ واقرأ هذه الحكمة بتركيز 🤍',
  'رسالة هادئة لعقلك وقلبك اليوم 🌙'
];

const WISDOM_CLOSING_HOOKS = [
  'احفظها وارجع لها 🔖',
  'أرسلها لصديق يحتاج سماعها اليوم 🤍',
  'شاركنا رأيك في التعليقات 💬',
  'شاركها ليعمّ الأثر الطيب ✨'
];

const SURAH_META = [
  [1, 'الفاتحة', 7], [2, 'البقرة', 286], [3, 'آل عمران', 200], [4, 'النساء', 176], [5, 'المائدة', 120],
  [6, 'الأنعام', 165], [7, 'الأعراف', 206], [8, 'الأنفال', 75], [9, 'التوبة', 129], [10, 'يونس', 109],
  [11, 'هود', 123], [12, 'يوسف', 111], [13, 'الرعد', 43], [14, 'إبراهيم', 52], [15, 'الحجر', 99],
  [16, 'النحل', 128], [17, 'الإسراء', 111], [18, 'الكهف', 110], [19, 'مريم', 98], [20, 'طه', 135],
  [21, 'الأنبياء', 112], [22, 'الحج', 78], [23, 'المؤمنون', 118], [24, 'النور', 64], [25, 'الفرقان', 77],
  [26, 'الشعراء', 227], [27, 'النمل', 93], [28, 'القصص', 88], [29, 'العنكبوت', 69], [30, 'الروم', 60],
  [31, 'لقمان', 34], [32, 'السجدة', 30], [33, 'الأحزاب', 73], [34, 'سبأ', 54], [35, 'فاطر', 45],
  [36, 'يس', 83], [37, 'الصافات', 182], [38, 'ص', 88], [39, 'الزمر', 75], [40, 'غافر', 85],
  [41, 'فصلت', 54], [42, 'الشورى', 53], [43, 'الزخرف', 89], [44, 'الدخان', 59], [45, 'الجاثية', 37],
  [46, 'الأحقاف', 35], [47, 'محمد', 38], [48, 'الفتح', 29], [49, 'الحجرات', 18], [50, 'ق', 45],
  [51, 'الذاريات', 60], [52, 'الطور', 49], [53, 'النجم', 62], [54, 'القمر', 55], [55, 'الرحمن', 78],
  [56, 'الواقعة', 96], [57, 'الحديد', 29], [58, 'المجادلة', 22], [59, 'الحشر', 24], [60, 'الممتحنة', 13],
  [61, 'الصف', 14], [62, 'الجمعة', 11], [63, 'المنافقون', 11], [64, 'التغابن', 18], [65, 'الطلاق', 12],
  [66, 'التحريم', 12], [67, 'الملك', 30], [68, 'القلم', 52], [69, 'الحاقة', 52], [70, 'المعارج', 44],
  [71, 'نوح', 28], [72, 'الجن', 28], [73, 'المزمل', 20], [74, 'المدثر', 56], [75, 'القيامة', 40],
  [76, 'الإنسان', 31], [77, 'المرسلات', 50], [78, 'النبأ', 40], [79, 'النازعات', 46], [80, 'عبس', 42],
  [81, 'التكوير', 29], [82, 'الانفطار', 19], [83, 'المطففين', 36], [84, 'الانشقاق', 25], [85, 'البروج', 22],
  [86, 'الطارق', 17], [87, 'الأعلى', 19], [88, 'الغاشية', 26], [89, 'الفجر', 30], [90, 'البلد', 20],
  [91, 'الشمس', 15], [92, 'الليل', 21], [93, 'الضحى', 11], [94, 'الشرح', 8], [95, 'التين', 8],
  [96, 'العلق', 19], [97, 'القدر', 5], [98, 'البينة', 8], [99, 'الزلزلة', 8], [100, 'العاديات', 11],
  [101, 'القارعة', 11], [102, 'التكاثر', 8], [103, 'العصر', 3], [104, 'الهمزة', 9], [105, 'الفيل', 5],
  [106, 'قريش', 4], [107, 'الماعون', 7], [108, 'الكوثر', 3], [109, 'الكافرون', 6], [110, 'النصر', 3],
  [111, 'المسد', 5], [112, 'الإخلاص', 4], [113, 'الفلق', 5], [114, 'الناس', 6]
];

const DEFAULT_WISDOMS = [
  { tag: 'حديث نبوي', source: 'النبي محمد ﷺ', text: 'إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى.' },
  { tag: 'قول مأثور', source: 'الإمام الشافعي', text: 'إذا نطق السفيه فلا تجبه، فخيرٌ من إجابته السكوت.' },
  { tag: 'حكمة عربية', source: 'علي بن أبي طالب', text: 'قيمة كل امرئٍ ما يحسنه، والناس أعداء ما جهلوا.' }
];

const WISDOM_PALETTES = [
  { color: '#ffffff' }, { color: '#fef3c7' }, { color: '#e0f2fe' }, { color: '#dcfce7' }, { color: '#fde68a' }
];

let seenWisdomIndices = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(WISDOM_STORAGE_KEY) || '[]');
  seenWisdomIndices = new Set(Array.isArray(saved) ? saved : []);
} catch {}

let currentTab = 'quran';
let selectedDurationSec = 30;
let videoPool = {};
let activeAudio = null;
let preloadAudio = null;
let activeCard = null;
let activeAyahIdx = 0;
let highlightRafId = null;
let lastSpokenKey = '';
let isLoadingMore = false;
let isRecording = false;
let pendingShareData = null;
let shareTargetCard = null;
let hooksModalCard = null;
let reelObserver = null;

let dafCtx = null;
let dafPlayer = null;

function getWisdomPool() {
  return Array.isArray(window.WISDOM_LIBRARY) && window.WISDOM_LIBRARY.length
    ? window.WISDOM_LIBRARY
    : DEFAULT_WISDOMS;
}

function updateDurationUI() {
  const isWisdom = currentTab === 'wisdom';
  if (isWisdom && selectedDurationSec < 30) selectedDurationSec = 30;

  durationBar?.querySelectorAll('.dur-btn').forEach(btn => {
    const sec = Number(btn.dataset.sec);
    const hide15 = isWisdom && sec < 30;
    btn.classList.toggle('hidden', hide15);
    btn.classList.toggle('active', sec === selectedDurationSec);
  });

  document.querySelectorAll('.reel-card').forEach(card => {
    const badge = card.querySelector('.bg-counter');
    if (badge && card._theme) {
      badge.textContent = `مشهد: ${card._theme.label} • ${selectedDurationSec}ث • Full HD`;
    }
  });
}

function showToast(msg, duration = 2500) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._t);
  if (duration > 0) toastEl._t = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function pad3(n) { return String(n).padStart(3, '0'); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function getSavedReciterMode() { try { return localStorage.getItem(RECITER_STORAGE_KEY) || 'auto'; } catch { return 'auto'; } }
function saveReciterMode(val) { try { localStorage.setItem(RECITER_STORAGE_KEY, val); } catch {} }
function stripDiacritics(str) { return str.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, ''); }

function getWordWeights(words) {
  const weights = words.map(w => Math.max(2, stripDiacritics(w).length));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return weights.map(w => {
    const start = acc / total;
    acc += w;
    return { start, end: acc / total };
  });
}

function getActiveWordIndexByProgress(words, progress) {
  if (!words?.length) return 0;
  const p = Math.max(0, Math.min(0.9999, progress));
  const ranges = getWordWeights(words);
  for (let i = 0; i < ranges.length; i++) {
    if (p >= ranges[i].start && p < ranges[i].end) return i;
  }
  return words.length - 1;
}

function buildQuranAudioCandidates(clip, reciter) {
  return (reciter.folders || []).map(folder => {
    const urls = [];
    for (let a = clip.start; a <= clip.end; a++) {
      urls.push(`https://everyayah.com/data/${folder}/${pad3(clip.surah)}${pad3(a)}.mp3`);
    }
    return urls;
  });
}

function pickRandomSurahClip() {
  const [surah, name, totalVerses] = pickRandom(SURAH_META);
  if (totalVerses <= 6) return { surah, start: 1, end: totalVerses, name: `سُورَةُ ${name}`, fullSurah: true };
  const span = Math.min(3, totalVerses);
  const start = Math.floor(Math.random() * (totalVerses - span + 1)) + 1;
  return { surah, start, end: start + span - 1, name: `سُورَةُ ${name}`, fullSurah: false };
}

function getNextWisdomItem() {
  const pool = getWisdomPool();
  if (seenWisdomIndices.size >= pool.length) seenWisdomIndices.clear();
  const remaining = [];
  for (let i = 0; i < pool.length; i++) if (!seenWisdomIndices.has(i)) remaining.push(i);
  const idx = pickRandom(remaining);
  seenWisdomIndices.add(idx);
  try { localStorage.setItem(WISDOM_STORAGE_KEY, JSON.stringify([...seenWisdomIndices])); } catch {}
  const w = pool[idx];

  return {
    type: 'wisdom',
    badge: `✦ ${w.tag} ✦`,
    openingHook: pickRandom(WISDOM_OPENING_HOOKS),
    closingHook: pickRandom(WISDOM_CLOSING_HOOKS),
    text: w.text,
    surahName: w.source,
    reciterName: 'دف إسلامي هادئ',
    palette: WISDOM_PALETTES[idx % WISDOM_PALETTES.length],
    theme: SALAM_BRAND_THEME,
    audioCandidates: []
  };
}

function createIslamicDafEngine(ctx, destination) {
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-16, ctx.currentTime);
  compressor.ratio.setValueAtTime(3.5, ctx.currentTime);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.95, ctx.currentTime);

  compressor.connect(masterGain);
  masterGain.connect(destination);

  const noiseLen = Math.floor(ctx.sampleRate * 0.14);
  const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const ch = noiseBuf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.25));

  function hitDum(time, level = 1.0) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, time);
    osc.frequency.exponentialRampToValueAtTime(64, time + 0.36);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(0.75 * level, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.42);
    osc.connect(g); g.connect(compressor); osc.start(time); osc.stop(time + 0.44);
  }

  function hitTak(time, level = 0.75) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.setValueAtTime(720, time);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.36 * level, time);
    ng.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    src.connect(bp); bp.connect(ng); ng.connect(compressor); src.start(time);
  }

  const pattern = [{ kind: 'dum', level: 1.0 }, null, { kind: 'tak', level: 0.75 }, { kind: 'dum', level: 0.85 }];
  let step = 0;
  const playStep = () => {
    const beat = pattern[step % pattern.length];
    const t = ctx.currentTime + 0.02;
    if (beat) beat.kind === 'dum' ? hitDum(t, beat.level) : hitTak(t, beat.level);
    step++;
  };
  playStep();
  const timer = setInterval(playStep, 390);
  return {
    stop() {
      clearInterval(timer);
      try { masterGain.gain.setValueAtTime(0.0001, ctx.currentTime); } catch {}
    }
  };
}

function startCalmAudio() {
  stopCalmAudio();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    dafCtx = new AudioCtx();
    if (dafCtx.state === 'suspended') dafCtx.resume().catch(() => {});
    dafPlayer = createIslamicDafEngine(dafCtx, dafCtx.destination);
  } catch {}
}

function stopCalmAudio() {
  if (dafPlayer) { dafPlayer.stop(); dafPlayer = null; }
  if (dafCtx) { dafCtx.close().catch(() => {}); dafCtx = null; }
}

function isAerialShot(hit) {
  const tags = (hit.tags || '').toLowerCase();
  return AERIAL_BLACKLIST.some(bad => tags.includes(bad));
}

async function getPixabayVideo(theme) {
  if (!videoPool[theme.query]) {
    try {
      const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(theme.query)}&per_page=20`;
      const res = await fetch(url);
      const data = await res.json();
      const hits = (data.hits || []).filter(h => !isAerialShot(h));
      videoPool[theme.query] = hits
        .map(h => ({ previewUrl: h.videos?.medium?.url || h.videos?.small?.url || '' }))
        .filter(v => v.previewUrl);
    } catch { videoPool[theme.query] = []; }
  }
  const list = videoPool[theme.query];
  return list.length ? pickRandom(list) : null;
}

function resolveReciter() {
  const savedMode = getSavedReciterMode();
  if (savedMode === 'auto') return pickRandom(RECITERS);
  return RECITERS.find(r => r.id === savedMode) || RECITERS[0];
}

async function fetchItemByTab(tab) {
  if (tab === 'wisdom') return getNextWisdomItem();

  if (tab === 'posts' && Array.isArray(window.SALAM_POSTS) && window.SALAM_POSTS.length) {
    const p = pickRandom(window.SALAM_POSTS);
    return {
      type: 'wisdom',
      badge: `✦ ${p.tag || 'بوست سَلَامْ'} ✦`,
      openingHook: pickRandom(WISDOM_OPENING_HOOKS),
      closingHook: pickRandom(WISDOM_CLOSING_HOOKS),
      text: p.text || '',
      surahName: p.source || 'استوديو سَلَامْ',
      reciterName: 'دف إسلامي هادئ',
      palette: pickRandom(WISDOM_PALETTES),
      audioCandidates: []
    };
  }

  const clip = pickRandomSurahClip();
  const reciter = resolveReciter();
  const ayahNumbers = [];
  for (let a = clip.start; a <= clip.end; a++) ayahNumbers.push(a);

  const ayahsRaw = await Promise.all(ayahNumbers.map(async (a) => {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
      const json = await res.json();
      return json?.data?.text || null;
    } catch { return null; }
  }));

  const finalAyahs = ayahsRaw.filter(Boolean);
  const safeAyahs = finalAyahs.length ? finalAyahs : ['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ'];
  const allWords = safeAyahs.join(' ').trim().split(/\s+/).filter(Boolean);

  return {
    type: 'quran',
    badge: '﴿ وَذَكِّرْ ﴾',
    openingHook: pickRandom(QURAN_OPENING_HOOKS),
    closingHook: pickRandom(QURAN_CLOSING_HOOKS),
    text: `﴿ ${safeAyahs.join(' ۝ ')} ﴾`,
    spokenWords: allWords,
    ayahsData: safeAyahs.map(t => ({ text: t, words: t.trim().split(/\s+/) })),
    surahName: `${clip.name} • ${clip.fullSurah ? 'سورة كاملة' : `آيات ${clip.start}-${clip.end}`}`,
    reciterName: reciter.name,
    audioCandidates: buildQuranAudioCandidates(clip, reciter),
    _clip: clip,
    _reciter: reciter
  };
}

function setCardSpokenWord(card, wordText, key) {
  if (!card || !wordText || key === lastSpokenKey) return;
  const wordEl = card.querySelector('.live-spoken-word');
  if (!wordEl) return;
  lastSpokenKey = key;
  card.dataset.currentSpokenWord = wordText;
  wordEl.textContent = wordText;
  wordEl.classList.remove('word-pop');
  void wordEl.offsetWidth;
  wordEl.classList.add('word-pop');
}

function clearWordHighlight() {
  if (highlightRafId) { cancelAnimationFrame(highlightRafId); highlightRafId = null; }
  lastSpokenKey = '';
}

function startWordHighlightLoop(card, item, audio) {
  clearWordHighlight();
  if (!item?.ayahsData?.length) return;
  const firstWord = item.ayahsData[0]?.words?.[0];
  if (firstWord) setCardSpokenWord(card, firstWord, '0:0');
  const tick = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    if (!audio.paused && audio.duration > 0 && Number.isFinite(audio.duration)) {
      const ayahObj = item.ayahsData[activeAyahIdx];
      if (ayahObj?.words?.length) {
        const wIdx = getActiveWordIndexByProgress(ayahObj.words, audio.currentTime / audio.duration);
        setCardSpokenWord(card, ayahObj.words[wIdx], `${activeAyahIdx}:${wIdx}`);
      }
    }
    highlightRafId = requestAnimationFrame(tick);
  };
  highlightRafId = requestAnimationFrame(tick);
}

function stopActiveAudio() {
  clearWordHighlight();
  stopCalmAudio();
  if (activeAudio) { activeAudio.pause(); activeAudio.src = ''; activeAudio = null; }
  if (preloadAudio) { preloadAudio.pause(); preloadAudio.src = ''; preloadAudio = null; }
}

function playReelAudio(item, card) {
  stopActiveAudio();
  if (!item) return;
  if (item.type === 'wisdom') { startCalmAudio(); return; }
  const candidates = item.audioCandidates || [];
  if (!candidates.length) return;

  let folderIdx = 0;
  activeAyahIdx = 0;
  const primary = new Audio();
  preloadAudio = new Audio();
  primary.preload = 'auto';
  preloadAudio.preload = 'auto';
  activeAudio = primary;

  const getList = () => candidates[folderIdx] || [];
  const preloadNext = () => {
    const list = getList();
    if (!list.length) return;
    const nextUrl = list[(activeAyahIdx + 1) % list.length];
    if (nextUrl && preloadAudio.src !== nextUrl) { preloadAudio.src = nextUrl; preloadAudio.load(); }
  };

  const playCurrent = () => {
    if (activeCard !== card || activeAudio !== primary) return;
    const list = getList();
    if (!list.length) return;
    const firstWord = item.ayahsData?.[activeAyahIdx]?.words?.[0];
    if (firstWord) setCardSpokenWord(card, firstWord, `${activeAyahIdx}:0`);
    primary.src = list[activeAyahIdx % list.length];
    primary.play().catch(() => {});
    preloadNext();
  };

  primary.onerror = () => {
    const list = getList();
    if (folderIdx + 1 < candidates.length) { folderIdx++; activeAyahIdx = 0; playCurrent(); }
    else if (activeAyahIdx + 1 < list.length) { activeAyahIdx++; playCurrent(); }
  };
  primary.onended = () => {
    const list = getList();
    if (!list.length) return;
    activeAyahIdx = (activeAyahIdx + 1) % list.length;
    playCurrent();
  };
  playCurrent();
  startWordHighlightLoop(card, item, primary);
}

function applyReciterToCard(card, reciterId) {
  const item = card?._item;
  if (!item || item.type !== 'quran' || !item._clip) return;
  saveReciterMode(reciterId);

  const reciter = reciterId === 'auto'
    ? pickRandom(RECITERS)
    : (RECITERS.find(r => r.id === reciterId) || RECITERS[0]);

  item._reciter = reciter;
  item.reciterName = reciter.name;
  item.audioCandidates = buildQuranAudioCandidates(item._clip, reciter);

  const metaEl = card.querySelector('.reel-meta');
  if (metaEl) metaEl.textContent = `${item.surahName} • ${item.reciterName}`;

  activeCard = card;
  loadAndPlayVideoElement(card);
  playReelAudio(item, card);
  showToast(`🎙️ القارئ: ${reciter.name}`);
}

function loadAndPlayVideoElement(card) {
  const vid = card?.querySelector('.bg-video');
  const url = card?.dataset?.previewUrl;
  if (!vid || !url) return;
  if (vid.getAttribute('src') !== url) { vid.setAttribute('src', url); vid.load(); }
  vid.play().catch(() => {});
}

function unloadAllBgVideos() {
  document.querySelectorAll('.bg-video').forEach(vid => { vid.pause(); });
}

function buildFullCaption(item) {
  return `${item.openingHook}\n\n${item.text}\n— ${item.surahName}\n\n${item.closingHook}`;
}

function triggerFileDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('✅ تم الحفظ بنجاح!');
}

function drawCoverVideo(ctx, videoEl, w, h) {
  if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth || !videoEl.videoHeight) return false;
  const scale = Math.max(w / videoEl.videoWidth, h / videoEl.videoHeight);
  const sw = videoEl.videoWidth * scale;
  const sh = videoEl.videoHeight * scale;
  try {
    ctx.drawImage(videoEl, (w - sw) / 2, (h - sh) / 2, sw, sh);
    return true;
  } catch (_) { return false; }
}

function drawWrappedText(ctx, text, x, startY, maxWidth, lineHeight, maxLines = 4) {
  if (!text) return startY;
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !current) current = test;
    else { lines.push(current); current = word; if (lines.length >= maxLines) break; }
  }
  if (current && lines.length < maxLines) lines.push(current);
  let y = startY;
  for (const line of lines) { ctx.fillText(line, x, y); y += lineHeight; }
  return y;
}

async function fetchCorsSafeVideoElement(url) {
  if (!url) return null;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, { mode: 'cors', signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const vid = document.createElement('video');
    vid.muted = true; vid.loop = true; vid.playsInline = true; vid.src = objUrl;
    await new Promise((resolve) => { vid.onloadeddata = resolve; vid.onerror = resolve; setTimeout(resolve, 1800); });
    await vid.play().catch(() => {});
    return { vid, cleanup: () => { vid.pause(); vid.removeAttribute('src'); URL.revokeObjectURL(objUrl); } };
  } catch (_) { clearTimeout(timeoutId); return null; }
}

function renderPosterFallbackCanvas(card) {
  const item = card?._item;
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = (card?._theme || SALAM_BRAND_THEME).colors[0];
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center'; ctx.direction = 'rtl';
  ctx.fillStyle = '#fef3c7'; ctx.font = '700 44px Cairo, sans-serif';
  drawWrappedText(ctx, item?.openingHook || '', canvas.width / 2, 240, 940, 64, 2);
  const word = item?.type === 'quran' ? (card?.dataset?.currentSpokenWord || item?.spokenWords?.[0] || '') : (item?.text || '');
  ctx.fillStyle = '#ffd700'; ctx.font = item?.type === 'quran' ? '700 132px Amiri, serif' : '700 66px Amiri, serif';
  drawWrappedText(ctx, word, canvas.width / 2, 940, 960, 150, 3);
  ctx.fillStyle = '#dcfce7'; ctx.font = '700 42px Cairo, sans-serif';
  drawWrappedText(ctx, item?.closingHook || '', canvas.width / 2, 1680, 940, 58, 2);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

async function attachMergedAudioTrack(audioCtx, dest, item) {
  if (!audioCtx || !dest) return { attached: false, cleanup: () => {} };
  if (item?.type === 'wisdom') {
    const daf = createIslamicDafEngine(audioCtx, dest);
    return { attached: true, cleanup: () => daf.stop() };
  }
  for (const urls of item?.audioCandidates || []) {
    try {
      const decoded = await Promise.all(urls.map(async (url) => {
        try {
          const res = await fetch(url, { mode: 'cors' });
          if (!res.ok) return null;
          return await audioCtx.decodeAudioData(await res.arrayBuffer());
        } catch (_) { return null; }
      }));
      const buffers = decoded.filter(Boolean);
      if (!buffers.length) continue;
      let cursor = audioCtx.currentTime + 0.12;
      const sources = buffers.map((buffer) => {
        const src = audioCtx.createBufferSource();
        src.buffer = buffer; src.connect(dest); src.start(cursor);
        cursor += buffer.duration;
        return src;
      });
      return { attached: true, duration: cursor - audioCtx.currentTime, cleanup: () => sources.forEach(s => { try { s.stop(); } catch (_) {} }) };
    } catch (_) {}
  }
  throw new Error('تعذر تحميل التلاوة');
}

async function buildMergedReelVideoBlob(card, durationSec = SHARE_DURATION_SEC) {
  const item = card?._item;
  const videoUrl = card?.dataset?.previewUrl || '';
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (typeof MediaRecorder === 'undefined') return { blob: null, audioAttached: false, reason: 'no-mediarecorder' };

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') await audioCtx.resume().catch(() => {});
  const dest = audioCtx.createMediaStreamDestination();

  const safeVideo = await fetchCorsSafeVideoElement(videoUrl);
  const videoEl = safeVideo?.vid || null;
  let audioTrackInfo = { attached: false, cleanup: () => {} };
  try { audioTrackInfo = await attachMergedAudioTrack(audioCtx, dest, item); }
  catch (err) { safeVideo?.cleanup?.(); await audioCtx.close().catch(() => {}); throw err; }

  if (audioTrackInfo.duration) durationSec = Math.min(Math.max(durationSec, audioTrackInfo.duration), 75);

  const mimeType = ['video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m)) || '';
  const stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...(audioTrackInfo.attached ? dest.stream.getAudioTracks() : [])]);
  const rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  const chunks = [];
  rec.ondataavailable = (e) => { if (e.data?.size > 0) chunks.push(e.data); };
  const done = new Promise(r => { rec.onstop = () => r(new Blob(chunks, { type: rec.mimeType || mimeType || 'video/webm' })); });
  rec.start(500);

  const words = item?.spokenWords?.length ? item.spokenWords : String(item?.text || '').split(/\s+/).filter(Boolean);
  const startTime = performance.now();
  let rafId = null;
  const drawFrame = () => {
    const progress = Math.min(0.9999, ((performance.now() - startTime) / 1000) / durationSec);
    const colors = card?._theme?.colors || ['#0f2027', '#203a43'];
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, colors[0]); grad.addColorStop(1, colors[1]);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawCoverVideo(ctx, videoEl, canvas.width, canvas.height);
    ctx.textAlign = 'center'; ctx.direction = 'rtl';
    ctx.shadowColor = 'rgba(0,0,0,0.92)'; ctx.shadowBlur = 20;
    ctx.fillStyle = '#fef3c7'; ctx.font = '700 44px Cairo, sans-serif';
    drawWrappedText(ctx, item?.openingHook || '', canvas.width / 2, 230, 940, 64, 2);
    const activeWord = item?.type === 'quran' ? (words[getActiveWordIndexByProgress(words, progress)] || '') : (item?.text || '');
    ctx.fillStyle = '#ffd700'; ctx.font = item?.type === 'quran' ? '700 132px Amiri, serif' : '700 66px Amiri, serif';
    drawWrappedText(ctx, activeWord, canvas.width / 2, 940, 960, item?.type === 'quran' ? 160 : 96, item?.type === 'quran' ? 2 : 5);
    ctx.fillStyle = '#dcfce7'; ctx.font = '700 42px Cairo, sans-serif';
    drawWrappedText(ctx, item?.closingHook || '', canvas.width / 2, 1680, 940, 58, 2);
    ctx.shadowBlur = 0;
    rafId = requestAnimationFrame(drawFrame);
  };
  drawFrame();
  await new Promise(r => setTimeout(r, durationSec * 1000));
  cancelAnimationFrame(rafId);
  try { rec.stop(); } catch (_) {}
  audioTrackInfo.cleanup();
  safeVideo?.cleanup?.();
  await audioCtx.close().catch(() => {});
  const blob = await done;
  return { blob, audioAttached: audioTrackInfo.attached, reason: blob.size > 5000 ? 'ok' : 'empty-blob' };
}

async function prepareReelShare(card, mode = 'share') {
  const item = card?._item;
  if (!item || isRecording) return;
  shareTargetCard = card;
  isRecording = true;
  const shareText = buildFullCaption(item);
  try { await navigator.clipboard?.writeText(shareText); } catch (_) {}
  showToast('⏳ جاري تجهيز الفيديو...', (selectedDurationSec + 5) * 1000);

  let file = null, blobUrl = '', filename = `SalamReel_${Date.now()}.webm`, audioAttached = false;
  try {
    const merged = await buildMergedReelVideoBlob(card, selectedDurationSec);
    if (merged?.blob && merged.blob.size > 5000) {
      audioAttached = merged.audioAttached;
      const ext = (merged.blob.type || '').includes('mp4') ? 'mp4' : 'webm';
      filename = `SalamReel_${selectedDurationSec}s_${Date.now()}.${ext}`;
      file = new File([merged.blob], filename, { type: merged.blob.type || 'video/webm' });
      blobUrl = URL.createObjectURL(merged.blob);
    }
  } catch (_) {}

  if (!file) {
    const imgBlob = await renderPosterFallbackCanvas(card);
    if (imgBlob) {
      filename = `SalamReel_${Date.now()}.png`;
      file = new File([imgBlob], filename, { type: 'image/png' });
      blobUrl = URL.createObjectURL(imgBlob);
    }
  }

  if (pendingShareData?.url) URL.revokeObjectURL(pendingShareData.url);
  pendingShareData = { file, shareText, url: blobUrl, filename, audioAttached };
  isRecording = false;

  if (mode === 'download' && blobUrl) { triggerFileDownload(blobUrl, filename); return; }
  shareModal?.classList.remove('hidden');
}

function openHooksModal(card) {
  const item = card?._item;
  if (!item || !hooksModal) return;
  hooksModalCard = card;
  const openingPool = item.type === 'wisdom' ? WISDOM_OPENING_HOOKS : QURAN_OPENING_HOOKS;
  const closingPool = item.type === 'wisdom' ? WISDOM_CLOSING_HOOKS : QURAN_CLOSING_HOOKS;
  const renderList = (el, list, field) => {
    if (!el) return;
    el.innerHTML = '';
    list.forEach(hook => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hook-chip' + (item[field] === hook ? ' active' : '');
      btn.textContent = hook;
      btn.addEventListener('click', () => {
        item[field] = hook;
        const target = card.querySelector(field === 'openingHook' ? '.opening-hook' : '.closing-hook');
        if (target) target.textContent = hook;
        openHooksModal(card);
      });
      el.appendChild(btn);
    });
  };
  renderList(openingHooksList, openingPool, 'openingHook');
  renderList(closingHooksList, closingPool, 'closingHook');
  hooksModal.classList.remove('hidden');
}

function buildReciterSelectHtml(currentId) {
  return `<select class="reciter-select" aria-label="اختيار القارئ">
    <option value="auto"${currentId === 'auto' ? ' selected' : ''}>🎲 قارئ تلقائي (عشوائي)</option>
    ${RECITERS.map(r => `<option value="${r.id}"${currentId === r.id ? ' selected' : ''}>🎙️ ${r.name}</option>`).join('')}
  </select>`;
}
if (typeof window.releaseShareLocks !== 'function') {
  window.releaseShareLocks = function () {
    window.__shareLock = false;
    window.__isSharing = false;
  };
}
const releaseShareLocks = window.releaseShareLocks;

function createReelCard(item, theme, videoData) {
  const card = document.createElement('article');
  card.className = 'reel-card';
  card._item = item; card._theme = theme;
  card.dataset.previewUrl = videoData?.previewUrl || '';
  card.style.background = `linear-gradient(160deg, ${theme.colors[0]}, ${theme.colors[1]})`;

  const initialWord = item.type === 'quran' ? (item.spokenWords?.[0] || '') : '';
  card.innerHTML = `
    <video class="bg-video" muted loop playsinline preload="metadata"></video>
    <div class="bg-scrim"></div>
    <div class="reel-top-meta">
      <span class="reel-badge">${item.badge}</span>
      <span class="bg-counter">مشهد: ${theme.label} • ${selectedDurationSec}ث • Full HD</span>
    </div>
    <div class="reel-content">
      <p class="opening-hook">${item.openingHook}</p>
      ${item.type === 'quran' ? `<p class="live-spoken-word">${initialWord}</p>` : `<h2 class="reel-text" style="color:${item.palette?.color || '#fff'}">${item.text}</h2>`}
      <p class="reel-meta">${item.surahName}${item.reciterName ? ` • ${item.reciterName}` : ''}</p>
      ${item.type === 'quran' ? buildReciterSelectHtml(getSavedReciterMode()) : ''}
      <p class="closing-hook">${item.closingHook}</p>
    </div>
    <div class="reel-actions">
      <button type="button" class="btn-play">▶ تشغيل</button>
      <button type="button" class="btn-hooks">✦ هوكات</button>
      <button type="button" class="btn-share">↗ مشاركة</button>
      <button type="button" class="btn-download">⬇ حفظ</button>
    </div>
  `;

  card.querySelector('.reciter-select')?.addEventListener('change', (e) => applyReciterToCard(card, e.target.value));
  card.querySelector('.btn-play')?.addEventListener('click', () => {
    if (activeCard === card && activeAudio && !activeAudio.paused) stopActiveAudio();
    else { activeCard = card; loadAndPlayVideoElement(card); playReelAudio(item, card); }
  });
  card.querySelector('.btn-hooks')?.addEventListener('click', () => openHooksModal(card));

card.querySelector('.btn-share')?.addEventListener('click', () => {
  releaseShareLocks();
openShareModal(card);
});
card.querySelector('.btn-download')?.addEventListener('click', () => {
  releaseShareLocks();
  prepareReelShare(card, 'download');
});

  return card;
}


function setupIntersectionObserver() {
  if (reelObserver) reelObserver.disconnect();
  let lastAppendAt = 0;
  reelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const card = entry.target;
      const vid = card.querySelector('.bg-video');
      if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
        activeCard = card;
        loadAndPlayVideoElement(card);
      } else {
        vid?.pause();
        if (activeCard === card) stopActiveAudio();
      }
    });
    if (!reelsContainer || isLoadingMore) return;
    const nearBottom = reelsContainer.scrollHeight - reelsContainer.scrollTop <= reelsContainer.clientHeight * 2.2;
    if (nearBottom && Date.now() - lastAppendAt > 1500) { lastAppendAt = Date.now(); appendReels(2); }
  }, { threshold: [0.2, 0.65] });
}

async function appendReels(count = 4) {
  if (!reelsContainer || reelsContainer.classList.contains('hidden') || isLoadingMore) return;
  isLoadingMore = true;
  try {
    for (let i = 0; i < count; i++) {
      const theme = pickRandom(BG_THEMES);
      const [item, videoData] = await Promise.all([
        fetchItemByTab(currentTab),
        getPixabayVideo(theme)
      ]);
      const card = createReelCard(item, theme, videoData);
      if (!(card instanceof Node)) continue;

      reelsContainer.appendChild(card);
      reelObserver?.observe(card);
      if (i === 0 && reelsContainer.children.length === 1) {
        activeCard = card;
        loadAndPlayVideoElement(card);
      }
    }
  } finally {
    isLoadingMore = false;
  }
}

async function renderFeed(tab = currentTab) {
  currentTab = tab;
  stopActiveAudio();
  unloadAllBgVideos();
  if (!reelsContainer) return;
  reelsContainer.innerHTML = '';
  updateDurationUI();
  await appendReels(4);
}

function initControls() {
  tabsContainer?.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      tabsContainer.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b === btn));
      const postsStudio = document.getElementById('posts-studio');
      if (tab === 'posts' && postsStudio) {
        stopActiveAudio(); unloadAllBgVideos();
        reelsContainer?.classList.add('hidden');
        postsStudio.classList.remove('hidden');
        document.dispatchEvent(new CustomEvent('salam:posts-opened'));
      } else {
        postsStudio?.classList.add('hidden');
        reelsContainer?.classList.remove('hidden');
        renderFeed(tab);
      }
    });
  });

  durationBar?.querySelectorAll('.dur-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDurationSec = Number(btn.dataset.sec) || 30;
      updateDurationUI();
      showToast(`تم ضبط المدة على ${selectedDurationSec} ثانية`);
    });
  });

  btnCloseModal?.addEventListener('click', () => shareModal?.classList.add('hidden'));
  btnNativeShare?.addEventListener('click', async () => {
    if (!pendingShareData) return;
    const { file, shareText } = pendingShareData;
    try {
      if (file && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: 'استوديو سَلَامْ', text: shareText });
      else if (navigator.share) await navigator.share({ title: 'استوديو سَلَامْ', text: shareText });
    } catch (_) {}
  });
btnFallbackSave?.addEventListener('click', async () => {
  const hint = document.querySelector('#shareModalHint');
  if (pendingShareData?.url) {
    if (typeof triggerFileDownload === 'function') {
      triggerFileDownload(pendingShareData.url, pendingShareData.filename || 'quran-reel.mp4');
      if (typeof showToast === 'function') showToast('تم بدء تنزيل الفيديو بالصوت');
      return;
    }
  }
  const card = activeShareCard || pendingShareData?.card || null;
  if (typeof handleDownloadVideo === 'function') {
    await handleDownloadVideo(card, hint);
  } else if (typeof showToast === 'function') {
    showToast('⚠️ لا يوجد ملف جاهز بعد');
  }
});
  btnCloseHooks?.addEventListener('click', () => hooksModal?.classList.add('hidden'));
  btnCopyFullCaption?.addEventListener('click', async () => {
    if (!hooksModalCard?._item) return;
    try { await navigator.clipboard?.writeText(buildFullCaption(hooksModalCard._item)); } catch (_) {}
    showToast('✅ تم نسخ الكابشن كامل');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setupIntersectionObserver();
  initControls();
  updateDurationUI();
  renderFeed('quran');
});
/* === Salam Complete Patch: Plans, Infinite Posts, Audio & Share Guard === */
(() => {
  const FALLBACK_PLANS = [
    {
      tag: 'تدبر وخطط #1',
      text: 'اليوم 1: سورة ق بتدبر • اليوم 2: قصة يوسف • اليوم 3: عباد الرحمن • الأيام 4–10: ورد ثابت.',
      source: 'سَلَامْ',
      colors: ['#071526', '#163a5f']
    },
    {
      tag: 'تدبر وخطط #2',
      text: 'اقرأ بتأنٍ لا هذّاً، ودوّن أثر آية واحدة يومياً قبل النوم.',
      source: 'سَلَامْ',
      colors: ['#0b2e26', '#195446']
    }
  ];

  function releaseShareLocks() {
    try { isRecording = false; } catch (_) {}
    document
      .querySelectorAll('.reel-actions button.is-busy, .studio-btn.is-busy')
      .forEach((btn) => btn.classList.remove('is-busy'));
  }

  function getPlansPool() {
    if (Array.isArray(window.SALAM_PLANS_LIBRARY) && window.SALAM_PLANS_LIBRARY.length) {
      return window.SALAM_PLANS_LIBRARY;
    }
    return FALLBACK_PLANS;
  }

  window.salamSafeShare = async function salamSafeShare(payload = {}) {
    releaseShareLocks();
    const title = payload.title || 'سَلَامْ — تدبر وخطط';
    const text = (payload.text || '').trim();
    if (text) {
      try { await navigator.clipboard?.writeText(text); } catch (_) {}
    }

    try {
      if (payload.file && navigator.canShare && navigator.canShare({ files: [payload.file] })) {
        await navigator.share({ files: [payload.file], title, text });
        showToast('✅ تمت المشاركة');
        return true;
      }
    } catch (_) {}

    try {
      if (navigator.share) {
        await navigator.share({ title, text });
        showToast('✅ تمت المشاركة');
        return true;
      }
    } catch (_) {}

    if (typeof payload.fallbackDownload === 'function') {
      try { payload.fallbackDownload(); } catch (_) {}
    }
    showToast('📋 تم نسخ النص للمشاركة');
    return false;
  };

  // تحسين الانتقال السريع عند تعذر تحميل آية لتقليل السكتة
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('DOMContentLoaded', () => {
      releaseShareLocks();

      const plansBtn = document.querySelector('#category-tabs [data-tab="plans"], [data-tab="plans"]');
      if (plansBtn && !plansBtn.dataset.salamBound) {
        plansBtn.dataset.salamBound = '1';
        plansBtn.addEventListener('click', () => {
          releaseShareLocks();
          const pool = getPlansPool();
          const picked = pool[Math.floor(Math.random() * pool.length)];
          const studio = document.getElementById('posts-studio');
          if (studio) studio.classList.add('hidden');

          document.dispatchEvent(new CustomEvent('salam:plans-selected', {
            detail: { plans: pool, item: picked }
          }));

          if (reelsContainer && !reelsContainer.querySelector('[data-salam-plan-card]')) {
            const card = document.createElement('article');
            card.className = 'reel-card';
            card.dataset.salamPlanCard = '1';
            card._theme = { label: 'تدبر وخطط', colors: picked.colors || ['#071526', '#163a5f'] };
            card._item = {
              type: 'wisdom',
              badge: `✦ ${picked.tag || 'تدبر وخطط'} ✦`,
              openingHook: 'خطة عملية للثبات مع القرآن 🌿',
              closingHook: 'احفظها وابدأ اليوم 🔖',
              text: picked.text,
              surahName: picked.source || 'سَلَامْ',
              reciterName: 'دف إسلامي هادئ',
              audioCandidates: []
            };
            card.innerHTML = `
              <div class="bg-scrim"></div>
              <div class="reel-top-meta"><span class="reel-badge">${card._item.badge}</span></div>
              <div class="reel-content">
                <div class="reel-text">${card._item.text}</div>
                <div class="reel-meta">${card._item.surahName}</div>
              </div>
            `;
            reelsContainer.prepend(card);
            activeCard = card;
            playReelAudio(card._item, card);
          }
        });
      }

      if (btnNativeShare && !btnNativeShare.dataset.salamSafeBound) {
        btnNativeShare.dataset.salamSafeBound = '1';
        btnNativeShare.addEventListener('click', () => {
          if (!pendingShareData) return;
          window.salamSafeShare({
            file: pendingShareData.file,
            text: pendingShareData.shareText,
            fallbackDownload: () => {
              if (pendingShareData?.url) {
                triggerFileDownload(pendingShareData.url, pendingShareData.filename || 'SalamReel.webm');
              }
            }
          });
        });
      }
    });

    window.addEventListener('error', releaseShareLocks);
    window.addEventListener('unhandledrejection', releaseShareLocks);
  }
})();
let activeShareCard = null;

function ensureShareModal() {
  let modal = document.getElementById('sharePlatformModal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'sharePlatformModal';
  modal.className = 'share-modal hidden';
  modal.innerHTML = `
    <div class="share-modal-backdrop" data-close-share></div>
    <div class="share-modal-box" role="dialog" aria-label="اختيار منصة المشاركة">
      <div class="share-modal-header">
        <span>مشاركة الريلز</span>
        <button type="button" class="share-close-btn" data-close-share aria-label="إغلاق">✕</button>
      </div>
      <div class="share-modal-actions">
        <button type="button" class="share-opt-btn" data-platform="whatsapp">واتساب</button>
        <button type="button" class="share-opt-btn" data-platform="facebook">فيسبوك</button>
        <button type="button" class="share-opt-btn" data-platform="tiktok">تيك توك (نسخ + فتح)</button>
        <button type="button" class="share-opt-btn" data-platform="native">مشاركة الهاتف / ملف</button>
        <button type="button" class="share-opt-btn" data-platform="copy">نسخ النص والرابط</button>
      </div>
      <p class="share-modal-hint" id="shareModalHint"></p>
    </div>
  `;

  document.body.appendChild(modal);

  modal.addEventListener('click', async (e) => {
    if (e.target.matches('[data-close-share]')) {
      closeShareModal();
      return;
    }

 const downloadBtn = e.target.closest('#downloadShareVideoBtn, [data-share-action="download"]');
      if (downloadBtn) {
        const hint = modal.querySelector('#shareModalHint');
        await handleDownloadVideo(activeShareCard, hint);
        return;
      }

      const btn = e.target.closest('[data-platform]');
      if (!btn || !activeShareCard) return;

      const platform = btn.dataset.platform;
      await handlePlatformShare(platform, activeShareCard);
});
  return modal;
}

function openShareModal(card) {
  activeShareCard = card;
  const modal = ensureShareModal();
  const hint = modal.querySelector('#shareModalHint');
  if (hint) {
    hint.textContent = 'على الموبايل: «مشاركة الهاتف / ملف» هي الأنسب لو الملف جاهز. على تيك توك: بننسخ النص والرابط ونفتح الرفع.';
  }
  modal.classList.remove('hidden');
}

function closeShareModal() {
  const modal = document.getElementById('sharePlatformModal');
  if (modal) modal.classList.add('hidden');
  activeShareCard = null;
  if (typeof releaseShareLocks === 'function') {
    releaseShareLocks();
  }
}

async function handlePlatformShare(platform, card) {
  const item = card?._item || {};
  const shareUrl = window.location.href;
  const title = item.title || item.badge || 'سَلَامْ — ريلز وحِكم وبوستات';
  const bodyText = `${title}\n${item.text || item.translation || ''}`.trim();
  const fullShareText = `${bodyText}\n${shareUrl}`.trim();
  const hint = document.getElementById('shareModalHint');
try {
    const mp4File = typeof getPreparedShareFile === 'function'
      ? await getPreparedShareFile(card).catch(() => null)
      : null;

if (platform === 'native') {
      if (hint) hint.textContent = 'جاري تجهيز ملف MP4...';

      let mp4File = null;
      try {
        mp4File = typeof getPreparedShareFile === 'function'
          ? await getPreparedShareFile(card)
          : null;
      } catch (e) {
        if (hint) hint.textContent = 'تعذر تجهيز ملف MP4: ' + (e?.message || 'خطأ');
        return;
      }

      if (!mp4File) {
if (hint) hint.textContent = '\u0645\u0644\u0641 MP4 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u0627\u064B\u061B \u062C\u0631\u0651\u0628 \u062A\u0646\u0632\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0623\u0648\u0644\u0627\u064B.';
      return;
    }

    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [mp4File] }))) {
        await navigator.share({ title, text: bodyText, files: [mp4File] });
        closeShareModal();
        return;
      }
      if (hint) {
        hint.textContent = '\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0645\u0634\u0627\u0631\u0643\u0629 \u0645\u0644\u0641\u0627\u062A MP4 \u0645\u0628\u0627\u0634\u0631\u0629\u061B \u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062A\u0646\u0632\u064A\u0644.';
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      if (hint) {
        hint.textContent = '\u0641\u0634\u0644\u062A \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629: ' + (err?.message || err?.name || '\u062E\u0637\u0623');
      }
    }
    return;
    }
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(fullShareText)}`, '_blank', 'noopener,noreferrer');
      closeShareModal();
      return;
    }

    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank', 'noopener,noreferrer');
      closeShareModal();
      return;
    }
  

if (platform === 'tiktok') {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(fullShareText).catch(() => {});
      }
      window.open('https://www.tiktok.com/upload', '_blank', 'noopener,noreferrer');
      if (hint) {
        hint.textContent = 'لمشاركة فيديو كامل من الموبايل استخدم «مشاركة الهاتف / ملف».';
      }
      return;
    }

if (platform === 'copy') {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(fullShareText);
          if (hint) {
            hint.textContent = 'تم نسخ النص والرابط بنجاح.';
          }
          return;
        } catch {
          // fallback below
        }
      }
      const ta = document.createElement('textarea');
      ta.value = fullShareText;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(ta);
if (hint) {
        hint.textContent = copied
          ? '\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0646\u0635 \u0648\u0627\u0644\u0631\u0627\u0628\u0637 \u0628\u0646\u062C\u0627\u062D.'
          : '\u062A\u0639\u0630\u0631 \u0627\u0644\u0646\u0633\u062E \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B\u061B \u0627\u0646\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u0646 \u0634\u0631\u064A\u0637 \u0627\u0644\u0639\u0646\u0648\u0627\u0646.';
      }
      return;
    }
  } finally {
    if (typeof releaseShareLocks === 'function') {
      releaseShareLocks();
    }
  }
}