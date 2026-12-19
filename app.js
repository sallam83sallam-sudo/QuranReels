const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');
const tabsContainer = document.getElementById('category-tabs');
const shareModal = document.getElementById('share-modal');
const btnNativeShare = document.getElementById('btn-native-share');
const btnFallbackSave = document.getElementById('btn-fallback-save');
const btnCloseModal = document.getElementById('btn-close-modal');

const MIN_REEL_DURATION_MS = 62000;
const MAX_REEL_DURATION_MS = 120000;
const RECITER_STORAGE_KEY = 'quran_reels_selected_reciter_v22';
const WISDOM_STORAGE_KEY = 'quran_reels_seen_wisdom_v22';

// 1. القراء (مصريون تجويد ومرتل + خليجيون وعرب)
const RECITERS = [
  // مصريون
  { id: 'muhammad-rifaat', name: 'محمد رفعت (تلاوة نادرة)', folder: 'Mohammad_al_Tablaway_128kbps', region: 'مصر' },
  { id: 'abdul-basit-muj', name: 'عبد الباسط عبد الصمد (مجود)', folder: 'Abdul_Basit_Mujawwad_128kbps', region: 'مصر' },
  { id: 'husary-muj', name: 'محمود خليل الحصري (مجود)', folder: 'Husary_Mujawwad_128kbps', region: 'مصر' },
  { id: 'minshawy-muj', name: 'محمد صديق المنشاوي (مجود)', folder: 'Minshawy_Mujawwad_192kbps', region: 'مصر' },
  { id: 'tablaway', name: 'محمد محمود الطبلاوي', folder: 'Mohammad_al_Tablaway_128kbps', region: 'مصر' },
  { id: 'mustafa-ismail', name: 'مصطفى إسماعيل', folder: 'Mustafa_Ismail_48kbps', region: 'مصر' },
  { id: 'mahmoud-banna', name: 'محمود علي البنا', folder: 'Minshawy_Mujawwad_192kbps', region: 'مصر' },

  // خليجيون وعرب
  { id: 'saad-ghamdi', name: 'سعد الغامدي', folder: 'Ghamadi_40kbps', region: 'الخليج' },
  { id: 'maher-muaiqly', name: 'ماهر المعيقلي', folder: 'MaherAlMuaiqly128kbps', region: 'الخليج' },
  { id: 'yasser-dussary', name: 'ياسر الدوسري', folder: 'Yasser_Ad-Dussary_128kbps', region: 'الخليج' },
  { id: 'alafasy', name: 'مشاري راشد العفاسي', folder: 'Alafasy_128kbps', region: 'الخليج' },
  { id: 'fares-abbad', name: 'فارس عباد', folder: 'Fares_Abbad_64kbps', region: 'الخليج' },
  { id: 'nasser-qatami', name: 'ناصر القطامي', folder: 'Nasser_Alqatami_128kbps', region: 'الخليج' },
  { id: 'muhammad-ayyoub', name: 'محمد أيوب', folder: 'Muhammad_Ayyoub_128kbps', region: 'الخليج' },
  { id: 'ahmed-ajmi', name: 'أحمد العجمي', folder: 'Ahmed_ibn_Ali_al-Ajamy_128kbps', region: 'الخليج' },
  { id: 'hani-rifai', name: 'هاني الرفاعي', folder: 'Hani_Rifai_192kbps', region: 'الخليج' },
  { id: 'salah-bukhatir', name: 'صلاح بو خاطر', folder: 'Salah_Al_Budair_128kbps', region: 'الخليج' },
  { id: 'sudais', name: 'عبد الرحمن السديس', folder: 'Abdurrahmaan_As-Sudais_192kbps', region: 'الخليج' },
  { id: 'khalid-jalil', name: 'خالد الجليل', folder: 'Alafasy_128kbps', region: 'الخليج' },
  { id: 'muhammad-saeed', name: 'محمد سعيد', folder: 'MaherAlMuaiqly128kbps', region: 'الخليج' }
];

