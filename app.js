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

const RECITER_STORAGE_KEY = 'quran_reels_reciter_v39';
const WISDOM_STORAGE_KEY = 'quran_reels_wisdom_v39';
const SHARE_DURATION_SEC = 15;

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
  { id: 'abdul-basit-muj', name: 'عبد الباسط عبد الصمد (مجود)', folders: ['Abdul_Basit_Mujawwad_128kbps', 'Abdul_Basit_Murattal_192kbps', 'Alafasy_128kbps'], region: 'مصر' },
  { id: 'abdul-basit-mur', name: 'عبد الباسط عبد الصمد (مرتل)', folders: ['Abdul_Basit_Murattal_192kbps', 'Alafasy_128kbps'], region: 'مصر' },
  { id: 'husary-mur', name: 'محمود خليل الحصري (مرتل)', folders: ['Husary_128kbps', 'Alafasy_128kbps'], region: 'مصر' },
  { id: 'husary-muj', name: 'محمود خليل الحصري (مجود)', folders: ['Husary_Mujawwad_128kbps', 'Husary_128kbps', 'Alafasy_128kbps'], region: 'مصر' },
  { id: 'minshawy-muj', name: 'محمد صديق المنشاوي (مجود)', folders: ['Minshawy_Mujawwad_192kbps', 'Minshawy_Murattal_128kbps', 'Alafasy_128kbps'], region: 'مصر' },
  { id: 'minshawy-mur', name: 'محمد صديق المنشاوي (مرتل)', folders: ['Minshawy_Murattal_128kbps', 'Alafasy_128kbps'], region: 'مصر' },
  { id: 'mustafa-ismail', name: 'مصطفى إسماعيل', folders: ['Mustafa_Ismail_48kbps', 'Husary_128kbps', 'Alafasy_128kbps'], region: 'مصر' }
];

const SALAM_BRAND_THEME = {
  label: 'هوية سَلَامْ الذهبية',
  query: 'dark blue geometric lights',
  colors: ['#061121', '#0f2744'],
  accent: '#d4af37',
  gridColor: 'rgba(212, 175, 55, 0.09)'
};

const BG_THEMES = [
  SALAM_BRAND_THEME,
  { label: 'شاطئ وأمواج', query: 'ocean waves beach shore', colors: ['#061121', '#0f2744'], accent: '#d4af37', gridColor: 'rgba(212, 175, 55, 0.08)' },
  { label: 'أفق وغيوم الغروب', query: 'sunset clouds horizon', colors: ['#061121', '#142c4c'], accent: '#d4af37', gridColor: 'rgba(212, 175, 55, 0.08)' },
  { label: 'مطر وأوراق شجر', query: 'rain drops leaves forest', colors: ['#061121', '#0d223d'], accent: '#d4af37', gridColor: 'rgba(212, 175, 55, 0.08)' },
  { label: 'نجوم الليل', query: 'night stars sky trees', colors: ['#050e1c', '#0f2744'], accent: '#d4af37', gridColor: 'rgba(212, 175, 55, 0.08)' },
  { label: 'نهر وشلال', query: 'river stream waterfall forest', colors: ['#061121', '#123254'], accent: '#d4af37', gridColor: 'rgba(212, 175, 55, 0.08)' }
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
  'شاركها بنية الصدقة الجارية 🤍',
  'اكتب «سبحان الله» في التعليقات 🌿',
  'أرسلها لمن تحب له الخير والطمأنينة ✨',
  'احفظ المقطع ليكون شاهداً لك لا عليك 📖',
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
  'احفظها لتعود إليها وقت الحاجة 🔖',
  'أرسلها لصديق يحتاج سماعها اليوم 🤍',
  'شاركنا رأيك في التعليقات 💬',
  'شاركها ليعمّ الأثر الطيب ✨'
];

const COMFORT_OPENERS = [
  'على مهلِك يا قلب..',
  'رسالة طبطبة ليك النهاردة:',
  'لو الدنيا ضاقت شوية، افتكر:',
  'كلمة لجبر الخاطر قبل ما تنام:',
  'مش كل تأخير حرمان، أحياناً:'
];

const COMFORT_CORES = [
  'اللي ربنا كاتبهولك أطيب بكتير من اللي فاتك',
  'خطوة صغيرة بصدق أحسن من وقفة خوف',
  'تعبك مش رايح هدر، واللي جاي أهدى وأجمل',
  'سَلّم أمرك للي يعلم وجعك قبل ما تتكلم',
  'الراحة بتيجي في الوقت اللي قلبك بيستعد له'
];

