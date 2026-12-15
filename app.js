const REELS_CATALOG = [
  {
    id: 1,
    ref: '13:28',
    surahName: 'سورة الرعد • آية ٢٨',
    reciterId: 'ar.alafasy',
    reciterName: 'مشاري العفاسي',
    theme: 'theme-emerald',
    colors: ['#061a14', '#1a5c45', '#071e17']
  },
  {
    id: 2,
    ref: '94:5',
    surahName: 'سورة الشرح • آية ٥',
    reciterId: 'ar.yasseraldossari',
    reciterName: 'ياسر الدوسري',
    theme: 'theme-gold',
    colors: ['#1b1208', '#7c5321', '#1e140a']
  },
  {
    id: 3,
    ref: '39:53',
    surahName: 'سورة الزمر • آية ٥٣',
    reciterId: 'ar.minshawi',
    reciterName: 'محمد صديق المنشاوي',
    theme: 'theme-night',
    colors: ['#090d1f', '#1f4068', '#0b132b']
  },
  {
    id: 4,
    ref: '2:186',
    surahName: 'سورة البقرة • آية ١٨٦',
    reciterId: 'ar.mahermuaiqly',
    reciterName: 'ماهر المعيقلي',
    theme: 'theme-ocean',
    colors: ['#071a2b', '#185a7d', '#061421']
  },
  {
    id: 5,
    ref: '65:3',
    surahName: 'سورة الطلاق • آية ٣',
    reciterId: 'ar.husary',
    reciterName: 'محمود خليل الحصري',
    theme: 'theme-dusk',
    colors: ['#180c24', '#5c2751', '#130b1e']
  },
  {
    id: 6,
    ref: '2:286',
    surahName: 'سورة البقرة • آية ٢٨٦',
    reciterId: 'ar.alafasy',
    reciterName: 'مشاري العفاسي',
    theme: 'theme-desert',
    colors: ['#24130c', '#8c4820', '#1c0f0a']
  }
];

const feedEl = document.getElementById('reels-feed');
const exportOverlay = document.getElementById('export-overlay');
const exportStatus = document.getElementById('export-status');
const exportProgress = document.getElementById('export-progress');
const cancelExportBtn = document.getElementById('cancel-export-btn');
const toastEl = document.getElementById('toast');

const player = new Audio();
player.loop = true;
let activeReelIndex = 0;
let loadedReels = [];
let cancelExportFlag = false;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2600);
}

