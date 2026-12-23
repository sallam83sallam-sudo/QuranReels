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

const RECITER_STORAGE_KEY = 'quran_reels_reciter_v28';
const WISDOM_STORAGE_KEY = 'quran_reels_wisdom_v28';

// 1. القراء المضمونون 100% على EveryAyah
const RECITERS = [
  { id: 'alafasy', name: 'مشاري راشد العفاسي', folders: ['Alafasy_128kbps'], region: 'الخليج' },
  { id: 'maher-muaiqly', name: 'ماهر المعيقلي', folders: ['MaherAlMuaiqly128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'yasser-dussary', name: 'ياسر الدوسري', folders: ['Yasser_Ad-Dussary_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'nasser-qatami', name: 'ناصر القطامي', folders: ['Nasser_Alqatami_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'saad-ghamdi', name: 'سعد الغامدي', folders: ['Ghamadi_40kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'fares-abbad', name: 'فارس عباد', folders: ['Fares_Abbad_64kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'muhammad-ayyoub', name: 'محمد أيوب', folders: ['Muhammad_Ayyoub_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'sudais', name: 'عبد الرحمن السديس', folders: ['Abdurrahmaan_As-Sudais_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'shuraym', name: 'سعود الشريم', folders: ['Saood_ash-Shuraym_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'ahmed-ajmi', name: 'أحمد العجمي', folders: ['Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'hani-rifai', name: 'هاني الرفاعي', folders: ['Hani_Rifai_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'salah-budair', name: 'صلاح البدير', folders: ['Salah_Al_Budair_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'ibrahim-akhdar', name: 'إبراهيم الأخضر', folders: ['Ibrahim_Akhdar_32kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'abdul-basit-muj', name: 'عبد الباسط عبد الصمد (مجود)', folders: ['Abdul_Basit_Mujawwad_128kbps', 'Abdul_Basit_Murattal_192kbps'], region: 'مصر' },
  { id: 'abdul-basit-mur', name: 'عبد الباسط عبد الصمد (مرتل)', folders: ['Abdul_Basit_Murattal_192kbps'], region: 'مصر' },
  { id: 'husary-mur', name: 'محمود خليل الحصري (مرتل)', folders: ['Husary_128kbps'], region: 'مصر' },
  { id: 'husary-muj', name: 'محمود خليل الحصري (مجود)', folders: ['Husary_Mujawwad_128kbps', 'Husary_128kbps'], region: 'مصر' },
  { id: 'minshawy-muj', name: 'محمد صديق المنشاوي (مجود)', folders: ['Minshawy_Mujawwad_192kbps', 'Minshawy_Murattal_128kbps'], region: 'مصر' },
  { id: 'minshawy-mur', name: 'محمد صديق المنشاوي (مرتل)', folders: ['Minshawy_Murattal_128kbps'], region: 'مصر' },
  { id: 'mustafa-ismail', name: 'مصطفى إسماعيل', folders: ['Mustafa_Ismail_48kbps', 'Husary_128kbps'], region: 'مصر' }
];

// 2. خلفيات طبيعة من مستوى العين فقط (مع استبعاد تام للتصوير الجوي Bird's-eye / Drone)
const BG_THEMES = [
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

// 3. الهوكات الافتتاحية والختامية الثابتة والقابلة للنسخ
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

// 4. جميع سور القرآن الكريم (114 سورة)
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
  { color: '#ffffff' },
  { color: '#fef3c7' },
  { color: '#e0f2fe' },
  { color: '#dcfce7' },
  { color: '#fde68a' }
];

const SOFT_CHORDS = [
  [174.61, 220.0, 261.63],
  [164.81, 196.0, 246.94],
  [146.83, 174.61, 220.0],
  [130.81, 196.0, 261.63]
];

let seenWisdomIndices = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(WISDOM_STORAGE_KEY) || '[]');
  seenWisdomIndices = new Set(Array.isArray(saved) ? saved : []);
} catch {}

let currentTab = 'quran';
let selectedDurationSec = 15; // آيات: 15-60ث | حِكم: 30-60ث تلقائياً
let videoPool = {};
let activeAudio = null;
let activeCard = null;
let activeAyahIdx = 0;
let highlightRafId = null;
let lastHighlightedEl = null;
let isLoadingMore = false;
let isRecording = false;
let pendingShareData = null;
let hooksModalCard = null;

let ambientCtx = null;
let ambientTimer = null;

function getWisdomPool() {
  return Array.isArray(window.WISDOM_LIBRARY) && window.WISDOM_LIBRARY.length
    ? window.WISDOM_LIBRARY
    : DEFAULT_WISDOMS;
}

function getEffectiveDurationSec(type = currentTab) {
  if (type === 'wisdom') return Math.max(30, Math.min(60, selectedDurationSec));
  return selectedDurationSec;
}

function updateDurationUI() {
  const isWisdom = currentTab === 'wisdom';
  if (isWisdom && selectedDurationSec < 30) selectedDurationSec = 30;

  durationBar.querySelectorAll('.dur-btn').forEach(btn => {
    const sec = Number(btn.dataset.sec);
    const hide15 = isWisdom && sec < 30;
    btn.classList.toggle('hidden', hide15);
    btn.classList.toggle('active', sec === selectedDurationSec);
  });

  document.querySelectorAll('.reel-card').forEach(card => {
    const badge = card.querySelector('.bg-counter');
    if (badge && card._theme && card._item) {
      badge.textContent = `مشهد: ${card._theme.label} • ${getEffectiveDurationSec(card._item.type)}ث • Full HD`;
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

function pad3(n) {
  return String(n).padStart(3, '0');
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getSavedReciterMode() {
  try { return localStorage.getItem(RECITER_STORAGE_KEY) || 'auto'; } catch { return 'auto'; }
}

function saveReciterMode(val) {
  try { localStorage.setItem(RECITER_STORAGE_KEY, val); } catch {}
}

function stripDiacritics(str) {
  return str.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '');
}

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
  if (!words?.length) return -1;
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
  if (totalVerses <= 6) {
    return { surah, start: 1, end: totalVerses, name: `سُورَةُ ${name}`, fullSurah: true };
  }
  const span = Math.min(3, totalVerses);
  const start = Math.floor(Math.random() * (totalVerses - span + 1)) + 1;
  return { surah, start, end: start + span - 1, name: `سُورَةُ ${name}`, fullSurah: false };
}

function getNextWisdomItem() {
  const pool = getWisdomPool();
  if (seenWisdomIndices.size >= pool.length) seenWisdomIndices.clear();

  const remaining = [];
  for (let i = 0; i < pool.length; i++) {
    if (!seenWisdomIndices.has(i)) remaining.push(i);
  }
  const idx = pickRandom(remaining);
  seenWisdomIndices.add(idx);
  try { localStorage.setItem(WISDOM_STORAGE_KEY, JSON.stringify([...seenWisdomIndices])); } catch {}

  const w = pool[idx];
  const palette = WISDOM_PALETTES[idx % WISDOM_PALETTES.length];
  return {
    type: 'wisdom',
    badge: `✦ ${w.tag} ✦`,
    openingHook: pickRandom(WISDOM_OPENING_HOOKS),
    closingHook: pickRandom(WISDOM_CLOSING_HOOKS),
    text: w.text,
    surahName: w.source,
    reciterName: 'موسيقى هادئة',
    palette,
    audioCandidates: []
  };
}

function playWarmPad(ctx, dest, time, chord) {
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(420, time);
  filter.connect(dest);

  chord.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(i === 0 ? 0.06 : 0.035, time + 1.4);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 4.4);
    osc.connect(gain);
    gain.connect(filter);
    osc.start(time);
    osc.stop(time + 4.5);
  });
}

function startCalmAudio() {
  stopCalmAudio();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ambientCtx = new AudioCtx();
    if (ambientCtx.state === 'suspended') ambientCtx.resume().catch(() => {});
    let step = 0;
    const tick = () => {
      if (!ambientCtx) return;
      playWarmPad(ambientCtx, ambientCtx.destination, ambientCtx.currentTime, SOFT_CHORDS[step % SOFT_CHORDS.length]);
      step++;
    };
    tick();
    ambientTimer = setInterval(tick, 4000);
  } catch {}
}

function stopCalmAudio() {
  if (ambientTimer) { clearInterval(ambientTimer); ambientTimer = null; }
  if (ambientCtx) { ambientCtx.close().catch(() => {}); ambientCtx = null; }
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
          previewUrl: h.videos?.small?.url || h.videos?.medium?.url || '',
          hdUrl: h.videos?.large?.url || h.videos?.medium?.url || h.videos?.small?.url || ''
        }))
        .filter(v => v.previewUrl);
    } catch {
      videoPool[theme.query] = [];
    }
  }
  const list = videoPool[theme.query];
  return list.length ? pickRandom(list) : null;
}