const COMFORT_CLOSERS = [
  'ربنا يجبر خاطرك جبراً يليق بك 🤍',
  'اطمئن.. تدبير الله ألطف مما تظن ✨',
  'خذ نفساً وكمّل طريقك بهدوء 🌿'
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
  { color: '#fef3c7' },
  { color: '#ffffff' },
  { color: '#fde68a' },
  { color: '#e0f2fe' },
  { color: '#dcfce7' }
];

let seenWisdomIndices = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(WISDOM_STORAGE_KEY) || '[]');
  seenWisdomIndices = new Set(Array.isArray(saved) ? saved : []);
} catch {}

const seenGeneratedComfort = new Set();

let currentTab = 'quran';
let selectedDurationSec = 15;
let videoPool = {};
let activeAudio = null;
let activeCard = null;
let activeAyahIdx = 0;
let highlightRafId = null;
let lastSpokenKey = '';
let isLoadingMore = false;
let isRecording = false;
let pendingShareData = null;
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
    if (badge && card._theme && card._item) {
      badge.textContent = `مشهد: ${card._theme.label} • ${SHARE_DURATION_SEC}ث • Full HD`;
    }
  });
}

function showToast(msg, duration = 2500) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._t);
  if (duration > 0) {
    toastEl._t = setTimeout(() => toastEl.classList.add('hidden'), duration);
  }
}

function pad3(n) { return String(n).padStart(3, '0'); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function getSavedReciterMode() {
  try { return localStorage.getItem(RECITER_STORAGE_KEY) || 'auto'; } catch { return 'auto'; }
}
function saveReciterMode(val) {
  try { localStorage.setItem(RECITER_STORAGE_KEY, val); } catch {}
}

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

function generateInfiniteComfortPost() {
  for (let attempt = 0; attempt < 25; attempt++) {
    const opener = pickRandom(COMFORT_OPENERS);
    const core = pickRandom(COMFORT_CORES);
    const closer = pickRandom(COMFORT_CLOSERS);
    const text = `${opener} ${core}. ${closer}`;
    if (!seenGeneratedComfort.has(text)) {
      seenGeneratedComfort.add(text);
      if (seenGeneratedComfort.size > 400) seenGeneratedComfort.clear();
      return {
        type: 'wisdom',
        badge: '✦ جبر خواطر • سَلَامْ ✦',
        openingHook: pickRandom(WISDOM_OPENING_HOOKS),
        closingHook: pickRandom(WISDOM_CLOSING_HOOKS),
        text,
        surahName: 'هوية سَلَامْ',
        reciterName: 'دف إسلامي هادئ',
        palette: { color: '#fef3c7' },
        theme: SALAM_BRAND_THEME,
        audioCandidates: []
      };
    }
  }
  return null;
}

function getNextWisdomItem() {
  const pool = getWisdomPool();
  const useInfiniteComfort = Math.random() < 0.65;

  if (useInfiniteComfort) {
    const comfortItem = generateInfiniteComfortPost();
    if (comfortItem) return comfortItem;
  }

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
  compressor.knee.setValueAtTime(18, ctx.currentTime);
  compressor.ratio.setValueAtTime(3.5, ctx.currentTime);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.95, ctx.currentTime);

  const delay = ctx.createDelay(0.4);
  delay.delayTime.setValueAtTime(0.18, ctx.currentTime);
  const delayFilter = ctx.createBiquadFilter();
  delayFilter.type = 'lowpass';
  delayFilter.frequency.setValueAtTime(750, ctx.currentTime);
  const delayFeedback = ctx.createGain();
  delayFeedback.gain.setValueAtTime(0.22, ctx.currentTime);
  const wetGain = ctx.createGain();
  wetGain.gain.setValueAtTime(0.26, ctx.currentTime);

  compressor.connect(masterGain);
  masterGain.connect(destination);
  masterGain.connect(delay);
  delay.connect(delayFilter);
  delayFilter.connect(delayFeedback);
  delayFeedback.connect(delay);
  delayFilter.connect(wetGain);
  wetGain.connect(destination);

  const noiseLen = Math.floor(ctx.sampleRate * 0.14);
  const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const ch = noiseBuf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.25));

  function hitDum(time, level = 1.0) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, time);
    osc.frequency.exponentialRampToValueAtTime(78, time + 0.085);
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
    bp.type = 'bandpass'; bp.frequency.setValueAtTime(720, time); bp.Q.setValueAtTime(1.6, time);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, time);
    ng.gain.linearRampToValueAtTime(0.36 * level, time + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    src.connect(bp); bp.connect(ng); ng.connect(compressor); src.start(time);
  }

  const pattern = [
    { kind: 'dum', level: 1.0 }, null, { kind: 'tak', level: 0.75 }, { kind: 'tak', level: 0.36 },
    { kind: 'dum', level: 0.88 }, { kind: 'dum', level: 0.56 }, { kind: 'tak', level: 0.82 }, { kind: 'tak', level: 0.32 }
  ];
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
        .map(h => ({
          previewUrl: h.videos?.medium?.url || h.videos?.small?.url || '',
          hdUrl: h.videos?.large?.url || h.videos?.medium?.url || h.videos?.small?.url || ''
        }))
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
      text: p.text || p.quote || '',
      surahName: p.source || 'استوديو سَلَامْ',
      reciterName: 'دف إسلامي هادئ',
      palette: pickRandom(WISDOM_PALETTES),
      theme: SALAM_BRAND_THEME,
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
    theme: SALAM_BRAND_THEME,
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
}

