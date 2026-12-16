const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');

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

// 3. آيات مختارة (قصيرة ومؤثرة للريلز)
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

let videoPool = {};
let activeAudio = null;
let activeCard = null;
let isLoadingMore = false;

function showToast(msg, duration = 3000) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function pad3(n) {
  return String(n).padStart(3, '0');
}

// جلب فيديو طبيعي من Pixabay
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

// جلب نص الآيات وروابط الصوت
async function fetchQuranItem() {
  const clip = QURAN_CLIPS[Math.floor(Math.random() * QURAN_CLIPS.length)];
  const reciter = RECITERS[Math.floor(Math.random() * RECITERS.length)];
  const ayahsText = [];
  const audioUrls = [];

  for (let a = clip.start; a <= clip.end; a++) {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
      const json = await res.json();
      if (json?.data?.text) {
        ayahsText.push(json.data.text);
      }
    } catch {
      // تجاهل خطأ آية فردية
    }
    audioUrls.push(`https://everyayah.com/data/${reciter.folder}/${pad3(clip.surah)}${pad3(a)}.mp3`);
  }

  const fullText = ayahsText.length ? `﴿ ${ayahsText.join(' ۝ ')} ﴾` : '﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾';
  const rangeLabel = clip.start === clip.end ? `آية ${clip.start}` : `آيات ${clip.start}-${clip.end}`;

  return {
    type: 'quran',
    text: fullText,
    surahName: `${clip.name} • ${rangeLabel}`,
    reciterName: reciter.name,
    audioUrls
  };
}

// تشغيل التلاوة المتسلسلة للريل النشط
function stopActiveAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
}

function playReelAudio(urls, card) {
  stopActiveAudio();
  if (!urls || !urls.length) return;
  let idx = 0;
  const audio = new Audio();
  audio.preload = 'auto';
  activeAudio = audio;

  const playNext = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    audio.src = urls[idx];
    audio.play().catch(() => {});
  };

  audio.onended = () => {
    idx = (idx + 1) % urls.length;
    playNext();
  };

  playNext();
}

// تحميل الفيديو كـ Blob لتفادي حظر CORS على الـ Canvas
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

// دمج الصوتيات في AudioBuffer واحد لمعرفة المدة الدقيقة ودمجها مع الفيديو
async function buildMergedAudio(audioCtx, urls) {
  const buffers = [];
  for (const u of urls) {
    try {
      const res = await fetch(u, { mode: 'cors' });
      if (!res.ok) continue;
      const arr = await res.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arr);
      buffers.push(decoded);
    } catch {
      // استكمال حتى لو تعذر تحميل ملف صوتي
    }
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

// دالة تنزيل الريل (فيديو طبيعي + صوت القارئ + النص بصيغة MP4)
async function downloadReelVideo(item, bg, videoUrl) {
  if (typeof MediaRecorder === 'undefined') {
    showToast('متصفحك لا يدعم تسجيل الفيديو مباشرة');
    return;
  }

  showToast('جاري تجهيز الفيديو بالصوت والخلفية... انتظر لحظات ⏳', 15000);

  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  // 1) تجهيز الفيديو الطبيعي كـ Blob
  let tempVideo = null;
  let tempVideoUrl = await loadVideoAsBlobUrl(videoUrl);
  if (tempVideoUrl) {
    tempVideo = document.createElement('video');
    tempVideo.src = tempVideoUrl;
    tempVideo.muted = true;
    tempVideo.loop = true;
    tempVideo.playsInline = true;
    await new Promise(resolve => {
      tempVideo.oncanplay = resolve;
      tempVideo.onerror = resolve;
      setTimeout(resolve, 4000);
    });
    await tempVideo.play().catch(() => {});
  }

  // 2) تجهيز الصوت عبر Web Audio API
  let audioCtx = null;
  let audioSource = null;
  let audioTrack = null;
  let durationMs = 7000;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
    const mergedBuffer = await buildMergedAudio(audioCtx, item.audioUrls || []);
    if (mergedBuffer) {
      const dest = audioCtx.createMediaStreamDestination();
      audioSource = audioCtx.createBufferSource();
      audioSource.buffer = mergedBuffer;
      audioSource.connect(dest);
      audioTrack = dest.stream.getAudioTracks()[0];
      // مدة الفيديو = مدة التلاوة (بحد أدنى 5 ثواني وبحد أقصى 25 ثانية)
      durationMs = Math.min(Math.max(mergedBuffer.duration * 1000, 5000), 25000);
    }
  } catch {
    // التسجيل بدون صوت إذا رفض المتصفح
  }

  // 3) دمج مسار الفيديو + مسار الصوت
  const canvasStream = canvas.captureStream(30);
  const tracks = [...canvasStream.getVideoTracks()];
  if (audioTrack) tracks.push(audioTrack);
  const combinedStream = new MediaStream(tracks);

  // 4) اختيار أفضل صيغة MP4 مدعومة
  const candidates = [
    'video/mp4;codecs=avc1,mp4a.40.2',
    'video/mp4;codecs=avc1',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm'
  ];
  const mimeType = candidates.find(t => MediaRecorder.isTypeSupported(t)) || '';
  const recorder = mimeType
    ? new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: 2500000 })
    : new MediaRecorder(combinedStream);

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  recorder.onstop = () => {
    const finalType = mimeType || 'video/mp4';
    const blob = new Blob(chunks, { type: finalType });
    const url = URL.createObjectURL(blob);
    const ext = finalType.includes('mp4') ? 'mp4' : 'webm';
    const a = document.createElement('a');
    a.href = url;
    a.download = `QuranReel_${Date.now()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 5000);
    if (tempVideoUrl) URL.revokeObjectURL(tempVideoUrl);
    if (audioCtx) audioCtx.close().catch(() => {});
    showToast('✅ تم تنزيل الفيديو بنجاح!');
  };

  // تقسيم النص لسطور
  function wrapText(text, maxWidth, fontSize) {
    ctx.font = `bold ${fontSize}px Amiri, Cairo, serif`;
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

  const bodyText = item.text;
  const fontSize = bodyText.length > 260 ? 32 : bodyText.length > 140 ? 40 : 48;
  const lines = wrapText(bodyText, 600, fontSize);

  // بدء التسجيل والصوت معاً
  recorder.start(200);
  if (audioSource) {
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    audioSource.start(0);
  }

  const startTime = performance.now();

  function drawFrame(now) {
    const elapsed = now - startTime;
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
      } catch {
        drewVideo = false;
      }
    }

    if (!drewVideo) {
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, bg.colors[0]);
      grad.addColorStop(1, bg.colors[1]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // طبقة تعتيم سينمائية خفيفة لوضوح النص
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // إعداد ظل قوي للنص (بدون مربع عازل)
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.92)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 3;

    // العنوان العلوي
    ctx.fillStyle = '#f6d365';
    ctx.font = 'bold 38px Amiri, Cairo, serif';
    ctx.fillText('﴿ وَذَكِّرْ ﴾', 360, 230);

    // نص الآية
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${fontSize}px Amiri, Cairo, serif`;
    const lineHeight = fontSize * 1.75;
    const totalHeight = lines.length * lineHeight;
    let y = 620 - totalHeight / 2;
    for (const l of lines) {
      ctx.fillText(l, 360, y);
      y += lineHeight;
    }

    // اسم السورة والقارئ
    ctx.fillStyle = '#f6d365';
    ctx.font = 'bold 30px Cairo, sans-serif';
    ctx.fillText(item.surahName, 360, 1050);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '26px Cairo, sans-serif';
    ctx.fillText(item.reciterName, 360, 1100);

    // إعادة ضبط الظل
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    if (elapsed < durationMs) {
      requestAnimationFrame(drawFrame);
    } else {
      if (audioSource) {
        try { audioSource.stop(); } catch {}
      }
      if (tempVideo) tempVideo.pause();
      recorder.stop();
    }
  }

  requestAnimationFrame(drawFrame);
}