async function fetchItemByTab(tab) {
  if (tab === 'wisdom') return getNextWisdomItem();

  const clip = pickRandomSurahClip();
  const savedMode = getSavedReciterMode();
  const reciter = savedMode === 'auto'
    ? pickRandom(RECITERS)
    : (RECITERS.find(r => r.id === savedMode) || RECITERS[0]);

  const ayahNumbers = [];
  for (let a = clip.start; a <= clip.end; a++) ayahNumbers.push(a);

  const ayahsRaw = await Promise.all(
    ayahNumbers.map(async (a) => {
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
        const json = await res.json();
        return json?.data?.text || null;
      } catch {
        return null;
      }
    })
  );

  const validAyahs = ayahsRaw.filter(Boolean);
  const finalAyahs = validAyahs.length ? validAyahs : ['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ'];
  const ayahsData = finalAyahs.map(t => ({ text: t, words: t.trim().split(/\s+/) }));

  return {
    type: 'quran',
    badge: '﴿ وَذَكِّرْ ﴾',
    openingHook: pickRandom(QURAN_OPENING_HOOKS),
    closingHook: pickRandom(QURAN_CLOSING_HOOKS),
    text: `﴿ ${finalAyahs.join(' ۝ ')} ﴾`,
    ayahsData,
    surahName: `${clip.name} • ${clip.fullSurah ? 'سورة كاملة' : `آيات ${clip.start}-${clip.end}`}`,
    reciterName: reciter.name,
    audioCandidates: buildQuranAudioCandidates(clip, reciter),
    _clip: clip,
    _reciter: reciter
  };
}