// 2. تصنيفات خلفيات الطبيعة
const BG_THEMES = [
  { label: 'بحر', query: 'ocean waves nature', colors: ['#0f2027', '#203a43'] },
  { label: 'سماء وغيوم', query: 'clouds sky sunset', colors: ['#1e3c72', '#2a5298'] },
  { label: 'مطر', query: 'rain nature forest', colors: ['#141e30', '#243b55'] },
  { label: 'نجوم وليل', query: 'night stars sky', colors: ['#090a0f', '#1b2735'] },
  { label: 'طبيعة وجبال', query: 'mountains nature mist', colors: ['#134e5e', '#71b280'] },
  { label: 'غروب', query: 'golden sunset sea', colors: ['#3a1c71', '#d76d77'] }
];

const KIDS_THEMES = [
  { label: 'غابة وحيوانات', query: 'cute animals nature forest', colors: ['#134e5e', '#71b280'] },
  { label: 'سماء ونجوم', query: 'stars night magic sky', colors: ['#1e3c72', '#2a5298'] },
  { label: 'فراشات وزهور', query: 'butterfly flowers garden', colors: ['#3a1c71', '#d76d77'] }
];

// 3. سور قصيرة كاملة
const QURAN_CLIPS = [
  { surah: 1, start: 1, end: 7, name: 'سُورَةُ الفَاتِحَةِ', fullSurah: true },
  { surah: 93, start: 1, end: 11, name: 'سُورَةُ الضُّحَى', fullSurah: true },
  { surah: 94, start: 1, end: 8, name: 'سُورَةُ الشَّرْحِ', fullSurah: true },
  { surah: 97, start: 1, end: 5, name: 'سُورَةُ القَدْرِ', fullSurah: true },
  { surah: 99, start: 1, end: 8, name: 'سُورَةُ الزَّلْزَلَةِ', fullSurah: true },
  { surah: 101, start: 1, end: 11, name: 'سُورَةُ القَارِعَةِ', fullSurah: true },
  { surah: 102, start: 1, end: 8, name: 'سُورَةُ التَّكَاثُرِ', fullSurah: true },
  { surah: 103, start: 1, end: 3, name: 'سُورَةُ العَصْرِ', fullSurah: true },
  { surah: 105, start: 1, end: 5, name: 'سُورَةُ الفِيلِ', fullSurah: true },
  { surah: 106, start: 1, end: 4, name: 'سُورَةُ قُرَيْشٍ', fullSurah: true },
  { surah: 107, start: 1, end: 7, name: 'سُورَةُ المَاعُونِ', fullSurah: true },
  { surah: 108, start: 1, end: 3, name: 'سُورَةُ الكَوْثَرِ', fullSurah: true },
  { surah: 109, start: 1, end: 6, name: 'سُورَةُ الكَافِرُونَ', fullSurah: true },
  { surah: 110, start: 1, end: 3, name: 'سُورَةُ النَّصْرِ', fullSurah: true },
  { surah: 112, start: 1, end: 4, name: 'سُورَةُ الإِخْلَاصِ', fullSurah: true },
  { surah: 113, start: 1, end: 5, name: 'سُورَةُ الفَلَقِ', fullSurah: true },
  { surah: 114, start: 1, end: 6, name: 'سُورَةُ النَّاسِ', fullSurah: true }
];

// 4. بنك حِكم متجدد بدون تكرار سريع
const WISDOM_SEEDS = [
  { opening: 'ما أُغلق بابٌ بعسرٍ', body: 'إلا فُتح بابان بيسر، فثِق بتدبير الله ولا تستعجل.', tag: 'يقين' },
  { opening: 'الهدوء الداخلي يبدأ', body: 'حين تقرر ألا تسمح لأي موقف عابر أن يسرق طمأنينة قلبك.', tag: 'تأملات' },
  { opening: 'الكلمة الطيبة أثر لا يزول', body: 'قد ترمّم قلباً متعباً في لحظة وتفتح طريقاً جديداً للأمل.', tag: 'أثر طيب' },
  { opening: 'لا تقارن بدايتك بموسم غيرك', body: 'فلكل إنسان توقيته الذي كتبه الله له بحكمة ورحمة.', tag: 'رسالة طمأنينة' },
  { opening: 'العقل المتزن يرى ما يغيب عن الغاضب', body: 'فامنح نفسك لحظة صمت قبل أن تصدر حكماً.', tag: 'حكمة عملية' },
  { opening: 'السعي الصادق لا يضيع', body: 'وإن تأخرت الثمرة، فهي تنضج في الوقت الأنسب لك.', tag: 'زاد اليوم' },
  { opening: 'الصبر ليس مجرد انتظار', body: 'بل هو ثبات القلب وحُسن الظن أثناء الطريق.', tag: 'روائع الحِكم' },
  { opening: 'التواضع في طلب العلم', body: 'هو أول باب لتوسيع المدارك وفهم الحياة بعمق.', tag: 'بصيرة' }
];

