const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');
const tabsContainer = document.getElementById('category-tabs');
const shareModal = document.getElementById('share-modal');
const btnNativeShare = document.getElementById('btn-native-share');
const btnFallbackSave = document.getElementById('btn-fallback-save');
const btnCloseModal = document.getElementById('btn-close-modal');

// 1. القراء
const RECITERS = [
  { name: 'فارس عباد', folder: 'Fares_Abbad_64kbps' },
  { name: 'ياسر الدوسري', folder: 'Yasser_Ad-Dussary_128kbps' },
  { name: 'عبد الباسط عبد الصمد (مجود)', folder: 'Abdul_Basit_Mujawwad_128kbps' },
  { name: 'محمد صديق المنشاوي (مجود)', folder: 'Minshawy_Mujawwad_128kbps' },
  { name: 'مشاري راشد العفاسي', folder: 'Alafasy_128kbps' },
  { name: 'ماهر المعيقلي', folder: 'MaherAlMuaiqly128kbps' },
  { name: 'محمود خليل الحصري', folder: 'Husary_128kbps' },
  { name: 'سعود الشريم', folder: 'Saood_ash-Shuraym_128kbps' }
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

// 3. قسم آيات القرآن
const QURAN_CLIPS = [
  { surah: 93, start: 4, end: 7, name: 'سُورَةُ الضُّحَى' },
  { surah: 94, start: 1, end: 6, name: 'سُورَةُ الشَّرْحِ' },
  { surah: 103, start: 1, end: 3, name: 'سُورَةُ العَصْرِ' },
  { surah: 105, start: 1, end: 5, name: 'سُورَةُ الفِيلِ' },
  { surah: 108, start: 1, end: 3, name: 'سُورَةُ الكَوْثَرِ' },
  { surah: 112, start: 1, end: 4, name: 'سُورَةُ الإِخْلَاصِ' },
  { surah: 113, start: 1, end: 5, name: 'سُورَةُ الفَلَقِ' },
  { surah: 114, start: 1, end: 6, name: 'سُورَةُ النَّاسِ' },
  { surah: 2, start: 186, end: 186, name: 'سُورَةُ البَقَرَةِ' },
  { surah: 2, start: 286, end: 286, name: 'سُورَةُ البَقَرَةِ' },
  { surah: 13, start: 28, end: 28, name: 'سُورَةُ الرَّعْدِ' },
  { surah: 39, start: 53, end: 53, name: 'سُورَةُ الزُّمَرِ' },
  { surah: 65, start: 2, end: 3, name: 'سُورَةُ الطَّلَاقِ' },
  { surah: 3, start: 173, end: 174, name: 'سُورَةُ آلِ عِمْرَانَ' }
];

// 4. قسم الحِكم والمواعظ
const WISDOM_ITEMS = [
  { text: 'ما أُغلق بابٌ بعسرٍ إلا فُتح بابان بيسر، فثِق بتدبير الله ولا تستعجل.', author: 'حكمة اليوم' },
  { text: 'الهدوء الداخلي يبدأ في اللحظة التي تقرر فيها ألا تسمح لأي موقف أن يسرق سلام قلبك.', author: 'تأملات' },
  { text: 'الكلمة الطيبة صدقة لا تكلّفك شيئاً، لكنها قد ترمّم قلباً كاملاً في لحظة.', author: 'أثر طيب' },
  { text: 'لا تقارن بدايتك بموسم حصاد غيرك؛ لكل إنسان توقيته الذي كتبه الله له.', author: 'رسالة طمأنينة' },
  { text: 'العقل الهادئ يرى الحلول التي لا يراها العقل الغاضب، فتمهّل قبل أن تقرر.', author: 'حكمة عملية' },
  { text: 'من يتوكل على الله لا يخيب سعيه، حتى لو تأخرت النتيجة فهي تنضج في وقتها الأنسب.', author: 'يقين' },
  { text: 'أجمل ما تزرعه في يومك: ابتسامة صادقة، ودعوة بظهر الغيب، وإتقانٌ في عملك.', author: 'زاد اليوم' },
  { text: 'الصبر ليس مجرد انتظار، بل هو كيف تحافظ على أخلاقك وجمال روحك أثناء الانتظار.', author: 'روائع الحِكم' }
];

// 5. قسم قصص الأطفال (جاهز لإضافة ملفات صوتية وصور/فيديوهات مخصصة مستقبلاً)
const KIDS_STORIES = [
  {
    title: 'الأرنب الذكي والجزرة',
    text: 'وجد الأرنب الصغير «كريم» جزرة كبيرة في الغابة، لكنه لاحظ أن السلحفاة العجوز لم تجد طعامها. فكّر كريم للحظة، ثم قسّم الجزرة نصفين وأعطى السلحفاة نصفها. ابتسمت السلحفاة ودعت له، وشعر كريم أن طعم النصف الذي أكله كان ألذ من الجزرة كلها!',
    moral: 'العبرة: الكرم والمشاركة يملآن القلب سعادة ❤️',
    audioUrls: [] // يمكن وضع رابط ملف MP3 للراوي هنا مستقبلاً
  },
  {
    title: 'العصفور الذي لم يستسلم',
    text: 'حاول العصفور الصغير «زيكو» أن يبني عشه فوق الشجرة، لكن الرياح أسقطت الأغصان مرتين. بدل أن يبكي، لاحظ زيكو اتجاه الريح وبنى عشه في الجهة المحمية خلف الجذع الكبير، فصمد العش وأصبح أجمل بيت في الغابة!',
    moral: 'العبرة: الذكاء مع الصبر يحلّ أصعب المشكلات 🧠✨',
    audioUrls: []
  },
  {
    title: 'سرّ الصدق مع عمر',
    text: 'كسر «عمر» كوب أمه المفضل بالخطأ وهو يلعب بالكرة داخل الغرفة. خاف قليلاً، لكنه تذكّر أن الصدق ينجّي صاحبه، فذهب لأمه واعتذر بصدق وساعدها في تنظيف المكان. حضنته أمه وقالت له: أنا فخورة بشجاعتك وصدقك أكثر من الكوب!',
    moral: 'العبرة: الصدق شجاعة ويجعل الجميع يثق بك 🌟',
    audioUrls: []
  },
  {
    title: 'فريق النمل المتعاون',
    text: 'وجدت نملة صغيرة قطعة سكر ضخمة لم تستطع حملها وحدها. لم تتركها، بل نادت أصدقاءها وتعاونوا جميعاً فحملوها بسهولة إلى بيتهم قبل أن ينزل المطر.',
    moral: 'العبرة: التعاون يحوّل الصعب إلى سهل 🤝',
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

function showToast(msg, duration = 3200) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function pad3(n) {
  return String(n).padStart(3, '0');
}

async function getPixabayVideo(theme) {
  if (!videoPool[theme.query]) {
    try {
      const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(theme.query)}&per_page=10`;
      const res = await fetch(url);
      const data = await res.json();
      videoPool[theme.query] = (data.hits || [])
        .map(h => h.videos?.medium?.url || h.videos?.small?.url)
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
    const w = WISDOM_ITEMS[Math.floor(Math.random() * WISDOM_ITEMS.length)];
    return {
      type: 'wisdom',
      badge: '✦ حِكْمَةٌ وَأَثَرٌ ✦',
      text: w.text,
      surahName: w.author,
      reciterName: 'تأمل وشارك الخير',
      audioUrls: []
    };
  }

  if (tab === 'kids') {
    const k = KIDS_STORIES[Math.floor(Math.random() * KIDS_STORIES.length)];
    return {
      type: 'kids',
      badge: `🧸 ${k.title}`,
      text: k.text,
      surahName: k.moral,
      reciterName: 'قصص الأطفال التربوية',
      audioUrls: k.audioUrls || []
    };
  }

  // القسم الافتراضي: آيات القرآن
  const clip = QURAN_CLIPS[Math.floor(Math.random() * QURAN_CLIPS.length)];
  const reciter = RECITERS[Math.floor(Math.random() * RECITERS.length)];
  const ayahsText = [];
  const audioUrls = [];

  for (let a = clip.start; a <= clip.end; a++) {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
      const json = await res.json();
      if (json?.data?.text) ayahsText.push(json.data.text);
    } catch {}
    audioUrls.push(`https://everyayah.com/data/${reciter.folder}/${pad3(clip.surah)}${pad3(a)}.mp3`);
  }

  const fullText = ayahsText.length ? `﴿ ${ayahsText.join(' ۝ ')} ﴾` : '﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾';
  const rangeLabel = clip.start === clip.end ? `آية ${clip.start}` : `آيات ${clip.start}-${clip.end}`;

  return {
    type: 'quran',
    badge: '﴿ وَذَكِّرْ ﴾',
    text: fullText,
    surahName: `${clip.name} • ${rangeLabel}`,
    reciterName: reciter.name,
    audioUrls
  };
}

function stopActiveAudio() {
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
    // قراءة صوتية تلقائية لقصص الأطفال لحين إضافة تسجيلاتك الخاصة
    const utter = new SpeechSynthesisUtterance(`${item.text}. ${item.surahName}`);
    utter.lang = 'ar-EG';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }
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
  const channels = Math.max(...buffers.map(b => b.numberOfChannels));
  const totalLength = buffers.reduce((sum, b) => sum + b.length, 0);
  const merged = audioCtx.createBuffer(channels, totalLength, sampleRate);

  let offset = 0;
  for (const buf of buffers) {
    for (let ch = 0; ch < channels; ch++) {
      const srcData = buf.getChannelData(Math.min(ch, buf.numberOfChannels - 1));
      merged.getChannelData(ch).set(srcData, offset);
    }
    offset += buf.length;
  }
  return merged;
}

// توليد ملف الفيديو كامل (بدون تقطيع لمنع مشكلة القص في فيسبوك)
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
  showToast('جاري تجهيز الفيديو بالصوت والخلفية الطبيعية... ⏳', 25000);

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 1280;
    const ctx = canvas.getContext('2d');

    // 1. تحميل فيديو الخلفية الطبيعية كـ Blob
    let tempVideo = null;
    const tempVideoUrl = await loadVideoAsBlobUrl(videoUrl);
    if (tempVideoUrl) {
      tempVideo = document.createElement('video');
      tempVideo.src = tempVideoUrl;
      tempVideo.muted = true;
      tempVideo.loop = true;
      tempVideo.playsInline = true;
      await new Promise(resolve => {
        tempVideo.oncanplay = resolve;
        tempVideo.onerror = resolve;
        setTimeout(resolve, 4500);
      });
      await tempVideo.play().catch(() => {});
    }

    // 2. تجهيز الصوت الكامل (الآية كاملة بدون قص)
    let audioCtx = null;
    let audioSource = null;
    let audioTrack = null;
    let durationMs = 7500;

    if (item.audioUrls && item.audioUrls.length) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioCtx();
        const mergedBuffer = await buildMergedAudio(audioCtx, item.audioUrls);
        if (mergedBuffer) {
          const dest = audioCtx.createMediaStreamDestination();
          audioSource = audioCtx.createBufferSource();
          audioSource.buffer = mergedBuffer;
          audioSource.connect(dest);
          audioTrack = dest.stream.getAudioTracks()[0];
          // المدة الكاملة للتلاوة + 500 مللي ثانية أمان في النهاية
          durationMs = Math.min(Math.max(mergedBuffer.duration * 1000 + 500, 5000), 35000);
        }
      } catch {}
    }

    // 3. تقسيم النص
    const bodyText = item.text;
    const fontFamily = item.type === 'quran' ? 'Amiri, Cairo, serif' : 'Cairo, sans-serif';
    const fontSize = bodyText.length > 260 ? 30 : bodyText.length > 150 ? 38 : 46;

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
    const lines = wrapText(bodyText, 600);

    function renderFrame() {
      let drewVideo = false;
      if (tempVideo && tempVideo.readyState >= 2) {
        try {
          const vw = tempVideo.videoWidth || 720;
          const vh = tempVideo.videoHeight || 1280;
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
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 3;

      ctx.fillStyle = '#f6d365';
      ctx.font = `bold 38px ${fontFamily}`;
      ctx.fillText(item.badge, 360, 220);

      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${fontSize}px ${fontFamily}`;
      const lineHeight = fontSize * 1.75;
      const totalHeight = lines.length * lineHeight;
      let y = 620 - totalHeight / 2;
      for (const l of lines) {
        ctx.fillText(l, 360, y);
        y += lineHeight;
      }

      ctx.fillStyle = '#f6d365';
      ctx.font = 'bold 28px Cairo, sans-serif';
      ctx.fillText(item.surahName, 360, 1050);

      ctx.fillStyle = '#f8fafc';
      ctx.font = '24px Cairo, sans-serif';
      ctx.fillText(item.reciterName, 360, 1098);

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
    }

    // رسم أول إطار قبل بدء التسجيل لضمان ترويسة سليمة لفيسبوك
    renderFrame();

    const canvasStream = canvas.captureStream(30);
    const tracks = [...canvasStream.getVideoTracks()];
    if (audioTrack) tracks.push(audioTrack);
    const combinedStream = new MediaStream(tracks);

    // اختيار أفضل صيغة متوافقة مع فيسبوك بدون تقطيع
    const candidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp8,opus',
      'video/webm'
    ];
    const mimeType = candidates.find(t => MediaRecorder.isTypeSupported(t)) || '';
    const options = { videoBitsPerSecond: 2500000, audioBitsPerSecond: 128000 };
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

        if (tempVideoUrl) URL.revokeObjectURL(tempVideoUrl);
        if (audioCtx) audioCtx.close().catch(() => {});
        resolve({ file, blob, url, filename });
      };
    });

    // بدء التسجيل بدون timeslice (ملف واحد متماسك لفيسبوك)
    recorder.start();
    if (audioSource) {
      if (audioCtx.state === 'suspended') await audioCtx.resume();
      audioSource.start(0);
    }

    const startTime = performance.now();
    const timer = setInterval(() => {
      renderFrame();
      if (performance.now() - startTime >= durationMs) {
        clearInterval(timer);
        if (audioSource) {
          try { audioSource.stop(); } catch {}
        }
        if (tempVideo) tempVideo.pause();
        if (recorder.state !== 'inactive') recorder.stop();
      }
    }, 33);

    return await resultPromise;
  } finally {
    isRecording = false;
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

  // بديل تلقائي إذا لم يدعم المتصفح مشاركة الملفات
  triggerFileDownload(url, filename);
  closeShareModal();
});

btnFallbackSave.addEventListener('click', () => {
  if (!pendingShareData) return;
  triggerFileDownload(pendingShareData.url, pendingShareData.filename);
  closeShareModal();
});

btnCloseModal.addEventListener('click', closeShareModal);

// إنشاء بطاقة ريل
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

  let textClass = '';
  if (item.type === 'wisdom') textClass = 'wisdom-text';
  else if (item.type === 'kids') textClass = 'kids-text';
  else if (item.text.length > 260) textClass = 'long-text';
  else if (item.text.length > 140) textClass = 'medium-text';

  card.innerHTML = `
    <div class="live-bg"></div>
    ${videoUrl ? `<video class="bg-video" src="${videoUrl}" autoplay muted loop playsinline></video>` : ''}
    <div class="reel-content">
      <div class="reel-badge">${item.badge}</div>
      <div class="ayah-text ${textClass}">${item.text}</div>
      <div class="meta-pill">
        <span>${item.surahName}</span>
        <span class="meta-dot">•</span>
        <span>${item.reciterName}</span>
      </div>
      <div class="bg-counter">مشهد: ${theme.label}</div>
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

  const indicator = card.querySelector('.play-indicator');
  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions')) return;
    if (!activeAudio) {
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

  // مشاركة الفيديو مباشرة (فيسبوك / تيك توك) بدون حفظ في المعرض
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

  // حفظ في المعرض
  card.querySelector('.btn-download').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoUrl);
    if (!res) return;
    triggerFileDownload(res.url, res.filename);
    setTimeout(() => URL.revokeObjectURL(res.url), 6000);
  });

  // نسخ النص
  card.querySelector('.btn-copy').addEventListener('click', async (e) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(`${item.text}\n(${item.surahName})`);
    showToast('تم نسخ النص ✅');
  });

  return card;
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const card = entry.target;
      activeCard = card;
      const vid = card.querySelector('.bg-video');
      if (vid) vid.play().catch(() => {});
      playReelAudio(card._item, card);

      const cards = [...reelsContainer.children];
      if (cards.indexOf(card) >= cards.length - 2 && !isLoadingMore) {
        loadMoreReels(3, currentTab);
      }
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

// التبديل بين الأقسام (آيات / حكم / قصص أطفال)
tabsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  const nextTab = btn.dataset.tab;
  if (nextTab === currentTab) return;

  currentTab = nextTab;
  tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
  stopActiveAudio();
  reelsContainer.innerHTML = '';
  reelsContainer.scrollTop = 0;
  loadMoreReels(4, currentTab);
});

loadMoreReels(4, currentTab);