function playReelAudio(item, card) {
  stopActiveAudio();
  if (!item) return;
  if (item.type === 'wisdom') { startCalmAudio(); return; }
  const candidates = item.audioCandidates || [];
  if (!candidates.length) { startCalmAudio(); return; }

  let folderIdx = 0;
  activeAyahIdx = 0;
  const audio = new Audio();
  audio.preload = 'auto';
  activeAudio = audio;

  const playCurrent = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    const list = candidates[folderIdx] || [];
    if (!list.length) { startCalmAudio(); return; }
    const firstWord = item.ayahsData?.[activeAyahIdx]?.words?.[0];
    if (firstWord) setCardSpokenWord(card, firstWord, `${activeAyahIdx}:0`);
    audio.src = list[activeAyahIdx % list.length];
    audio.play().catch(() => {});
  };

  audio.onerror = () => {
    if (folderIdx + 1 < candidates.length) {
      folderIdx++;
      activeAyahIdx = 0;
      playCurrent();
    } else {
      stopActiveAudio();
      startCalmAudio();
    }
  };
  audio.onended = () => {
    const list = candidates[folderIdx] || [];
    activeAyahIdx = (activeAyahIdx + 1) % Math.max(1, list.length);
    playCurrent();
  };
  playCurrent();
  startWordHighlightLoop(card, item, audio);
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

  document.querySelectorAll('.reel-card .reciter-select').forEach(sel => {
    if (sel !== card.querySelector('.reciter-select')) sel.value = reciterId;
  });

  activeCard = card;
  card.classList.add('is-playing');
  loadAndPlayVideoElement(card);
  playReelAudio(item, card);
  showToast(`🎙️ القارئ: ${reciter.name}`);
}

function unloadVideoElement(vid) {
  if (!vid) return;
  vid.pause();
  if (vid.hasAttribute('src')) { vid.removeAttribute('src'); vid.load(); }
}

function loadAndPlayVideoElement(card) {
  const vid = card?.querySelector('.bg-video');
  const url = card?.dataset?.previewUrl;
  if (!vid || !url) return;
  if (vid.getAttribute('src') !== url) { vid.setAttribute('src', url); vid.load(); }
  vid.play().catch(() => {});
}

function unloadAllBgVideos() {
  document.querySelectorAll('.bg-video').forEach(unloadVideoElement);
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

async function copyTextSafely(text) {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) {
      return false;
    }
  }
}