function clearWordHighlight() {
  if (highlightRafId) {
    cancelAnimationFrame(highlightRafId);
    highlightRafId = null;
  }
  if (lastHighlightedEl) {
    lastHighlightedEl.classList.remove('active-word');
    lastHighlightedEl = null;
  }
}

function startWordHighlightLoop(card, item, audio) {
  clearWordHighlight();
  if (!item?.ayahsData?.length) return;

  const tick = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    if (!audio.paused && audio.duration > 0 && Number.isFinite(audio.duration)) {
      const ayahObj = item.ayahsData[activeAyahIdx];
      if (ayahObj) {
        const wIdx = getActiveWordIndexByProgress(ayahObj.words, audio.currentTime / audio.duration);
        const targetEl = card.querySelector(`.q-word[data-ayah="${activeAyahIdx}"][data-word="${wIdx}"]`);
        if (targetEl && targetEl !== lastHighlightedEl) {
          if (lastHighlightedEl) lastHighlightedEl.classList.remove('active-word');
          targetEl.classList.add('active-word');
          lastHighlightedEl = targetEl;
        }
      }
    }
    highlightRafId = requestAnimationFrame(tick);
  };
  highlightRafId = requestAnimationFrame(tick);
}

function stopActiveAudio() {
  clearWordHighlight();
  stopCalmAudio();
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
}

