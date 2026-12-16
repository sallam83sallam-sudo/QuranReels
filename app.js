const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');

// 1. الـ 8 قراء
const RECITERS = [
  { name: 'فارس عباد', folder: 'Fares_Abbad_64kbps' },
  { name: 'ياسر الدوسري', folder: 'Yasser_Ad-Dussary_128kbps' },
  { name: 'عبد الباسط عبد الصمد (مجود)', folder: 'Abdul_Basit_Mujawwad_128kbps' },
  { name: 'محمد صديق المنشاوي (مجود)', folder: 'Minshawy_Mujawwad_128kbps' },
  { name: 'ناصر القطامي', folder: 'Nasser_Alqatami_128kbps' },
  { name: 'ماهر المعيقلي', folder: 'MaherAlMuaiqly128kbps' },
  { name: 'أحمد العجمي', folder: 'Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net' },
  { name: 'سعد الغامدي', folder: 'Ghamadi_40kbps' }
];

// 2. مكتبة الحكم والمواعظ
const WISDOM_LIST = [
  { text: 'لا تحزن إن الله معنا؛ ما خاب عبدٌ فوض أمره لربه وتوكل عليه.', author: 'موعظة إيمانية' },
  { text: 'من أصلح سريرته أصلح الله علانيته، ومن أصلح ما بينه وبين الله أصلح الله ما بينه وبين الناس.', author: 'عمر بن الخطاب رضي الله عنه' },
  { text: 'دع الأيام تفعل ما تشاء، وطب نفساً إذا حكم القضاء.', author: 'الإمام الشافعي' },
  { text: 'في القلب شعثٌ لا يلمّه إلا الإقبال على الله، وفيه وحشةٌ لا يزيلها إلا الأنس به.', author: 'ابن القيم' },
  { text: 'إنما الدنيا حلم، والآخرة يقظة، والموت متوسط بينهما.', author: 'الحسن البصري' },
  { text: 'إذا ضاقت بك الدنيا فقل: يا حي يا قيوم برحمتك أستغيث، فإن الفرج قريب.', author: 'تذكرة' },
  { text: 'الرزق مقسوم، والأجل محتوم، والهم لا يغيّر من القدر شيئاً، فاستعن بالله ولا تعجز.', author: 'حكمة' },
  { text: 'أكثروا من الاستغفار، فإنكم لا تدرون متى تنزل الرحمة.', author: 'الحسن البصري' },
  { text: 'من لزم الحمد تتابعت عليه الخيرات، ومن لزم الاستغفار فُتحت له المغاليق.', author: 'ابن القيم' },
  { text: 'القلوب أوعية، فخيرها أوعاها للخير، فاملأ قلبك بحب الله وذكره.', author: 'علي بن أبي طالب رضي الله عنه' }
];

// 3. مشاهد الفيديوهات الحقيقية من Pixabay
const VIDEO_THEMES = [
  { query: 'sea waves', label: 'بحر' },
  { query: 'rain window', label: 'مطر' },
  { query: 'moon night sky', label: 'قمر وليل' },
  { query: 'sunrise dawn', label: 'فجر وشروق' },
  { query: 'green field nature', label: 'حقول وطبيعة' },
  { query: 'night driving road', label: 'قيادة ليلية' },
  { query: 'clouds sky', label: 'سحاب وسماء' },
  { query: 'forest river', label: 'غابة ونهر' }
];

let videoPool = [];
let videoPoolIndex = 0;
let themeIndex = 0;