function drawSalamNavyGridBackground(ctx, w, h, theme = SALAM_BRAND_THEME) {
  const colors = theme?.colors || SALAM_BRAND_THEME.colors;
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(1, colors[1]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const step = Math.max(48, Math.round(w / 12));
  ctx.save();
  ctx.strokeStyle = theme?.gridColor || SALAM_BRAND_THEME.gridColor;
  ctx.lineWidth = Math.max(1, w / 900);
  for (let x = 0; x <= w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const pad = Math.round(w * 0.055);
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = Math.max(2, w / 300);
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
  ctx.restore();
}

function drawCoverVideo(ctx, videoEl, w, h) {
  if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth || !videoEl.videoHeight) return false;
  const vw = videoEl.videoWidth;
  const vh = videoEl.videoHeight;
  const scale = Math.max(w / vw, h / vh);
  const sw = vw * scale;
  const sh = vh * scale;
  const dx = (w - sw) / 2;
  const dy = (h - sh) / 2;
  try {
    ctx.drawImage(videoEl, dx, dy, sw, sh);
    return true;
  } catch (_) {
    return false;
  }
}

function drawWrappedText(ctx, text, x, startY, maxWidth, lineHeight, maxLines = 4) {
  if (!text) return startY;
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth || !current) {
      current = test;
    } else {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);

  let y = startY;
  for (const line of lines) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

async function fetchCorsSafeVideoElement(url) {
  if (!url) return null;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(url, { mode: 'cors', signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return null;
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    const vid = document.createElement('video');
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.src = objUrl;
    await new Promise((resolve) => {
      vid.onloadeddata = resolve;
      vid.onerror = resolve;
      setTimeout(resolve, 1500);
    });
    await vid.play().catch(() => {});
    return { vid, cleanup: () => { vid.pause(); vid.removeAttribute('src'); URL.revokeObjectURL(objUrl); } };
  } catch (_) {
    clearTimeout(timeoutId);
    return null;
  }
}

function renderPosterFallbackCanvas(card) {
  const item = card?._item;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  drawSalamNavyGridBackground(ctx, canvas.width, canvas.height, card?._theme || SALAM_BRAND_THEME);

  ctx.textAlign = 'center';
  ctx.direction = 'rtl';
  ctx.fillStyle = '#fef3c7';
  ctx.font = '700 44px Cairo, sans-serif';
  drawWrappedText(ctx, item?.openingHook || '', canvas.width / 2, 240, 940, 64, 2);

  const word = item?.type === 'quran'
    ? (card?.dataset?.currentSpokenWord || item?.spokenWords?.[0] || '')
    : (item?.text || '');
  ctx.fillStyle = '#ffd700';
  ctx.font = item?.type === 'quran' ? '700 132px Amiri, serif' : '700 66px Amiri, serif';
  drawWrappedText(ctx, word, canvas.width / 2, 940, 960, 150, 3);

  ctx.fillStyle = '#e0f2fe';
  ctx.font = '600 38px Cairo, sans-serif';
  drawWrappedText(ctx, `${item?.surahName || ''}${item?.reciterName ? ` • ${item.reciterName}` : ''}`, canvas.width / 2, 1460, 940, 52, 2);

  ctx.fillStyle = '#dcfce7';
  ctx.font = '700 42px Cairo, sans-serif';
  drawWrappedText(ctx, item?.closingHook || '', canvas.width / 2, 1680, 940, 58, 2);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) return resolve(blob);
      try {
        const dataUrl = canvas.toDataURL('image/png');
        fetch(dataUrl).then(r => r.blob()).then(resolve).catch(() => resolve(null));
      } catch (_) {
        resolve(null);
      }
    }, 'image/png');
  });
}

async function attachMergedAudioTrack(audioCtx, dest, item) {
  const attachDaf = () => {
    try {
      const daf = createIslamicDafEngine(audioCtx, dest);
      return { attached: true, cleanup: () => daf.stop() };
    } catch (_) {
      return { attached: false, cleanup: () => {} };
    }
  };

  if (!audioCtx || !dest) return { attached: false, cleanup: () => {} };
  if (item?.type === 'wisdom') return attachDaf();

  const candidates = (item?.audioCandidates || []).flat().filter(Boolean);
  if (!candidates.length) return attachDaf();

  for (const audioSrc of candidates) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch(audioSrc, { mode: 'cors', signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) continue;

      const arrBuf = await res.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arrBuf);
      const src = audioCtx.createBufferSource();
      src.buffer = decoded;
      src.loop = true;
      src.connect(dest);
      src.start(0);

      return {
        attached: true,
        cleanup: () => {
          try { src.stop(); } catch (_) {}
          try { src.disconnect(); } catch (_) {}
        }
      };
    } catch (_) {
      clearTimeout(timer);
    }
  }

  return attachDaf();
}

async function tryTranscodeToMp4(blob) {
  if (typeof window.transcodeWebmToMp4 === 'function') {
    try {
      const mp4Blob = await window.transcodeWebmToMp4(blob);
      if (mp4Blob && mp4Blob.size > 5000) {
        return { blob: mp4Blob, mime: 'video/mp4', ext: 'mp4', converted: true };
      }
    } catch (_) {}
  }
  return { blob, mime: blob.type || 'video/webm', ext: 'webm', converted: false };
}