function playReelAudio(item, card) {
  stopActiveAudio();
  if (!item) return;
  if (item.type === 'wisdom') {
    startCalmAudio();
    return;
  }

  const candidates = item.audioCandidates || [];
  if (!candidates.length) return;

  let folderIdx = 0;
  activeAyahIdx = 0;
  const audio = new Audio();
  audio.preload = 'auto';
  activeAudio = audio;

  const playCurrent = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    const list = candidates[folderIdx] || [];
    if (!list.length) return;
    audio.src = list[activeAyahIdx % list.length];
    audio.play().catch(() => {});
  };

  audio.onerror = () => {
    if (folderIdx + 1 < candidates.length) {
      folderIdx++;
      activeAyahIdx = 0;
      playCurrent();
    } else if (activeAyahIdx + 1 < (candidates[0]?.length || 0)) {
      activeAyahIdx++;
      playCurrent();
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

function unloadVideoElement(vid) {
  if (!vid) return;
  vid.pause();
  if (vid.hasAttribute('src')) {
    vid.removeAttribute('src');
    vid.load();
  }
}

function loadAndPlayVideoElement(card) {
  const vid = card?.querySelector('.bg-video');
  const url = card?.dataset?.previewUrl;
  if (!vid || !url) return;
  if (vid.getAttribute('src') !== url) {
    vid.setAttribute('src', url);
    vid.load();
  }
  vid.play().catch(() => {});
}

function unloadAllBgVideos() {
  document.querySelectorAll('.bg-video').forEach(unloadVideoElement);
}

async function fetchWithTimeout(url, ms = 7000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { mode: 'cors', signal: ctrl.signal });
    return res.ok ? res : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function loadVideoAsBlobUrl(hdUrl, fallbackUrl) {
  for (const u of [hdUrl, fallbackUrl].filter(Boolean)) {
    const res = await fetchWithTimeout(u, 8000);
    if (res) return URL.createObjectURL(await res.blob());
  }
  return null;
}

async function buildMergedAudioWithTimings(audioCtx, urls) {
  const buffers = [];
  for (const u of urls) {
    const res = await fetchWithTimeout(u, 5000);
    if (!res) continue;
    try {
      const decoded = await audioCtx.decodeAudioData(await res.arrayBuffer());
      buffers.push(decoded);
    } catch {}
  }
  if (!buffers.length) return null;

  const sampleRate = buffers[0].sampleRate;
  const totalLength = buffers.reduce((sum, b) => sum + b.length, 0);
  const merged = audioCtx.createBuffer(1, totalLength, sampleRate);
  const timings = [];
  let sampleOffset = 0;
  let secOffset = 0;

  buffers.forEach((buf, idx) => {
    merged.getChannelData(0).set(buf.getChannelData(0), sampleOffset);
    sampleOffset += buf.length;
    timings.push({ ayahIdx: idx, start: secOffset, end: secOffset + buf.duration });
    secOffset += buf.duration;
  });

  return { buffer: merged, timings, totalDuration: secOffset };
}

function getSupportedRecorderMime() {
  const types = [
    'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm'
  ];
  for (const t of types) {
    if (MediaRecorder.isTypeSupported(t)) return t;
  }
  return '';
}

function buildCanvasTokens(item) {
  if (item.type === 'quran' && item.ayahsData?.length) {
    const tokens = [{ text: '﴿', ayahIdx: -1, wordIdx: -1, isGoldStatic: true }];
    item.ayahsData.forEach((ayah, ai) => {
      ayah.words.forEach((w, wi) => {
        tokens.push({ text: w, ayahIdx: ai, wordIdx: wi, isGoldStatic: false });
      });
      if (ai < item.ayahsData.length - 1) {
        tokens.push({ text: '۝', ayahIdx: -1, wordIdx: -1, isGoldStatic: true });
      }
    });
    tokens.push({ text: '﴾', ayahIdx: -1, wordIdx: -1, isGoldStatic: true });
    return tokens;
  }
  return item.text.trim().split(/\s+/).map((w, wi) => ({
    text: w, ayahIdx: 0, wordIdx: wi, isGoldStatic: false
  }));
}

function wrapTokensForCanvas(ctx, tokens, maxWidth, fontSpec) {
  ctx.font = fontSpec;
  const spaceW = ctx.measureText(' ').width;
  const lines = [];
  let current = [];
  let currentW = 0;

  for (const tok of tokens) {
    const w = ctx.measureText(tok.text).width;
    const added = current.length ? spaceW + w : w;
    if (current.length && currentW + added > maxWidth) {
      lines.push({ tokens: current, width: currentW, spaceW });
      current = [{ ...tok, width: w }];
      currentW = w;
    } else {
      current.push({ ...tok, width: w });
      currentW += added;
    }
  }
  if (current.length) lines.push({ tokens: current, width: currentW, spaceW });
  return lines;
}

function drawWrappedCenterText(ctx, text, cx, startY, maxWidth, lineHeight) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, cx, startY + i * lineHeight));
}