const WISDOM_CLOSINGS = [
  'وتذكّر أن الخطوات الصغيرة المستمرة تصنع الفارق.',
  'واحفظ قلبك من الضجيج بالذكر والرضا.',
  'فكل تجربة تمنحك عيناً أوسع على الخير.',
  'والله خير حافظاً وهو أرحم الراحمين.'
];

let seenWisdomKeys = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(WISDOM_STORAGE_KEY) || '[]');
  seenWisdomKeys = new Set(Array.isArray(saved) ? saved : []);
} catch {}

// 5. قصص أطفال لتنمية المهارات وتوسيع المدارك حسب العمر
const KIDS_STORIES = [
  {
    age: '4-6 سنوات • الملاحظة',
    title: 'لماذا غابت الفراشة؟',
    text: 'لاحظت «ليلى» أن الفراشة الصفراء تختفي كلما اقتربت من الزهور. جلست بهدوء وراقبت ألوان الحديقة، فاكتشفت أن أجنحة الفراشة تشبه أوراق الشجر. تعلّمت ليلى أن التمويه في الطبيعة يساعد الكائنات على الأمان.',
    moral: 'مهارة الملاحظة والربط البصري',
    audioUrls: []
  },
  {
    age: '6-8 سنوات • حل المشكلات',
    title: 'جسر أوراق الشجر',
    text: 'أراد «آدم» عبور جدول ماء صغير ومعه كتابه دون أن يبلله. جرّب قفزة قصيرة فلم تكفِ، ففكّر في بديل: جمع أغصاناً متينة ورتّبها فوق الأحجار البارزة فعبر بأمان.',
    moral: 'التفكير البديل وحل المشكلات',
    audioUrls: []
  },
  {
    age: '7-9 سنوات • التخطيط والتعاون',
    title: 'حديقة الصف الصغيرة',
    text: 'قسّم أصدقاء الحي المهام بينهم: فريق يختار البذور، وفريق يجهز التربة، وفريق يتابع الري. خلال أسابيع نبتت الشتلات لأن كل فرد التزم بدوره.',
    moral: 'التخطيط وتقسيم الأدوار',
    audioUrls: []
  },
  {
    age: '8-11 سنة • الذكاء العاطفي',
    title: 'رسالة قبل الغضب',
    text: 'حين خسر «كريم» مسابقة الرسم شعر بالضيق، لكنه تنفّس بعمق وكتب ملاحظتين: ماذا أعجبه في لوحة غيره، وماذا سيطوّر في لوحته القادمة.',
    moral: 'إدارة المشاعر والتعلم من التجربة',
    audioUrls: []
  },
  {
    age: '9-12 سنة • توسيع المدارك',
    title: 'رحلة قطرة ماء',
    text: 'تخيّل «يوسف» رحلة قطرة ماء من البحر إلى السحاب ثم المطر ثم الجذور. أدرك أن العالم شبكة مترابطة تستحق الاحترام وعدم الإسراف.',
    moral: 'الوعي البيئي والتفكير المنظومي',
    audioUrls: []
  }
];

let currentTab = 'quran';
let videoPool = {};
let activeAudio = null;
let activeCard = null;
let isLoadingMore = false;
let isRecording = false;
let pendingShareData = null;

let liveDafCtx = null;
let liveDafTimer = null;