async function buildMergedReelVideoBlob(card, durationSec = SHARE_DURATION_SEC) {
  const item = card?._item;
  const videoUrl = card?.dataset?.previewUrl || item?.videoUrl || '';
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  if (typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
    return { blob: null, audioAttached: false, reason: 'no-mediarecorder' };
  }

  const safeVideo = await fetchCorsSafeVideoElement(videoUrl);
  const videoEl = safeVideo?.vid || card?.querySelector('video.bg-video');

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let dest = null;
  let audioTrackInfo = { attached: false, cleanup: () => {} };

  try {
    audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') {
      try { await audioCtx.resume(); } catch (_) {}
    }
    dest = audioCtx.createMediaStreamDestination();
    audioTrackInfo = await attachMergedAudioTrack(audioCtx, dest, item);
  } catch (_) {
    audioTrackInfo = { attached: false, cleanup: () => {} };
  }

  const canvasStream = canvas.captureStream(30);
  const mimeCandidates = [
    'video/webm;codecs=vp8,opus',
    'video/webm;codecs=vp9,opus',
    'video/webm'
  ];
  const mimeType = mimeCandidates.find(m => MediaRecorder.isTypeSupported(m)) || '';

  const startRecorderWithTracks = (tracks) => {
    const stream = new MediaStream(tracks);
    let rec;
    try {
      rec = mimeType
        ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4500000 })
        : new MediaRecorder(stream);
    } catch (_) {
      rec = new MediaRecorder(stream);
    }
    const localChunks = [];
    rec.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) localChunks.push(e.data);
    };
    const done = new Promise((resolve) => {
      rec.onstop = () => {
        const type = rec.mimeType || mimeType || 'video/webm';
        resolve(new Blob(localChunks, { type }));
      };
    });
    rec.start(500);
    return { rec, done, localChunks };
  };

  let session;
  const audioTracks = audioTrackInfo.attached && dest ? dest.stream.getAudioTracks() : [];
  try {
    session = startRecorderWithTracks([...canvasStream.getVideoTracks(), ...audioTracks]);
  } catch (_) {
    try {
      session = startRecorderWithTracks([...canvasStream.getVideoTracks()]);
      audioTrackInfo.attached = false;
    } catch (_) {
      audioTrackInfo.cleanup();
      safeVideo?.cleanup?.();
      try { await audioCtx?.close(); } catch (_) {}
      return { blob: null, audioAttached: false, reason: 'recorder-start-failed' };
    }
  }

  const words = item?.spokenWords?.length
    ? item.spokenWords
    : String(item?.text || '').split(/\s+/).filter(Boolean);

  const startTime = performance.now();
  let rafId = null;

  const drawFrame = () => {
    const elapsedSec = (performance.now() - startTime) / 1000;
    const progress = Math.min(0.9999, elapsedSec / durationSec);

    drawSalamNavyGridBackground(ctx, canvas.width, canvas.height, card?._theme || SALAM_BRAND_THEME);

    const drewVideo = drawCoverVideo(ctx, videoEl, canvas.width, canvas.height);

    const scrim = ctx.createLinearGradient(0, 0, 0, canvas.height);
    scrim.addColorStop(0, drewVideo ? 'rgba(6,17,33,0.52)' : 'rgba(6,17,33,0.22)');
    scrim.addColorStop(0.5, drewVideo ? 'rgba(6,17,33,0.28)' : 'rgba(6,17,33,0.10)');
    scrim.addColorStop(1, drewVideo ? 'rgba(6,17,33,0.62)' : 'rgba(6,17,33,0.28)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = 'center';
    ctx.direction = 'rtl';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 4;

    ctx.fillStyle = '#fef3c7';
    ctx.font = '700 44px Cairo, sans-serif';
    drawWrappedText(ctx, item?.openingHook || '', canvas.width / 2, 230, 940, 64, 2);

    const activeWord = item?.type === 'quran'
      ? (words[getActiveWordIndexByProgress(words, progress)] || '')
      : (item?.text || '');

    ctx.fillStyle = '#ffd700';
    ctx.font = item?.type === 'quran' ? '700 132px Amiri, serif' : '700 66px Amiri, serif';
    drawWrappedText(ctx, activeWord, canvas.width / 2, 940, 960, item?.type === 'quran' ? 160 : 96, item?.type === 'quran' ? 2 : 5);

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '600 38px Cairo, sans-serif';
    const metaText = `${item?.surahName || ''}${item?.reciterName ? ` • ${item.reciterName}` : ''}`;
    drawWrappedText(ctx, metaText, canvas.width / 2, 1460, 940, 52, 2);

    ctx.fillStyle = '#dcfce7';
    ctx.font = '700 42px Cairo, sans-serif';
    drawWrappedText(ctx, item?.closingHook || '', canvas.width / 2, 1680, 940, 58, 2);

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    rafId = requestAnimationFrame(drawFrame);
  };

  drawFrame();
  await new Promise((r) => setTimeout(r, durationSec * 1000));

  cancelAnimationFrame(rafId);
  try { session.rec.requestData(); } catch (_) {}
  try { session.rec.stop(); } catch (_) {}
  audioTrackInfo.cleanup();
  safeVideo?.cleanup?.();
  try { await audioCtx?.close(); } catch (_) {}

  const blob = await Promise.race([
    session.done,
    new Promise((r) => setTimeout(() => r(new Blob(session.localChunks, { type: 'video/webm' })), 2500))
  ]);

  if (!blob || blob.size <= 5000) {
    return { blob: null, audioAttached: false, reason: 'empty-blob' };
  }

  const transcoded = await tryTranscodeToMp4(blob);
  return {
    blob: transcoded.blob,
    mime: transcoded.mime,
    ext: transcoded.ext,
    convertedToMp4: transcoded.converted,
    audioAttached: audioTrackInfo.attached,
    reason: 'ok'
  };
}