async function generateReelFile(item, bg, videoAsset) {
  if (typeof MediaRecorder === 'undefined') {
    showToast('متصفحك لا يدعم تسجيل الفيديو مباشرة');
    return null;
  }
  if (isRecording) {
    showToast('جاري تجهيز فيديو حالياً ⏳');
    return null;
  }

  const durationSec = getEffectiveDurationSec(item.type);
  const durationMs = durationSec * 1000;

  isRecording = true;
  stopActiveAudio();
  unloadAllBgVideos();
  showToast(`جاري تجهيز الفيديو بجودة Full HD (${durationSec} ثانية)... ⏳`, 0);

  let canvas = null;
  let tempVideo = null;
  let tempVideoUrl = null;
  let audioCtx = null;
  let recMusicTimer = null;

  try {
    await document.fonts.ready;

    canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d', { alpha: false });

    tempVideoUrl = await loadVideoAsBlobUrl(videoAsset?.hdUrl, videoAsset?.previewUrl);
    if (tempVideoUrl) {
      tempVideo = document.createElement('video');
      tempVideo.src = tempVideoUrl;
      tempVideo.muted = true;
      tempVideo.loop = true;
      tempVideo.playsInline = true;
      await Promise.race([
        new Promise(r => { tempVideo.oncanplay = r; tempVideo.onerror = r; }),
        new Promise(r => setTimeout(r, 2500))
      ]);
      await tempVideo.play().catch(() => {});
    }

    let audioSource = null;
    let audioTrack = null;
    let musicDest = null;
    let quranTimings = null;
    let quranTotalAudioSec = 0;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;

    if (item.type === 'wisdom') {
      try {
        audioCtx = new AudioCtx();
        musicDest = audioCtx.createMediaStreamDestination();
        audioTrack = musicDest.stream.getAudioTracks()[0];
      } catch {}
    } else if (item.audioCandidates?.length) {
      try {
        audioCtx = new AudioCtx();
        let mergedData = null;
        for (const list of item.audioCandidates) {
          mergedData = await buildMergedAudioWithTimings(audioCtx, list);
          if (mergedData) break;
        }
        if (mergedData) {
          quranTimings = mergedData.timings;
          quranTotalAudioSec = mergedData.totalDuration;
          const dest = audioCtx.createMediaStreamDestination();
          audioSource = audioCtx.createBufferSource();
          audioSource.buffer = mergedData.buffer;
          audioSource.loop = true;
          audioSource.connect(dest);
          audioTrack = dest.stream.getAudioTracks()[0];
        }
      } catch {}
    }

    const fontFamily = 'Amiri, Cairo, serif';
    const tokens = buildCanvasTokens(item);
    let fontSize = item.text.length > 260 ? 50 : item.text.length > 140 ? 60 : 72;
    let lines = [];
    let lineHeight = fontSize * 1.75;

    while (fontSize >= 38) {
      lineHeight = fontSize * 1.75;
      lines = wrapTokensForCanvas(ctx, tokens, 900, `bold ${fontSize}px ${fontFamily}`);
      if (lines.length * lineHeight <= 920) break;
      fontSize -= 4;
    }

    const mainFont = `bold ${fontSize}px ${fontFamily}`;

    function renderFrame(elapsedMs) {
      let drewVideo = false;
      if (tempVideo && tempVideo.readyState >= 2) {
        try {
          const vw = tempVideo.videoWidth || 1080;
          const vh = tempVideo.videoHeight || 1920;
          const scale = Math.max(canvas.width / vw, canvas.height / vh);
          const w = vw * scale;
          const h = vh * scale;
          ctx.drawImage(tempVideo, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
          drewVideo = true;
        } catch {}
      }
      if (!drewVideo) {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, bg.colors[0]);
        grad.addColorStop(1, bg.colors[1]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // تدرج سينمائي خفيف لوضوح النص بدون أي صندوق شفاف
      const scrim = ctx.createLinearGradient(0, 0, 0, canvas.height);
      scrim.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
      scrim.addColorStop(0.35, 'rgba(0, 0, 0, 0.36)');
      scrim.addColorStop(0.68, 'rgba(0, 0, 0, 0.40)');
      scrim.addColorStop(1, 'rgba(0, 0, 0, 0.74)');
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // الهوك الافتتاحي الثابت (أعلى الفيديو)
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 38px Cairo, sans-serif';
      drawWrappedCenterText(ctx, item.openingHook, 540, 210, 920, 56);

      // الشارة
      ctx.fillStyle = '#f6d365';
      ctx.font = `bold 48px ${fontFamily}`;
      ctx.fillText(item.badge, 540, 365);
      ctx.restore();

      // حساب الكلمة المنطوقة حالياً في القرآن لتلوينها بالذهبي
      let hlAyah = -1;
      let hlWord = -1;
      if (item.type === 'quran' && quranTimings?.length && quranTotalAudioSec > 0) {
        const loopSec = (elapsedMs / 1000) % quranTotalAudioSec;
        const activeSeg = quranTimings.find(t => loopSec >= t.start && loopSec < t.end) || quranTimings[quranTimings.length - 1];
        if (activeSeg) {
          hlAyah = activeSeg.ayahIdx;
          const segDur = Math.max(0.1, activeSeg.end - activeSeg.start);
          const ayahObj = item.ayahsData?.[hlAyah];
          if (ayahObj) {
            hlWord = getActiveWordIndexByProgress(ayahObj.words, (loopSec - activeSeg.start) / segDur);
          }
        }
      }

      // رسم النص الرئيسي (من اليمين لليسار مع إبراز الكلمة المنطوقة بالذهبي)
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.font = mainFont;
      let y = 940 - ((lines.length - 1) * lineHeight) / 2;

      for (const ln of lines) {
        let x = 540 + ln.width / 2;
        for (const tok of ln.tokens) {
          const isActiveWord = item.type === 'quran' && tok.ayahIdx === hlAyah && tok.wordIdx === hlWord;
          if (isActiveWord) {
            ctx.fillStyle = '#ffd700';
            ctx.shadowColor = 'rgba(255, 215, 0, 0.95)';
            ctx.shadowBlur = 28;
          } else if (tok.isGoldStatic) {
            ctx.fillStyle = '#f6d365';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
            ctx.shadowBlur = 16;
          } else {
            ctx.fillStyle = item.palette?.color || '#ffffff';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
            ctx.shadowBlur = 18;
          }
          ctx.fillText(tok.text, x, y);
          x -= (tok.width + ln.spaceW);
        }
        y += lineHeight;
      }
      ctx.restore();

      // اسم السورة / المصدر والقارئ
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.95)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#f6d365';
      ctx.font = 'bold 40px Cairo, sans-serif';
      ctx.fillText(item.surahName, 540, 1510);

      ctx.fillStyle = '#f1f5f9';
      ctx.font = '600 34px Cairo, sans-serif';
      ctx.fillText(item.reciterName, 540, 1572);

      // الهوك الختامي الثابت (أسفل الفيديو)
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px Cairo, sans-serif';
      drawWrappedCenterText(ctx, item.closingHook, 540, 1705, 920, 52);
      ctx.restore();
    }

    renderFrame(0);

    const tracks = [...canvas.captureStream(30).getVideoTracks()];
    if (audioTrack) tracks.push(audioTrack);

    const mimeType = getSupportedRecorderMime();
    const recOptions = { videoBitsPerSecond: 6000000, audioBitsPerSecond: 128000 };
    if (mimeType) recOptions.mimeType = mimeType;

    const recorder = new MediaRecorder(new MediaStream(tracks), recOptions);
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data?.size > 0) chunks.push(e.data); };

    const resultPromise = new Promise((resolve) => {
      recorder.onstop = () => {
        const finalType = (recorder.mimeType || 'video/webm').split(';')[0];
        const ext = finalType.includes('mp4') ? 'mp4' : 'webm';
        const filename = `QuranReel_FullHD_${Date.now()}.${ext}`;
        const blob = new Blob(chunks, { type: finalType });
        resolve({ file: new File([blob], filename, { type: finalType }), blob, url: URL.createObjectURL(blob), filename });
      };
    });

    recorder.start();
    if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
    if (audioSource) {
      audioSource.start(0);
    } else if (musicDest && audioCtx) {
      let step = 0;
      const playNow = () => {
        playWarmPad(audioCtx, musicDest, audioCtx.currentTime, SOFT_CHORDS[step % SOFT_CHORDS.length]);
        step++;
      };
      playNow();
      recMusicTimer = setInterval(playNow, 4000);
    }

    const startTime = performance.now();
    let lastDraw = 0;
    let lastSec = -1;

    function loop(now) {
      const elapsed = now - startTime;
      const remaining = Math.max(1, Math.ceil((durationMs - elapsed) / 1000));
      if (remaining !== lastSec) {
        lastSec = remaining;
        showToast(`جاري التجهيز Full HD... متبقي ${remaining} ثانية ⏳`, 0);
      }
      if (now - lastDraw >= 33) {
        renderFrame(elapsed);
        lastDraw = now;
      }
      if (elapsed < durationMs) {
        requestAnimationFrame(loop);
      } else {
        if (recMusicTimer) clearInterval(recMusicTimer);
        if (audioSource) { try { audioSource.stop(); } catch {} }
        if (recorder.state !== 'inactive') recorder.stop();
      }
    }
    requestAnimationFrame(loop);
    return await resultPromise;
  } catch {
    showToast('حدث خطأ أثناء التجهيز، حاول مرة أخرى');
    return null;
  } finally {
    if (recMusicTimer) clearInterval(recMusicTimer);
    if (tempVideo) { tempVideo.pause(); tempVideo.removeAttribute('src'); tempVideo.load(); }
    if (tempVideoUrl) URL.revokeObjectURL(tempVideoUrl);
    if (audioCtx) audioCtx.close().catch(() => {});
    if (canvas) { canvas.width = 0; canvas.height = 0; }
    isRecording = false;
    loadAndPlayVideoElement(activeCard);
    if (activeCard?._item) playReelAudio(activeCard._item, activeCard);
  }
}