async function refillVideoPool() {
  if (!PIXABAY_API_KEY || PIXABAY_API_KEY.includes('الصق')) return;

  const theme = VIDEO_THEMES[themeIndex % VIDEO_THEMES.length];
  themeIndex++;

  try {
    const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(theme.query)}&per_page=15&safesearch=true`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.hits && data.hits.length > 0) {
      const items = data.hits
        .map(h => ({
          url: h.videos?.medium?.url || h.videos?.small?.url || h.videos?.tiny?.url,
          label: theme.label
        }))
        .filter(v => v.url);

      // خلط عشوائي خفيف
      items.sort(() => Math.random() - 0.5);
      videoPool.push(...items);
    }
  } catch (e) {
    console.warn('Pixabay fetch error:', e);
  }
}

async function getNextBackgroundVideo() {
  if (videoPoolIndex >= videoPool.length - 3) {
    await refillVideoPool();
  }
  if (videoPool.length === 0) {
    return { url: null, label: 'خلفية هادئة' };
  }
  const item = videoPool[videoPoolIndex % videoPool.length];
  videoPoolIndex++;
  return item;
}

// خلفية احتياطية أثناء تحميل الفيديو
let bgSequenceIndex = 0;
function getFallbackGradient() {
  const idx = bgSequenceIndex++;
  const h1 = (idx * 23) % 360;
  const h2 = (h1 + 45) % 360;
  const c1 = `hsl(${h1}, 65%, 18%)`;
  const c2 = `hsl(${h2}, 70%, 28%)`;
  return { colors: [c1, c2], gradient: `linear-gradient(135deg, ${c1}, ${c2})` };
}

let currentAudio = new Audio();
let currentPlaylist = [];
let currentTrackIdx = 0;
let totalReelsCreated = 0;
let wisdomIndex = 0;
let isLoadingMore = false;

currentAudio.addEventListener('ended', () => {
  if (currentTrackIdx + 1 < currentPlaylist.length) {
    currentTrackIdx++;
    currentAudio.src = currentPlaylist[currentTrackIdx];
    currentAudio.play().catch(() => {});
  }
});

function playPlaylist(urls) {
  currentAudio.pause();
  if (!urls || urls.length === 0) return;
  currentPlaylist = urls;
  currentTrackIdx = 0;
  currentAudio.src = currentPlaylist[0];
  currentAudio.play().catch(() => {});
}

function showToast(msg, duration = 2800) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function pad3(num) {
  return String(num).padStart(3, '0');
}

async function fetchQuranReelData() {
  const reciter = RECITERS[Math.floor(Math.random() * RECITERS.length)];
  const pickShortSurah = Math.random() < 0.25;

  let surahNumber;
  if (pickShortSurah) {
    const shortSurahs = [103, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114];
    surahNumber = shortSurahs[Math.floor(Math.random() * shortSurahs.length)];
  } else {
    surahNumber = Math.floor(Math.random() * 114) + 1;
  }

  const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`);
  const json = await res.json();
  const surah = json.data;
  const allAyahs = surah.ayahs;

  let selectedAyahs = [];
  if (allAyahs.length <= 7) {
    selectedAyahs = allAyahs;
  } else {
    const startIdx = Math.floor(Math.random() * allAyahs.length);
    let combinedLength = 0;
    for (let i = startIdx; i < allAyahs.length && selectedAyahs.length < 4; i++) {
      selectedAyahs.push(allAyahs[i]);
      combinedLength += allAyahs[i].text.length;
      if (combinedLength >= 150) break;
    }
  }

  const fullText = selectedAyahs.map(a => a.text).join(' ۝ ');
  const firstNum = selectedAyahs[0].numberInSurah;
  const lastNum = selectedAyahs[selectedAyahs.length - 1].numberInSurah;

  const surahLabel = allAyahs.length <= 7
    ? `${surah.name} (كاملة)`
    : (firstNum === lastNum
        ? `${surah.name} • آية ${firstNum}`
        : `${surah.name} • آيات ${firstNum}-${lastNum}`);

  const surahPadded = pad3(surah.number);
  const audioUrls = selectedAyahs.map(a =>
    `https://everyayah.com/data/${reciter.folder}/${surahPadded}${pad3(a.numberInSurah)}.mp3`
  );

  return {
    type: 'quran',
    text: fullText,
    surahName: surahLabel,
    reciterName: reciter.name,
    audioUrls
  };
}