async function prepareReelShare(card, mode = 'share') {
  const item = card?._item;
  if (!item) return;
  if (isRecording) {
    showToast('⏳ جاري التجهيز حالياً، انتظر ثوانٍ...');
    return;
  }

  isRecording = true;
  const shareBtn = card.querySelector('.btn-share');
  const dlBtn = card.querySelector('.btn-download');
  shareBtn?.classList.add('is-busy');
  dlBtn?.classList.add('is-busy');

  const shareText = buildFullCaption(item);
  await copyTextSafely(shareText);
  showToast('⏳ جاري تجهيز الملف للمشاركة (نسخنا الكابشن)...', 16000);

  let file = null;
  let blobUrl = '';
  let filename = `SalamReel_${Date.now()}.webm`;
  let audioAttached = false;
  let convertedToMp4 = false;
  let reason = 'init';

  try {
    const merged = await buildMergedReelVideoBlob(card, SHARE_DURATION_SEC);
    reason = merged?.reason || 'unknown';
    if (merged?.blob && merged.blob.size > 5000) {
      audioAttached = Boolean(merged.audioAttached);
      convertedToMp4 = Boolean(merged.convertedToMp4);
      const mime = merged.mime || merged.blob.type || 'video/webm';
      const ext = merged.ext || (mime.includes('mp4') ? 'mp4' : 'webm');
      filename = `SalamReel_15s_${Date.now()}.${ext}`;
      file = new File([merged.blob], filename, { type: mime });
      blobUrl = URL.createObjectURL(merged.blob);
    }
  } catch (err) {
    reason = err?.name || 'merge-error';
  }

  if (!file) {
    try {
      const imgBlob = await renderPosterFallbackCanvas(card);
      if (imgBlob && imgBlob.size > 500) {
        filename = `SalamReel_${Date.now()}.png`;
        file = new File([imgBlob], filename, { type: 'image/png' });
        blobUrl = URL.createObjectURL(imgBlob);
      }
    } catch (_) {}
  }

  if (pendingShareData?.url) {
    URL.revokeObjectURL(pendingShareData.url);
  }
  pendingShareData = { file, shareText, url: blobUrl, filename, audioAttached, convertedToMp4, reason };

  isRecording = false;
  shareBtn?.classList.remove('is-busy');
  dlBtn?.classList.remove('is-busy');

  if (mode === 'download') {
    if (blobUrl) {
      triggerFileDownload(blobUrl, filename);
    } else {
      const txtBlob = new Blob([shareText], { type: 'text/plain;charset=utf-8' });
      const txtUrl = URL.createObjectURL(txtBlob);
      triggerFileDownload(txtUrl, `SalamReel_${Date.now()}.txt`);
      setTimeout(() => URL.revokeObjectURL(txtUrl), 5000);
    }
    return;
  }

  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'استوديو سَلَامْ', text: shareText });
      showToast(convertedToMp4 ? '✅ تمت مشاركة MP4' : '✅ تمت المشاركة بالملف');
      return;
    } catch (err) {
      if (err?.name === 'AbortError') {
        showToast('تم إلغاء المشاركة');
        return;
      }
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({ title: 'استوديو سَلَامْ', text: shareText });
      showToast('✅ تمت مشاركة النص (والملف جاهز للحفظ من النافذة)');
      return;
    } catch (_) {}
  }

  if (shareModal) {
    shareModal.classList.remove('hidden');
  } else if (blobUrl) {
    triggerFileDownload(blobUrl, filename);
  }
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
        showToast('تم تحديث الهوك');
      });
      el.appendChild(btn);
    });
  };

  renderList(openingHooksList, openingPool, 'openingHook');
  renderList(closingHooksList, closingPool, 'closingHook');
  hooksModal.classList.remove('hidden');
}