function buildFullCaption(item) {
  return `${item.openingHook}\n\n${item.text}\n— ${item.surahName}\n\n${item.closingHook}`;
}

function openHooksModal(card) {
  hooksModalCard = card;
  const item = card._item;
  const openList = item.type === 'quran' ? QURAN_OPENING_HOOKS : WISDOM_OPENING_HOOKS;
  const closeList = item.type === 'quran' ? QURAN_CLOSING_HOOKS : WISDOM_CLOSING_HOOKS;

  openingHooksList.innerHTML = openList.map(h => `
    <div class="hook-row ${item.openingHook === h ? 'selected' : ''}">
      <button class="hook-pick-btn" data-kind="open" type="button">${h}</button>
      <button class="hook-copy-mini" data-copy="1" type="button">نسخ</button>
    </div>
  `).join('');

  closingHooksList.innerHTML = closeList.map(h => `
    <div class="hook-row ${item.closingHook === h ? 'selected' : ''}">
      <button class="hook-pick-btn" data-kind="close" type="button">${h}</button>
      <button class="hook-copy-mini" data-copy="1" type="button">نسخ</button>
    </div>
  `).join('');

  hooksModal.classList.remove('hidden');
}

hooksModal.addEventListener('click', async (e) => {
  const row = e.target.closest('.hook-row');
  if (!row || !hooksModalCard) return;
  const text = row.querySelector('.hook-pick-btn')?.textContent || '';

  if (e.target.closest('.hook-copy-mini')) {
    await navigator.clipboard.writeText(text);
    showToast('تم نسخ الهوك ✅');
    return;
  }

  const pickBtn = e.target.closest('.hook-pick-btn');
  if (!pickBtn) return;
  const kind = pickBtn.dataset.kind;
  if (kind === 'open') {
    hooksModalCard._item.openingHook = text;
    const el = hooksModalCard.querySelector('.opening-hook');
    if (el) el.textContent = text;
  } else {
    hooksModalCard._item.closingHook = text;
    const el = hooksModalCard.querySelector('.closing-hook');
    if (el) el.textContent = text;
  }
  openHooksModal(hooksModalCard);
  showToast('تم تطبيق الهوك على المقطع ✨');
});