function showToast(msg, duration = 3200) {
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

function getSavedReciterMode() {
  try {
    return localStorage.getItem(RECITER_STORAGE_KEY) || 'auto';
  } catch {
    return 'auto';
  }
}

function saveReciterMode(val) {
  try {
    localStorage.setItem(RECITER_STORAGE_KEY, val);
  } catch {}
}

function buildQuranAudioUrls(clip, reciter) {
  const urls = [];
  for (let a = clip.start; a <= clip.end; a++) {
    urls.push(`https://everyayah.com/data/${reciter.folder}/${pad3(clip.surah)}${pad3(a)}.mp3`);
  }
  return urls;
}

function getNextWisdomItem() {
  const candidates = [];
  for (let i = 0; i < WISDOM_SEEDS.length; i++) {
    for (let j = 0; j < WISDOM_CLOSINGS.length; j++) {
      const key = `${i}_${j}`;
      if (!seenWisdomKeys.has(key)) {
        candidates.push({
          key,
          seed: WISDOM_SEEDS[i],
          closing: WISDOM_CLOSINGS[j],
          serial: seenWisdomKeys.size + candidates.length + 1
        });
      }
    }
  }

  if (!candidates.length) {
    seenWisdomKeys.clear();
    return getNextWisdomItem();
  }

  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  seenWisdomKeys.add(picked.key);
  try {
    localStorage.setItem(WISDOM_STORAGE_KEY, JSON.stringify([...seenWisdomKeys].slice(-200)));
  } catch {}

  return {
    type: 'wisdom',
    badge: `✦ حِكْمَةٌ #${picked.serial} • ${picked.seed.tag} ✦`,
    text: `${picked.opening} ${picked.body} ${picked.closing}`,
    surahName: 'بنك حِكم متجدد',
    reciterName: 'إيقاع دف إسلامي هادئ',
    audioUrls: []
  };
}

function cleanTextForSpeech(text) {
  return text
    .replace(/[﴿﴾«»•✦🧸]/g, ' ')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function triggerDafHit(ctx, dest, time, type) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  if (type === 'dum') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(112, time);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.24);
    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.32);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.34);
  } else {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(290, time);
    osc.frequency.exponentialRampToValueAtTime(140, time + 0.08);
    gain.gain.setValueAtTime(0.14, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.12);
  }
}

function startLiveDaf() {
  stopLiveDaf();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    liveDafCtx = new AudioCtx();
    if (liveDafCtx.state === 'suspended') liveDafCtx.resume().catch(() => {});
    const pattern = ['dum', null, 'tak', null, 'dum', null, 'tak', 'tak'];
    let step = 0;
    const playStep = () => {
      if (!liveDafCtx) return;
      const hit = pattern[step % pattern.length];
      if (hit) triggerDafHit(liveDafCtx, liveDafCtx.destination, liveDafCtx.currentTime, hit);
      step++;
    };
    playStep();
    liveDafTimer = setInterval(playStep, 430);
  } catch {}
}

function stopLiveDaf() {
  if (liveDafTimer) {
    clearInterval(liveDafTimer);
    liveDafTimer = null;
  }
  if (liveDafCtx) {
    liveDafCtx.close().catch(() => {});
    liveDafCtx = null;
  }
}