function buildReciterSelectHtml(currentId) {
  const options = [
    `<option value="auto"${currentId === 'auto' ? ' selected' : ''}>🎲 قارئ تلقائي (عشوائي)</option>`,
    ...RECITERS.map(r => `<option value="${r.id}"${currentId === r.id ? ' selected' : ''}>🎙️ ${r.name}</option>`)
  ].join('');
  return `<select class="reciter-select" aria-label="اختيار القارئ">${options}</select>`;
}

function createReelCard(item, theme, videoData) {
  const card = document.createElement('article');
  card.className = 'reel-card';
  card._item = item;
  card._theme = theme || SALAM_BRAND_THEME;
  card.dataset.previewUrl = videoData?.previewUrl || '';
  card.style.background = 'linear-gradient(160deg, #061121, #0f2744)';

  const textColor = item.palette?.color || '#fef3c7';
  const initialWord = item.type === 'quran' ? (item.spokenWords?.[0] || '') : '';
  const savedMode = getSavedReciterMode();

  const centerBlockHtml = item.type === 'quran'
    ? `<p class="live-spoken-word" aria-live="polite">${initialWord}</p>`
    : `<h2 class="reel-text" style="color:${textColor}">${item.text}</h2>`;

  const reciterSelectHtml = item.type === 'quran' ? buildReciterSelectHtml(savedMode) : '';

  card.innerHTML = `
    <video class="bg-video" muted loop playsinline preload="metadata"></video>
    <div class="bg-scrim"></div>
    <div class="reel-top-meta">
      <span class="reel-badge">${item.badge}</span>
      <span class="bg-counter">مشهد: ${(theme || SALAM_BRAND_THEME).label} • ${SHARE_DURATION_SEC}ث • Full HD</span>
    </div>
    <div class="reel-content">
      <p class="opening-hook">${item.openingHook}</p>
      ${centerBlockHtml}
      <p class="reel-meta">${item.surahName}${item.reciterName ? ` • ${item.reciterName}` : ''}</p>
      ${reciterSelectHtml}
      <p class="closing-hook">${item.closingHook}</p>
    </div>
    <div class="reel-actions">
      <button type="button" class="btn-play" title="تشغيل/إيقاف">▶ تشغيل</button>
      <button type="button" class="btn-hooks" title="تغيير الهوكات">✦ هوكات</button>
      <button type="button" class="btn-share" title="مشاركة الفيديو">↗ مشاركة</button>
      <button type="button" class="btn-download" title="تحميل الفيديو">⬇ حفظ</button>
    </div>
  `;

  card.querySelector('.reciter-select')?.addEventListener('change', (e) => {
    applyReciterToCard(card, e.target.value);
  });

  card.querySelector('.btn-play')?.addEventListener('click', () => {
    if (activeCard === card && activeAudio && !activeAudio.paused) {
      stopActiveAudio();
      card.classList.remove('is-playing');
    } else {
      document.querySelectorAll('.reel-card.is-playing').forEach(c => c.classList.remove('is-playing'));
      activeCard = card;
      card.classList.add('is-playing');
      loadAndPlayVideoElement(card);
      playReelAudio(item, card);
    }
  });

  card.querySelector('.btn-hooks')?.addEventListener('click', () => openHooksModal(card));
  card.querySelector('.btn-share')?.addEventListener('click', () => prepareReelShare(card, 'share'));
  card.querySelector('.btn-download')?.addEventListener('click', () => prepareReelShare(card, 'download'));

  return card;
}