btnCopyFullCaption.addEventListener('click', async () => {
  if (!hooksModalCard?._item) return;
  await navigator.clipboard.writeText(buildFullCaption(hooksModalCard._item));
  showToast('تم نسخ الكابشن كامل مع الهوكات ✅');
});

btnCloseHooks.addEventListener('click', () => {
  hooksModal.classList.add('hidden');
  hooksModalCard = null;
});

function triggerFileDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('✅ تم حفظ الفيديو بجودة Full HD!');
}

function closeShareModal() {
  shareModal.classList.add('hidden');
  if (pendingShareData?.url) URL.revokeObjectURL(pendingShareData.url);
  pendingShareData = null;
}

btnNativeShare.addEventListener('click', async () => {
  if (!pendingShareData) return;
  const { file, shareText, url, filename } = pendingShareData;
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'ريلز القرآن والحِكم', text: shareText });
      closeShareModal();
      showToast('✅ تمت المشاركة!');
      return;
    } catch (err) { if (err.name === 'AbortError') return; }
  }
  triggerFileDownload(url, filename);
  closeShareModal();
});

btnFallbackSave.addEventListener('click', () => {
  if (!pendingShareData) return;
  triggerFileDownload(pendingShareData.url, pendingShareData.filename);
  closeShareModal();
});

btnCloseModal.addEventListener('click', closeShareModal);

function renderQuranWordsHtml(ayahsData) {
  const inner = ayahsData.map((ayah, ai) =>
    ayah.words.map((w, wi) => `<span class="q-word" data-ayah="${ai}" data-word="${wi}">${w}</span>`).join(' ')
  ).join(' <span class="ayah-sep">۝</span> ');
  return `<span class="ayah-sep">﴿</span> ${inner} <span class="ayah-sep">﴾</span>`;
}