// دالة تنزيل الفيديو على التليفون (ترسم فيديو الخلفية الحقيقي + النص)
async function downloadReelVideo(item, bg, videoEl) {
  if (typeof MediaRecorder === 'undefined') {
    showToast('متصفحك لا يدعم تسجيل الفيديو، جرّب Chrome');
    return;
  }

  showToast('جاري تجهيز الفيديو للتنزيل (6 ثوانٍ)...', 6500);

  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  const titleText = item.type === 'quran' ? '﴿ وَذَكِّرْ ﴾' : '✨ حكمة وموعظة ✨';
  const bodyText = item.type === 'quran' ? `﴿ ${item.text} ﴾` : `" ${item.text} "`;
  const footerText = item.type === 'quran' ? `${item.surahName} • ${item.reciterName}` : item.author;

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

  const fontSize = bodyText.length > 260 ? 30 : (bodyText.length > 140 ? 38 : 46);
  const lines = wrapText(bodyText, 580, fontSize);

  const stream = canvas.captureStream(30);
const mimeType = MediaRecorder.isTypeSupported('video/mp4;codecs=avc1')
    ? 'video/mp4;codecs=avc1'
    : MediaRecorder.isTypeSupported('video/mp4')
      ? 'video/mp4'
      : 'video/webm';

  const recorder = new MediaRecorder(stream, { mimeType });
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';
    a.download = `QuranReel_${Date.now()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    showToast('تم تنزيل الفيديو على جهازك بنجاح ✓');
  };

  recorder.start(200);

  const startTime = performance.now();
  const durationMs = 6000;

  function drawFrame(now) {
    const elapsed = now - startTime;

    let drewVideo = false;
    if (false && videoEl && videoEl.readyState >= 2) {
      try {
        const vw = videoEl.videoWidth || 720;
        const vh = videoEl.videoHeight || 1280;
        const scale = Math.max(canvas.width / vw, canvas.height / vh);
        const w = vw * scale;
        const h = vh * scale;
        ctx.drawImage(videoEl, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
        drewVideo = true;
      } catch (_) {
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

    // طبقة تعتيم خفيفة عشان الكلام يبان واضح
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f6d365';
    ctx.font = 'bold 38px Amiri, Cairo, serif';
    ctx.fillText(titleText, 360, 230);

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${fontSize}px Amiri, Cairo, serif`;
    const lineHeight = fontSize * 1.65;
    const totalHeight = lines.length * lineHeight;
    let y = 640 - totalHeight / 2;
    for (const l of lines) {
      ctx.fillText(l, 360, y);
      y += lineHeight;
    }

    ctx.fillStyle = '#f6d365';
    ctx.font = 'bold 28px Cairo, sans-serif';
    ctx.fillText(footerText, 360, 1080);

    if (elapsed < durationMs) {
      requestAnimationFrame(drawFrame);
    } else {
      recorder.stop();
    }
  }

  requestAnimationFrame(drawFrame);
}