function setupIntersectionObserver() {
  if (reelObserver) reelObserver.disconnect();
  reelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const card = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
        activeCard = card;
        loadAndPlayVideoElement(card);
      } else {
        unloadVideoElement(card.querySelector('.bg-video'));
        if (activeCard === card) stopActiveAudio();
      }
    });

    const cards = [...document.querySelectorAll('.reel-card')];
    const lastCard = cards[cards.length - 1];
    if (lastCard && lastCard.getBoundingClientRect().top < window.innerHeight * 1.6) {
      appendReels(3);
    }
  }, { threshold: [0.2, 0.65] });
}

async function appendReels(count = 4) {
  if (!reelsContainer || isLoadingMore) return;
  isLoadingMore = true;
  try {
    for (let i = 0; i < count; i++) {
      const theme = pickRandom(BG_THEMES);
      const [item, videoData] = await Promise.all([
        fetchItemByTab(currentTab),
        getPixabayVideo(theme)
      ]);
      const card = createReelCard(item, theme, videoData);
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
        reelsContainer?.classList.add('hidden');
        postsStudio.classList.remove('hidden');
      } else {
        postsStudio?.classList.add('hidden');
        reelsContainer?.classList.remove('hidden');
        renderFeed(tab);
      }
    });
  });

  durationBar?.querySelectorAll('.dur-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDurationSec = Number(btn.dataset.sec) || 15;
      updateDurationUI();
      showToast(`تم ضبط المدة على ${selectedDurationSec} ثانية`);
    });
  });

  btnCloseModal?.addEventListener('click', () => shareModal?.classList.add('hidden'));

  btnNativeShare?.addEventListener('click', async () => {
    if (!pendingShareData) {
      showToast('⚠️ اضغط مشاركة على الكارت الأول لتجهيز الملف');
      return;
    }
    const { file, shareText, audioAttached, convertedToMp4 } = pendingShareData;
    try {
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'استوديو سَلَامْ', text: shareText });
        showToast(convertedToMp4 ? '✅ تمت مشاركة MP4' : (audioAttached ? '✅ تمت المشاركة بالصوت' : '✅ تمت المشاركة'));
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: 'استوديو سَلَامْ', text: shareText });
        showToast('✅ تمت مشاركة النص (والكابشن منسوخ)');
        return;
      }
      await copyTextSafely(shareText);
      showToast('📋 تم نسخ الكابشن؛ استخدم زر الحفظ لتنزيل الملف');
    } catch (err) {
      if (err?.name !== 'AbortError') {
        await copyTextSafely(shareText);
        showToast('⚠️ تعذرت المشاركة المباشرة؛ تم نسخ الكابشن');
      }
    }
  });

  btnFallbackSave?.addEventListener('click', async () => {
    if (!pendingShareData) {
      showToast('⚠️ لا يوجد ملف جاهز بعد، اضغط مشاركة أولاً');
      return;
    }

    if (pendingShareData.url) {
      triggerFileDownload(pendingShareData.url, pendingShareData.filename || `SalamReel_15s_${Date.now()}.webm`);
      return;
    }

    try {
      const targetCard = hooksModalCard || activeCard || document.querySelector('.reel-card');
      if (targetCard) {
        const imgBlob = await renderPosterFallbackCanvas(targetCard);
        if (imgBlob && imgBlob.size > 500) {
          const url = URL.createObjectURL(imgBlob);
          triggerFileDownload(url, `SalamReel_${Date.now()}.png`);
          setTimeout(() => URL.revokeObjectURL(url), 5000);
          return;
        }
      }
    } catch (_) {}

    const caption = pendingShareData.shareText || '';
    if (caption) {
      await copyTextSafely(caption);
      const txtBlob = new Blob([caption], { type: 'text/plain;charset=utf-8' });
      const txtUrl = URL.createObjectURL(txtBlob);
      triggerFileDownload(txtUrl, `SalamReel_${Date.now()}.txt`);
      setTimeout(() => URL.revokeObjectURL(txtUrl), 5000);
      return;
    }

    showToast('⚠️ تعذّر إنشاء الملف على هذا المتصفح');
  });

  btnCloseHooks?.addEventListener('click', () => hooksModal?.classList.add('hidden'));
  btnCopyFullCaption?.addEventListener('click', async () => {
    if (!hooksModalCard?._item) return;
    const caption = buildFullCaption(hooksModalCard._item);
    await copyTextSafely(caption);
    showToast('✅ تم نسخ الكابشن كامل');
  });
}

window.addEventListener('DOMContentLoaded', () => {
  setupIntersectionObserver();
  initControls();
  updateDurationUI();
  renderFeed('quran');
});