async function createReelCard(tab) {
  const theme = pickRandom(BG_THEMES);
  const [item, videoAsset] = await Promise.all([fetchItemByTab(tab), getPixabayVideo(theme)]);

  const card = document.createElement('section');
  card.className = 'reel-card';
  card.style.background = `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`;
  if (videoAsset?.previewUrl) card.dataset.previewUrl = videoAsset.previewUrl;

  const savedReciter = getSavedReciterMode();
  const sizeClass = item.text.length > 260 ? 'long-text' : item.text.length > 140 ? 'medium-text' : '';

  const reciterSelectHtml = item.type === 'quran'
    ? `<select class="reciter-select" aria-label="اختر القارئ">
        <option value="auto" ${savedReciter === 'auto' ? 'selected' : ''}>تلقائي (عشوائي)</option>
        ${RECITERS.map(r => `<option value="${r.id}" ${savedReciter === r.id ? 'selected' : ''}>${r.region} — ${r.name}</option>`).join('')}
      </select>`
    : '';

  const centerHtml = item.type === 'wisdom'
    ? `<div class="wisdom-card-frame" style="--wisdom-color:${item.palette?.color || '#fef3c7'}">
        <div class="reel-badge">${item.badge}</div>
        <div class="ayah-text wisdom-text ${sizeClass}">${item.text}</div>
        <div class="wisdom-source">${item.surahName} • ${item.reciterName}</div>
      </div>`
    : `<div class="reel-badge">${item.badge}</div>
      <div class="ayah-text ${sizeClass}">${renderQuranWordsHtml(item.ayahsData)}</div>
      <div class="meta-pill"><span>${item.surahName}</span><span class="meta-dot">•</span><span class="reciter-label">${item.reciterName}</span></div>
      ${reciterSelectHtml}`;

  card.innerHTML = `
    <div class="live-bg"></div>
    ${videoAsset?.previewUrl ? `<video class="bg-video" muted loop playsinline preload="none"></video>` : ''}
    <div class="video-scrim"></div>
    <div class="reel-content">
      <div class="opening-hook">${item.openingHook}</div>
      <div class="reel-center-block">
        ${centerHtml}
        <div class="bg-counter">مشهد: ${theme.label} • ${getEffectiveDurationSec(item.type)}ث • Full HD</div>
      </div>
      <div class="closing-hook">${item.closingHook}</div>
    </div>
    <div class="side-actions">
      <button class="action-btn btn-share" type="button"><span class="action-icon">📤</span><span>مشاركة</span></button>
      <button class="action-btn btn-download" type="button"><span class="action-icon">⬇️</span><span>حفظ HD</span></button>
      <button class="action-btn btn-hooks" type="button"><span class="action-icon">🪝</span><span>هوكات</span></button>
      <button class="action-btn btn-copy" type="button"><span class="action-icon">📋</span><span>نسخ</span></button>
    </div>
    <div class="play-indicator">▶️</div>
  `;
  card._item = item;
  card._theme = theme;

  const reciterSelect = card.querySelector('.reciter-select');
  if (reciterSelect) {
    reciterSelect.addEventListener('click', (e) => e.stopPropagation());
    reciterSelect.addEventListener('change', (e) => {
      e.stopPropagation();
      const chosenId = e.target.value;
      saveReciterMode(chosenId);
      const chosenReciter = chosenId === 'auto'
        ? pickRandom(RECITERS)
        : (RECITERS.find(r => r.id === chosenId) || RECITERS[0]);
      item.reciterName = chosenReciter.name;
      item._reciter = chosenReciter;
      if (item._clip) item.audioCandidates = buildQuranAudioCandidates(item._clip, chosenReciter);
      const labelEl = card.querySelector('.reciter-label');
      if (labelEl) labelEl.textContent = item.reciterName;
      if (activeCard === card) playReelAudio(item, card);
      showToast(`تم اختيار: ${item.reciterName}`);
    });
  }

  const indicator = card.querySelector('.play-indicator');
  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions, .reciter-select')) return;
    if (item.type === 'wisdom') {
      if (ambientCtx) { stopCalmAudio(); indicator.textContent = '⏸️'; }
      else { startCalmAudio(); indicator.textContent = '🎵'; }
    } else if (!activeAudio) {
      playReelAudio(item, card); indicator.textContent = '🔊';
    } else if (activeAudio.paused) {
      activeAudio.play().catch(() => {}); indicator.textContent = '▶️';
    } else {
      activeAudio.pause(); indicator.textContent = '⏸️';
    }
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 550);
  });

  card.querySelector('.btn-share').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoAsset);
    if (!res) return;
    pendingShareData = { ...res, shareText: buildFullCaption(item) };
    toastEl.classList.add('hidden');
    shareModal.classList.remove('hidden');
  });

  card.querySelector('.btn-download').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoAsset);
    if (!res) return;
    triggerFileDownload(res.url, res.filename);
    setTimeout(() => URL.revokeObjectURL(res.url), 5000);
  });

  card.querySelector('.btn-hooks').addEventListener('click', (e) => {
    e.stopPropagation();
    openHooksModal(card);
  });

  card.querySelector('.btn-copy').addEventListener('click', async (e) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(buildFullCaption(item));
    showToast('تم نسخ النص والهوكات ✅');
  });

  return card;
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const card = entry.target;
    const vid = card.querySelector('.bg-video');
    if (entry.isIntersecting) {
      activeCard = card;
      if (!isRecording) { loadAndPlayVideoElement(card); playReelAudio(card._item, card); }
      const cards = [...reelsContainer.children];
      if (cards.indexOf(card) >= cards.length - 2 && !isLoadingMore) loadMoreReels(2, currentTab);
    } else {
      unloadVideoElement(vid);
    }
  }
}, { threshold: 0.65 });

async function loadMoreReels(count = 3, tab = currentTab) {
  isLoadingMore = true;
  for (let i = 0; i < count; i++) {
    if (tab !== currentTab) break;
    const card = await createReelCard(tab);
    if (tab !== currentTab) break;
    reelsContainer.appendChild(card);
    observer.observe(card);
  }
  isLoadingMore = false;
}

durationBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.dur-btn');
  if (!btn) return;
  selectedDurationSec = Number(btn.dataset.sec) || 30;
  updateDurationUI();
  showToast(`تم ضبط مدة الفيديو على ${getEffectiveDurationSec()} ثانية`);
});

tabsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  const nextTab = btn.dataset.tab;
  if (nextTab === currentTab) return;
  currentTab = nextTab;
  tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
  updateDurationUI();
  stopActiveAudio();
  unloadAllBgVideos();
  reelsContainer.innerHTML = '';
  reelsContainer.scrollTop = 0;
  loadMoreReels(3, currentTab);
});

updateDurationUI();
loadMoreReels(3, currentTab);