async function loadReelsData() {
  const results = await Promise.all(
    REELS_CATALOG.map(async (item) => {
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${item.ref}/${item.reciterId}`);
        const json = await res.json();
        return {
          ...item,
          text: json.data.text,
          audioUrl: json.data.audio
        };
      } catch (e) {
        return { ...item, text: 'جاري تحميل الآية...', audioUrl: '' };
      }
    })
  );
  loadedReels = results;
  renderReels();
  setupObserver();
}

function renderReels() {
  feedEl.innerHTML = '';
  loadedReels.forEach((reel, index) => {
    const slide = document.createElement('section');
    slide.className = 'reel-slide paused';
    slide.dataset.index = index;

    slide.innerHTML = `
      <div class="reel-bg ${reel.theme}"></div>
      <div class="play-indicator">▶</div>
      <div class="reel-content">
        <div class="basmala-tag">﴿ وَذَكِّرْ ﴾</div>
        <p class="ayah-text">﴿ ${reel.text} ﴾</p>
        <div class="reel-meta">
          <span>${reel.surahName}</span>
          <span>•</span>
          <span>${reel.reciterName}</span>
        </div>
      </div>

      <div class="side-actions">
        <button type="button" class="action-btn share-primary" data-action="share">
          <span class="action-icon">📤</span>
          <span class="action-label">مشاركة</span>
        </button>
        <button type="button" class="action-btn" data-action="download">
          <span class="action-icon">⬇️</span>
          <span class="action-label">حفظ</span>
        </button>
      </div>
    `;

    // تشغيل / إيقاف بالضغط على الشاشة
    slide.addEventListener('click', (e) => {
      if (e.target.closest('.action-btn')) return;
      togglePlay(index);
    });

    // أزرار المشاركة والحفظ
    slide.querySelector('[data-action="share"]').addEventListener('click', () => {
      exportReelVideo(reel, 'share');
    });

    slide.querySelector('[data-action="download"]').addEventListener('click', () => {
      exportReelVideo(reel, 'download');
    });

    feedEl.appendChild(slide);
  });
}

function playReel(index) {
  const reel = loadedReels[index];
  if (!reel || !reel.audioUrl) return;

  activeReelIndex = index;
  document.querySelectorAll('.reel-slide').forEach((s, i) => {
    if (i !== index) s.classList.add('paused');
  });

  if (player.src !== reel.audioUrl) {
    player.src = reel.audioUrl;
  }

  player.play().then(() => {
    const slide = document.querySelector(`.reel-slide[data-index="${index}"]`);
    if (slide) slide.classList.remove('paused');
  }).catch(() => {
    const slide = document.querySelector(`.reel-slide[data-index="${index}"]`);
    if (slide) slide.classList.add('paused');
  });
}

function togglePlay(index) {
  const slide = document.querySelector(`.reel-slide[data-index="${index}"]`);
  if (activeReelIndex === index && !player.paused) {
    player.pause();
    slide.classList.add('paused');
  } else {
    playReel(index);
  }
}

function setupObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = Number(entry.target.dataset.index);
        if (idx !== activeReelIndex) {
          playReel(idx);
        }
      }
    });
  }, { threshold: 0.7 });

  document.querySelectorAll('.reel-slide').forEach((s) => observer.observe(s));
}

// تقسيم النص العربي لأسطر داخل الفيديو
function wrapArabicText(ctx, text, maxWidth) {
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

// تجهيز فيديو الريلز بالصوت والصورة ثم فتح قائمة المنصات (Share) أو التحميل
async function exportReelVideo(reel, mode) {
  if (!reel.audioUrl) {
    showToast('الصوت لسه بيحمّل، جرب بعد لحظة');
    return;
  }

  player.pause();
  cancelExportFlag = false;
  exportOverlay.classList.remove('hidden');
  exportProgress.style.width = '5%';
  exportStatus.textContent = 'جاري تجهيز فيديو الريلز بالصوت...';

  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  let audioCtx;
  let animFrame;

  try {
    const exportAudio = new Audio(reel.audioUrl);
    exportAudio.crossOrigin = 'anonymous';

    await new Promise((resolve, reject) => {
      exportAudio.onloadedmetadata = resolve;
      exportAudio.onerror = reject;
    });

    const duration = Math.min(exportAudio.duration || 10, 45);
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioCtx.createMediaElementSource(exportAudio);
    const dest = audioCtx.createMediaStreamDestination();
    source.connect(dest);

    const canvasStream = canvas.captureStream(30);
    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...dest.stream.getAudioTracks()
    ]);

    const mimeTypes = [
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp8,opus',
      'video/webm'
    ];
    const selectedMime = mimeTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
    const isMp4 = selectedMime.includes('mp4');

    const recorder = new MediaRecorder(combinedStream, selectedMime ? { mimeType: selectedMime } : {});
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

    const drawFrame = () => {
      const t = (exportAudio.currentTime || 0) / duration;
      exportProgress.style.width = `${Math.min(98, Math.round(t * 100))}%`;

      // خلفية متدرجة متحركة
      const shift = Math.sin(Date.now() / 1600) * 180;
      const grad = ctx.createLinearGradient(0, shift, 720, 1280 - shift);
      grad.addColorStop(0, reel.colors[0]);
      grad.addColorStop(0.5, reel.colors[1]);
      grad.addColorStop(1, reel.colors[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 720, 1280);

      // إطار شفاف في المنتصف
      ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
      ctx.strokeStyle = 'rgba(248, 227, 163, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(54, 240, 612, 800, 36);
      ctx.fill();
      ctx.stroke();

      // العنوان العلوي
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f8e3a3';
      ctx.font = 'bold 34px Amiri, serif';
      ctx.fillText('﴿ وَذَكِّرْ ﴾', 360, 330);

      // نص الآية
      ctx.fillStyle = '#ffffff';
      const fontSize = reel.text.length > 140 ? 40 : 50;
      ctx.font = `bold ${fontSize}px Amiri, serif`;
      const lines = wrapArabicText(ctx, `﴿ ${reel.text} ﴾`, 540);
      const lineHeight = fontSize * 1.75;
      const startY = 640 - ((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, i) => {
        ctx.fillText(line, 360, startY + i * lineHeight);
      });

      // اسم السورة والقارئ
      ctx.fillStyle = '#f8e3a3';
      ctx.font = 'bold 28px Cairo, sans-serif';
      ctx.fillText(`${reel.surahName}  •  ${reel.reciterName}`, 360, 975);

      animFrame = requestAnimationFrame(drawFrame);
    };

    cancelExportBtn.onclick = () => {
      cancelExportFlag = true;
      exportAudio.pause();
      if (recorder.state !== 'inactive') recorder.stop();
      cancelAnimationFrame(animFrame);
      exportOverlay.classList.add('hidden');
      showToast('تم إلغاء التجهيز');
    };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = resolve;
    });

    recorder.start();
    drawFrame();
    await exportAudio.play();

    await new Promise((resolve) => {
      exportAudio.onended = resolve;
      setTimeout(resolve, duration * 1000 + 300);
    });

    if (recorder.state !== 'inactive') recorder.stop();
    cancelAnimationFrame(animFrame);
    await donePromise;
    exportOverlay.classList.add('hidden');

    if (cancelExportFlag) return;

    const ext = isMp4 ? 'mp4' : 'webm';
    const blob = new Blob(chunks, { type: selectedMime || 'video/webm' });
    const fileName = `quran-reel-${reel.id}.${ext}`;
    const file = new File([blob], fileName, { type: blob.type });

    // فتح قائمة المنصات (فيس، انستا، واتس، واتس أعمال، تيك توك، كواي، يوتيوب)
    if (mode === 'share' && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: reel.surahName,
        text: `${reel.surahName} - ${reel.reciterName}`,
        files: [file]
      });
      showToast('تم فتح قائمة المشاركة بنجاح');
    } else {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(mode === 'share' ? 'تم تحميل الفيديو للمشاركة من جهازك' : 'تم حفظ الفيديو على جهازك');
    }
  } catch (err) {
    cancelAnimationFrame(animFrame);
    exportOverlay.classList.add('hidden');
    showToast('حدث خطأ أثناء تجهيز الفيديو، جرّب مرة أخرى');
  } finally {
    if (audioCtx) audioCtx.close();
  }
}

loadReelsData();