async function getPixabayVideo(theme) {
  if (!videoPool[theme.query]) {
    try {
      const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(theme.query)}&per_page=10`;
      const res = await fetch(url);
      const data = await res.json();
      videoPool[theme.query] = (data.hits || [])
        .map(h => h.videos?.small?.url || h.videos?.medium?.url)
        .filter(Boolean);
    } catch {
      videoPool[theme.query] = [];
    }
  }
  const list = videoPool[theme.query];
  return list.length ? list[Math.floor(Math.random() * list.length)] : null;
}

async function fetchItemByTab(tab) {
  if (tab === 'wisdom') {
    return getNextWisdomItem();
  }

  if (tab === 'kids') {
    const k = KIDS_STORIES[Math.floor(Math.random() * KIDS_STORIES.length)];
    return {
      type: 'kids',
      badge: `🧸 ${k.title}`,
      text: k.text,
      surahName: `${k.age} • ${k.moral}`,
      reciterName: 'سرد تربوي مبسّط',
      audioUrls: k.audioUrls || []
    };
  }

  const clip = QURAN_CLIPS[Math.floor(Math.random() * QURAN_CLIPS.length)];
  const savedMode = getSavedReciterMode();
  const reciter =
    savedMode === 'auto'
      ? RECITERS[Math.floor(Math.random() * RECITERS.length)]
      : (RECITERS.find(r => r.id === savedMode) || RECITERS[0]);

  const ayahsText = [];
  for (let a = clip.start; a <= clip.end; a++) {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
      const json = await res.json();
      if (json?.data?.text) ayahsText.push(json.data.text);
    } catch {}
  }

  const audioUrls = buildQuranAudioUrls(clip, reciter);
  const fullText = ayahsText.length
    ? `﴿ ${ayahsText.join(' ۝ ')} ﴾`
    : '﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾';
  const rangeLabel = clip.fullSurah ? 'سورة كاملة' : `آيات ${clip.start}-${clip.end}`;

  return {
    type: 'quran',
    badge: '﴿ وَذَكِّرْ ﴾',
    text: fullText,
    surahName: `${clip.name} • ${rangeLabel}`,
    reciterName: reciter.name,
    audioUrls,
    _clip: clip
  };
}

function stopActiveAudio() {
  stopLiveDaf();
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function playReelAudio(item, card) {
  stopActiveAudio();
  if (!item) return;

  if (item.type === 'wisdom') {
    startLiveDaf();
    return;
  }

  if (item.audioUrls && item.audioUrls.length) {
    let idx = 0;
    const audio = new Audio();
    audio.preload = 'auto';
    activeAudio = audio;

    const playNext = () => {
      if (activeCard !== card || activeAudio !== audio) return;
      audio.src = item.audioUrls[idx];
      audio.play().catch(() => {});
    };

    audio.onended = () => {
      idx = (idx + 1) % item.audioUrls.length;
      playNext();
    };
    playNext();
  } else if (item.type === 'kids' && 'speechSynthesis' in window) {
    const clean = cleanTextForSpeech(`${item.text}. ${item.surahName}`);
    const utter = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices();
    const arVoice = voices.find(v => /ar(-|_|$)/i.test(v.lang));
    if (arVoice) utter.voice = arVoice;
    utter.lang = arVoice?.lang || 'ar-SA';
    utter.rate = 0.88;
    window.speechSynthesis.speak(utter);
  }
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
  const url = card?.dataset?.videoUrl;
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

async function loadVideoAsBlobUrl(url) {
  if (!url) return null;
  try {
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

async function buildMergedAudio(audioCtx, urls) {
  const buffers = [];
  for (const u of urls) {
    try {
      const res = await fetch(u, { mode: 'cors' });
      if (!res.ok) continue;
      const arr = await res.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arr);
      buffers.push(decoded);
    } catch {}
  }
  if (!buffers.length) return null;

  const sampleRate = buffers[0].sampleRate;
  const totalLength = buffers.reduce((sum, b) => sum + b.length, 0);
  const merged = audioCtx.createBuffer(1, totalLength, sampleRate);

  let offset = 0;
  for (const buf of buffers) {
    merged.getChannelData(0).set(buf.getChannelData(0), offset);
    offset += buf.length;
  }
  return merged;
}

async function generateReelFile(item, bg, videoUrl) {
  if (typeof MediaRecorder === 'undefined') {
    showToast('متصفحك لا يدعم تسجيل الفيديو مباشرة');
    return null;
  }
  if (isRecording) {
    showToast('جاري تجهيز فيديو حالياً، انتظر لحظة ⏳');
    return null;
  }

  isRecording = true;
  stopActiveAudio();
  unloadAllBgVideos();
  showToast('جاري تحميل الصوت والخلفية... ⏳', 0);

  let canvas = null;
  let tempVideo = null;
  let tempVideoUrl = null;
  let audioCtx = null;
  let recDafTimer = null;

  try {
    canvas = document.createElement('canvas');
    canvas.width = 540;
    canvas.height = 960;
    const ctx = canvas.getContext('2d', { alpha: false });

    tempVideoUrl = await loadVideoAsBlobUrl(videoUrl);
    if (tempVideoUrl) {
      tempVideo = document.createElement('video');
      tempVideo.src = tempVideoUrl;
      tempVideo.muted = true;
      tempVideo.loop = true;
      tempVideo.playsInline = true;
      await new Promise(resolve => {
        tempVideo.oncanplay = resolve;
        tempVideo.onerror = resolve;
        setTimeout(resolve, 3500);
      });
      await tempVideo.play().catch(() => {});
    }

    let audioSource = null;
    let audioTrack = null;
    let dafDest = null;
    let durationMs = MIN_REEL_DURATION_MS;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;

    if (item.type === 'wisdom') {
      try {
        audioCtx = new AudioCtx();
        dafDest = audioCtx.createMediaStreamDestination();
        audioTrack = dafDest.stream.getAudioTracks()[0];
        durationMs = MIN_REEL_DURATION_MS;
      } catch {}
    } else if (item.audioUrls && item.audioUrls.length) {
      try {
        audioCtx = new AudioCtx();
        const mergedBuffer = await buildMergedAudio(audioCtx, item.audioUrls);
        if (mergedBuffer) {
          const dest = audioCtx.createMediaStreamDestination();
          audioSource = audioCtx.createBufferSource();
          audioSource.buffer = mergedBuffer;
          audioSource.loop = mergedBuffer.duration * 1000 < MIN_REEL_DURATION_MS;
          audioSource.connect(dest);
          audioTrack = dest.stream.getAudioTracks()[0];
          const computed = mergedBuffer.duration * 1000 + 800;
          durationMs = Math.min(Math.max(computed, MIN_REEL_DURATION_MS), MAX_REEL_DURATION_MS);
        }
      } catch {}
    }

    const bodyText = item.text;
    const fontFamily = item.type === 'quran' ? 'Amiri, Cairo, serif' : 'Cairo, sans-serif';
    const fontSize = bodyText.length > 260 ? 23 : bodyText.length > 150 ? 29 : 35;

    function wrapText(text, maxWidth) {
      ctx.font = `bold ${fontSize}px ${fontFamily}`;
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
      return lines;
    }
    const lines = wrapText(bodyText, 460);

    function renderFrame() {
      let drewVideo = false;
      if (tempVideo && tempVideo.readyState >= 2) {
        try {
          const vw = tempVideo.videoWidth || 540;
          const vh = tempVideo.videoHeight || 960;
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

      ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.textAlign = 'center';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.94)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 2;

      ctx.fillStyle = '#f6d365';
      ctx.font = `bold 29px ${fontFamily}`;
      ctx.fillText(item.badge, 270, 165);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${fontSize}px ${fontFamily}`;
      const lineHeight = fontSize * 1.75;
      const totalHeight = lines.length * lineHeight;
      let y = 470 - totalHeight / 2;
      for (const l of lines) {
        ctx.fillText(l, 270, y);
        y += lineHeight;
      }

      ctx.fillStyle = '#f6d365';
      ctx.font = 'bold 22px Cairo, sans-serif';
      ctx.fillText(item.surahName, 270, 795);

      ctx.fillStyle = '#f8fafc';
      ctx.font = '19px Cairo, sans-serif';
      ctx.fillText(item.reciterName, 270, 832);

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
    }

    renderFrame();

    const canvasStream = canvas.captureStream(24);
    const tracks = [...canvasStream.getVideoTracks()];
    if (audioTrack) tracks.push(audioTrack);
    const combinedStream = new MediaStream(tracks);

    const candidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp8,opus',
      'video/webm'
    ];
    const mimeType = candidates.find(t => MediaRecorder.isTypeSupported(t)) || '';
    const options = { videoBitsPerSecond: 1200000, audioBitsPerSecond: 96000 };
    if (mimeType) options.mimeType = mimeType;

    const recorder = new MediaRecorder(combinedStream, options);
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const resultPromise = new Promise((resolve) => {
      recorder.onstop = () => {
        const finalType = (recorder.mimeType || mimeType || 'video/mp4').split(';')[0];
        const ext = finalType.includes('mp4') ? 'mp4' : 'webm';
        const filename = `QuranReel_${Date.now()}.${ext}`;
        const blob = new Blob(chunks, { type: finalType });
        const file = new File([blob], filename, { type: finalType });
        const url = URL.createObjectURL(blob);
        resolve({ file, blob, url, filename });
      };
    });

    recorder.start();
    if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
    if (audioSource) {
      audioSource.start(0);
    } else if (dafDest && audioCtx) {
      const pattern = ['dum', null, 'tak', null, 'dum', null, 'tak', 'tak'];
      let step = 0;
      const hitNow = () => {
        const h = pattern[step % pattern.length];
        if (h) triggerDafHit(audioCtx, dafDest, audioCtx.currentTime, h);
        step++;
      };
      hitNow();
      recDafTimer = setInterval(hitNow, 430);
    }

    const startTime = performance.now();
    let lastDraw = 0;
    let lastSecShown = -1;

    function loop(now) {
      const elapsed = now - startTime;
      const remainingSec = Math.max(1, Math.ceil((durationMs - elapsed) / 1000));
      if (remainingSec !== lastSecShown) {
        lastSecShown = remainingSec;
        showToast(`جاري التجهيز... متبقي ${remainingSec} ثانية ⏳`, 0);
      }

      if (now - lastDraw >= 41) {
        renderFrame();
        lastDraw = now;
      }

      if (elapsed < durationMs) {
        requestAnimationFrame(loop);
      } else {
        if (recDafTimer) clearInterval(recDafTimer);
        if (audioSource) {
          try { audioSource.stop(); } catch {}
        }
        if (recorder.state !== 'inactive') recorder.stop();
      }
    }

    requestAnimationFrame(loop);
    return await resultPromise;
  } catch {
    showToast('حدث خطأ أثناء التجهيز، حاول مرة أخرى');
    return null;
  } finally {
    if (recDafTimer) clearInterval(recDafTimer);
    if (tempVideo) {
      tempVideo.pause();
      tempVideo.removeAttribute('src');
      tempVideo.load();
    }
    if (tempVideoUrl) URL.revokeObjectURL(tempVideoUrl);
    if (audioCtx) audioCtx.close().catch(() => {});
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
    isRecording = false;
    loadAndPlayVideoElement(activeCard);
  }
}

function triggerFileDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('✅ تم حفظ الفيديو في المعرض!');
}

function closeShareModal() {
  shareModal.classList.add('hidden');
  if (pendingShareData?.url) {
    URL.revokeObjectURL(pendingShareData.url);
  }
  pendingShareData = null;
}

btnNativeShare.addEventListener('click', async () => {
  if (!pendingShareData) return;
  const { file, shareText, url, filename } = pendingShareData;

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: 'ريلز القرآن والحِكم',
        text: shareText
      });
      closeShareModal();
      showToast('✅ تمت المشاركة بنجاح!');
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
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

async function createReelCard(tab) {
  const pool = tab === 'kids' ? KIDS_THEMES : BG_THEMES;
  const theme = pool[Math.floor(Math.random() * pool.length)];
  const [item, videoUrl] = await Promise.all([
    fetchItemByTab(tab),
    getPixabayVideo(theme)
  ]);

  const card = document.createElement('section');
  card.className = 'reel-card';
  card.style.background = `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`;
  if (videoUrl) card.dataset.videoUrl = videoUrl;

  let textClass = '';
  if (item.type === 'wisdom') textClass = 'wisdom-text';
  else if (item.type === 'kids') textClass = 'kids-text';
  else if (item.text.length > 260) textClass = 'long-text';
  else if (item.text.length > 140) textClass = 'medium-text';

  const savedReciter = getSavedReciterMode();
  const reciterSelectHtml = item.type === 'quran'
    ? `
      <select class="reciter-select" aria-label="اختر القارئ">
        <option value="auto" ${savedReciter === 'auto' ? 'selected' : ''}>تلقائي (عشوائي)</option>
        ${RECITERS.map(r => `
          <option value="${r.id}" ${savedReciter === r.id ? 'selected' : ''}>
            ${r.region} — ${r.name}
          </option>
        `).join('')}
      </select>
    `
    : '';

  card.innerHTML = `
    <div class="live-bg"></div>
    ${videoUrl ? `<video class="bg-video" muted loop playsinline preload="none"></video>` : ''}
    <div class="reel-content">
      <div class="reel-badge">${item.badge}</div>
      <div class="ayah-text ${textClass}">${item.text}</div>
      <div class="meta-pill">
        <span>${item.surahName}</span>
        <span class="meta-dot">•</span>
        <span class="reciter-label">${item.reciterName}</span>
      </div>
      ${reciterSelectHtml}
      <div class="bg-counter">مشهد: ${theme.label} • مدة ≥ 62ث</div>
    </div>
    <div class="side-actions">
      <button class="action-btn btn-share" type="button">
        <span class="action-icon share-icon">📤</span>
        <span>مشاركة فيديو</span>
      </button>
      <button class="action-btn btn-download" type="button">
        <span class="action-icon download-icon">⬇️</span>
        <span>حفظ</span>
      </button>
      <button class="action-btn btn-copy" type="button">
        <span class="action-icon">📋</span>
        <span>نسخ</span>
      </button>
    </div>
    <div class="play-indicator">▶️</div>
  `;

  card._item = item;

  const reciterSelect = card.querySelector('.reciter-select');
  if (reciterSelect) {
    reciterSelect.addEventListener('click', (e) => e.stopPropagation());
    reciterSelect.addEventListener('change', (e) => {
      e.stopPropagation();
      const chosenId = e.target.value;
      saveReciterMode(chosenId);

      const chosenReciter =
        chosenId === 'auto'
          ? RECITERS[Math.floor(Math.random() * RECITERS.length)]
          : (RECITERS.find(r => r.id === chosenId) || RECITERS[0]);

      item.reciterName = chosenReciter.name;
      if (item._clip) {
        item.audioUrls = buildQuranAudioUrls(item._clip, chosenReciter);
      }

      const labelEl = card.querySelector('.reciter-label');
      if (labelEl) labelEl.textContent = item.reciterName;

      if (activeCard === card) {
        playReelAudio(item, card);
      }
      showToast(`تم اختيار: ${item.reciterName}`);
    });
  }

  const indicator = card.querySelector('.play-indicator');
  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions, .reciter-select')) return;
    if (item.type === 'wisdom') {
      if (liveDafCtx) {
        stopLiveDaf();
        indicator.textContent = '⏸️';
      } else {
        startLiveDaf();
        indicator.textContent = '🥁';
      }
    } else if (!activeAudio) {
      playReelAudio(item, card);
      indicator.textContent = '🔊';
    } else if (activeAudio.paused) {
      activeAudio.play().catch(() => {});
      indicator.textContent = '▶️';
    } else {
      activeAudio.pause();
      indicator.textContent = '⏸️';
    }
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 650);
  });

  card.querySelector('.btn-share').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoUrl);
    if (!res) return;
    pendingShareData = {
      ...res,
      shareText: `${item.text}\n\n${item.surahName} — ${item.reciterName}`
    };
    toastEl.classList.add('hidden');
    shareModal.classList.remove('hidden');
  });

  card.querySelector('.btn-download').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoUrl);
    if (!res) return;
    triggerFileDownload(res.url, res.filename);
    setTimeout(() => URL.revokeObjectURL(res.url), 6000);
  });

  card.querySelector('.btn-copy').addEventListener('click', async (e) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(`${item.text}\n(${item.surahName})`);
    showToast('تم نسخ النص ✅');
  });

  return card;
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const card = entry.target;
    const vid = card.querySelector('.bg-video');
    if (entry.isIntersecting) {
      activeCard = card;
      if (!isRecording) {
        loadAndPlayVideoElement(card);
        playReelAudio(card._item, card);
      }

      const cards = [...reelsContainer.children];
      if (cards.indexOf(card) >= cards.length - 2 && !isLoadingMore) {
        loadMoreReels(2, currentTab);
      }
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

tabsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  const nextTab = btn.dataset.tab;
  if (nextTab === currentTab) return;

  currentTab = nextTab;
  tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
  stopActiveAudio();
  unloadAllBgVideos();
  reelsContainer.innerHTML = '';
  reelsContainer.scrollTop = 0;
  loadMoreReels(3, currentTab);
});

loadMoreReels(3, currentTab);