// إنشاء بطاقة ريل جديدة
async function createReelCard() {
  const theme = BG_THEMES[Math.floor(Math.random() * BG_THEMES.length)];
  const [item, videoUrl] = await Promise.all([
    fetchQuranItem(),
    getPixabayVideo(theme)
  ]);

  const card = document.createElement('section');
  card.className = 'reel-card';
  card.style.background = `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`;

  const sizeClass = item.text.length > 260 ? 'long-text' : item.text.length > 140 ? 'medium-text' : '';

  card.innerHTML = `
    <div class="live-bg"></div>
    ${videoUrl ? `<video class="bg-video" src="${videoUrl}" autoplay muted loop playsinline></video>` : ''}
    <div class="reel-content">
      <div class="reel-badge">﴿ وَذَكِّرْ ﴾</div>
      <div class="ayah-text ${sizeClass}">${item.text}</div>
      <div class="meta-pill">
        <span>${item.surahName}</span>
        <span class="meta-dot">•</span>
        <span>${item.reciterName}</span>
      </div>
      <div class="bg-counter">مشهد: ${theme.label}</div>
    </div>
    <div class="side-actions">
      <button class="action-btn btn-download" type="button">
        <span class="action-icon download-icon">⬇️</span>
        <span>فيديو</span>
      </button>
      <button class="action-btn btn-share" type="button">
        <span class="action-icon share-icon">📤</span>
        <span>مشاركة</span>
      </button>
      <button class="action-btn btn-copy" type="button">
        <span class="action-icon">📋</span>
        <span>نسخ</span>
      </button>
    </div>
    <div class="play-indicator">▶️</div>
  `;

  card._item = item;
  card._theme = theme;
  card._videoUrl = videoUrl;

  const indicator = card.querySelector('.play-indicator');
  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions')) return;
    if (!activeAudio) {
      playReelAudio(item.audioUrls, card);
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

  card.querySelector('.btn-download').addEventListener('click', (e) => {
    e.stopPropagation();
    downloadReelVideo(item, theme, videoUrl);
  });

  card.querySelector('.btn-share').addEventListener('click', async (e) => {
    e.stopPropagation();
    const shareText = `${item.text}\n\n${item.surahName} — ${item.reciterName}`;
    if (navigator.share) {
      navigator.share({ title: 'ريلز القرآن', text: shareText, url: location.href }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(shareText);
      showToast('تم نسخ الآية للمشاركة ✅');
    }
  });

  card.querySelector('.btn-copy').addEventListener('click', async (e) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(`${item.text}\n(${item.surahName})`);
    showToast('تم نسخ الآية ✅');
  });

  return card;
}

// مراقبة الريل النشط لتشغيل صوته وتحميل المزيد
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const card = entry.target;
      activeCard = card;
      const vid = card.querySelector('.bg-video');
      if (vid) vid.play().catch(() => {});
      playReelAudio(card._item?.audioUrls, card);

      // تحميل ريلز إضافية قبل الوصول للنهاية
      const cards = [...reelsContainer.children];
      if (cards.indexOf(card) >= cards.length - 2 && !isLoadingMore) {
        loadMoreReels(3);
      }
    }
  }
}, { threshold: 0.65 });

async function loadMoreReels(count = 3) {
  isLoadingMore = true;
  for (let i = 0; i < count; i++) {
    const card = await createReelCard();
    reelsContainer.appendChild(card);
    observer.observe(card);
  }
  isLoadingMore = false;
}

loadMoreReels(4);