async function createReelElement(item) {
  const bg = getFallbackGradient();
  const bgVideo = await getNextBackgroundVideo();
  const reelIdx = totalReelsCreated++;

  const card = document.createElement('section');
  card.className = 'reel-card';
  card.dataset.index = reelIdx;
  card._audioUrls = item.audioUrls || [];

  let textSizeClass = '';
  if (item.type === 'wisdom') {
    textSizeClass = 'wisdom-text';
  } else if (item.text.length > 260) {
    textSizeClass = 'long-text';
  } else if (item.text.length > 130) {
    textSizeClass = 'medium-text';
  }

  const badgeText = item.type === 'quran' ? '﴿ وَذَكِّرْ ﴾' : '✨ حكمة وموعظة ✨';
  const displayText = item.type === 'quran' ? `﴿ ${item.text} ﴾` : `" ${item.text} "`;
  const metaHtml = item.type === 'quran'
    ? `<span>${item.surahName}</span><span class="meta-dot">•</span><span>${item.reciterName}</span>`
    : `<span>${item.author}</span>`;

  const videoHtml = bgVideo.url
    ? `<video class="bg-video" src="${bgVideo.url}" autoplay loop muted playsinline ></video>`
    
    : '';

  card.innerHTML = `
    <div class="live-bg" style="background-image: ${bg.gradient};"></div>
    ${videoHtml}
    <div class="play-indicator">🔊</div>
    <div class="reel-content">
      <div class="reel-badge">${badgeText}</div>
      <div class="ayah-text ${textSizeClass}">${displayText}</div>
      <div>
        <div class="meta-pill">${metaHtml}</div>
        <div class="bg-counter">مشهد: ${bgVideo.label}</div>
      </div>
    </div>
    <div class="side-actions">
      <button class="action-btn download-btn" title="تنزيل فيديو">
        <div class="action-icon download-icon">📥</div>
        <span>فيديو</span>
      </button>
      <button class="action-btn share-btn" title="مشاركة">
        <div class="action-icon share-icon">📤</div>
        <span>مشاركة</span>
      </button>
      <button class="action-btn copy-btn" title="نسخ">
        <div class="action-icon">📋</div>
        <span>نسخ</span>
      </button>
    </div>
  `;

  const videoEl = card.querySelector('.bg-video');

  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions')) return;
    if (!card._audioUrls.length) return;

    const indicator = card.querySelector('.play-indicator');
    if (!currentAudio.paused) {
      currentAudio.pause();
      indicator.textContent = '⏸️';
    } else {
      playPlaylist(card._audioUrls);
      indicator.textContent = '🔊';
    }
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 700);
  });

  card.querySelector('.download-btn').addEventListener('click', () => {
    downloadReelVideo(item, bg, videoEl);
  });

  card.querySelector('.share-btn').addEventListener('click', async () => {
    const shareText = item.type === 'quran'
      ? `﴿ ${item.text} ﴾\n— ${item.surahName} (${item.reciterName})`
      : `"${item.text}"\n— ${item.author}`;

    if (navigator.share) {
      try { await navigator.share({ title: 'ريلز القرآن', text: shareText }); } catch (_) {}
    } else {
      navigator.clipboard.writeText(shareText);
      showToast('تم نسخ النص للمشاركة');
    }
  });

  card.querySelector('.copy-btn').addEventListener('click', () => {
    const copyText = item.type === 'quran'
      ? `﴿ ${item.text} ﴾ — ${item.surahName}`
      : `"${item.text}" — ${item.author}`;
    navigator.clipboard.writeText(copyText);
    showToast('تم نسخ النص بنجاح ✓');
  });

  reelsContainer.appendChild(card);
  observer.observe(card);
}

async function loadMoreReels() {
  if (isLoadingMore) return;
  isLoadingMore = true;

  try {
    for (let i = 0; i < 3; i++) {
      const reel = await fetchQuranReelData();
      await createReelElement(reel);
    }
    const wisdom = WISDOM_LIST[wisdomIndex % WISDOM_LIST.length];
    wisdomIndex++;
    await createReelElement({ type: 'wisdom', text: wisdom.text, author: wisdom.author });
  } catch (err) {
    showToast('تأكد من اتصالك بالإنترنت لتحميل المزيد');
  } finally {
    isLoadingMore = false;
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const vid = entry.target.querySelector('.bg-video');
    if (entry.isIntersecting) {
      if (vid) vid.play().catch(() => {});
      const idx = Number(entry.target.dataset.index);
      const urls = entry.target._audioUrls;
      if (urls && urls.length > 0) {
        playPlaylist(urls);
      } else {
        currentAudio.pause();
      }
      if (idx >= totalReelsCreated - 2) {
        loadMoreReels();
      }
    } else {
      if (vid) vid.pause();
    }
  });
}, { threshold: 0.65 });

loadMoreReels();
