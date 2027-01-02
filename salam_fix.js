// إصلاحات تتحمّل بعد app.js وتستبدل دوال المشاركة والتنزيل بدون تعديل app.js
/* يحل محل كل ما بين renderPosterFallbackCanvas و openHooksModal (بدون openHooksModal) */
var shareJob = null; // { card, controller, file }
var MAX_REEL_SEC = 180;

function pickBestVideoMimeType() {
  if (!window.MediaRecorder?.isTypeSupported) return '';
  return ['video/mp4;codecs=avc1.4D0028,mp4a.40.2', 'video/mp4;codecs=avc1.42E01F,mp4a.40.2',
    'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
    .find(m => MediaRecorder.isTypeSupported(m)) || '';
}

async function copyTextSafe(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok;
}

function saveFile(file) {
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url; a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function fetchVideoFile(url, signal) {
  if (!url) throw new Error('لا يوجد فيديو لهذا الكارت');
  const res = await fetch(url, { mode: 'cors', signal });
  if (!res.ok) throw new Error(`فشل تحميل الفيديو (${res.status})`);
  const blob = await res.blob();
  const type = blob.type.startsWith('video/') ? blob.type : 'video/mp4';
  return new File([blob], `SalamReel_${Date.now()}.${type.includes('webm') ? 'webm' : 'mp4'}`, { type });
}

// كل الآيات أو لا شيء، ومن مجلد القارئ المختار فقط
async function decodeRecitation(ctx, item, signal) {
  const urls = item.audioCandidates?.[0] || [];
  const expected = item._clip ? item._clip.end - item._clip.start + 1 : 0;
  if (!urls.length || item.ayahsData?.length !== expected) {
    throw new Error('نص الآيات غير مكتمل، اختر مقطعاً آخر');
  }
  return Promise.all(urls.map(async url => {
    const res = await fetch(url, { mode: 'cors', signal });
    if (!res.ok) throw new Error('تعذر تحميل التلاوة، جرّب قارئاً آخر');
    return ctx.decodeAudioData(await res.arrayBuffer());
  }));
}

async function mergeReel(card, signal, onStatus) {
  const item = card._item;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!window.MediaRecorder || !AudioCtx || !HTMLCanvasElement.prototype.captureStream) {
    throw new Error('متصفحك لا يدعم دمج الفيديو');
  }
  const ctxA = new AudioCtx(); // قبل أي await حتى يُحسب ضمن ضغطة المستخدم
  let video, daf, stream, recorder, raf, onHide, onAbort;
  try {
    await ctxA.resume();
    const dest = ctxA.createMediaStreamDestination();
    onStatus('⏳ تحميل الصوت والفيديو...');
    const buffers = item.type === 'quran' ? await decodeRecitation(ctxA, item, signal) : [];
    const total = buffers.length ? buffers.reduce((s, b) => s + b.duration, 0) : selectedDurationSec;
    if (total > MAX_REEL_SEC) throw new Error('المقطع أطول من 3 دقائق، اختر مقطعاً أقصر');

    video = await fetchCorsSafeVideoElement(card.dataset.previewUrl);
    if (!video || video.vid.readyState < 2) throw new Error('تعذر تحميل فيديو الخلفية');
    signal.throwIfAborted();
    if (document.hidden) throw new Error('ابقَ داخل التطبيق أثناء التجهيز');

    const canvas = document.createElement('canvas');
    canvas.width = 720; canvas.height = 1280; // أخف على الموبايل
    const g = canvas.getContext('2d');
    g.scale(2 / 3, 2 / 3); // الرسم بإحداثيات 1080×1920
    stream = new MediaStream([...canvas.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
    const mimeType = pickBestVideoMimeType();
    recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };

    const t0 = ctxA.currentTime + 0.2;
    const starts = [];
    let at = t0;
    for (const buffer of buffers) {
      const src = ctxA.createBufferSource();
      src.buffer = buffer; src.connect(dest); src.start(at);
      starts.push(at - t0); at += buffer.duration;
    }

    const draw = t => {
      g.shadowBlur = 0;
      drawCoverVideo(g, video.vid, 1080, 1920);
      g.textAlign = 'center'; g.direction = 'rtl';
      g.shadowColor = '#000'; g.shadowBlur = 16;
      g.fillStyle = '#fef3c7'; g.font = '700 44px Cairo, sans-serif';
      drawWrappedText(g, item.openingHook, 540, 230, 940, 64, 2);
      g.fillStyle = '#ffd700';
      if (item.type === 'quran') {
        let i = starts.length - 1;
        while (i > 0 && t < starts[i]) i--;
        const words = item.ayahsData[i].words;
        g.font = '700 132px Amiri, serif';
        drawWrappedText(g, words[getActiveWordIndexByProgress(words, (t - starts[i]) / buffers[i].duration)], 540, 940, 960, 160, 2);
      } else {
        g.font = '700 66px Amiri, serif';
        drawWrappedText(g, item.text, 540, 760, 940, 100, 9);
      }
      g.fillStyle = '#dcfce7'; g.font = '700 42px Cairo, sans-serif';
      drawWrappedText(g, item.closingHook, 540, 1680, 940, 58, 2);
    };

    await new Promise((resolve, reject) => {
      recorder.onstop = resolve;
      recorder.onerror = () => reject(new Error('فشل التسجيل في المتصفح'));
      onAbort = () => reject(new DOMException('cancelled', 'AbortError'));
      onHide = () => { if (document.hidden) reject(new Error('توقف التجهيز لأنك خرجت من التطبيق')); };
      signal.addEventListener('abort', onAbort);
      document.addEventListener('visibilitychange', onHide);
      if (item.type !== 'quran') daf = createIslamicDafEngine(ctxA, dest);
      const tick = () => {
        const t = Math.max(0, ctxA.currentTime - t0);
        draw(t);
        onStatus(`⏳ جاري الدمج ${Math.min(100, Math.round(t / total * 100))}%`);
        if (t >= total + 0.3) recorder.stop();
        else raf = requestAnimationFrame(tick);
      };
      draw(0);
      recorder.start(500);
      tick();
    });

    const type = (recorder.mimeType || mimeType).split(';')[0] || 'video/webm';
    const blob = new Blob(chunks, { type });
    if (blob.size < 5000) throw new Error('الملف الناتج فارغ');
    return new File([blob], `SalamReel_${Date.now()}.${type.includes('mp4') ? 'mp4' : 'webm'}`, { type });
  } finally {
    cancelAnimationFrame(raf);
    if (onAbort) signal.removeEventListener('abort', onAbort);
    if (onHide) document.removeEventListener('visibilitychange', onHide);
    if (recorder && recorder.state !== 'inactive') recorder.stop();
    daf?.stop();
    stream?.getTracks().forEach(t => t.stop());
    video?.cleanup();
    ctxA.close().catch(() => {});
  }
}

var reelKey = card => [card._item.reciterName, card._item.openingHook, card._item.closingHook,
  card._item.type === 'quran' ? '' : selectedDurationSec, card.dataset.previewUrl].join('|');

function closeShareModal() {
  shareJob?.controller?.abort();
  shareJob = null;
  document.getElementById('sharePlatformModal')?.remove();
  releaseShareLocks();
}

function openShareModal(card) {
  closeShareModal();
  stopActiveAudio();
  const job = shareJob = { card, controller: null, file: card._reel?.key === reelKey(card) ? card._reel.file : null };

  const modal = document.createElement('div');
  modal.id = 'sharePlatformModal';
  modal.className = 'share-modal';
  modal.innerHTML = `
    <div class="share-modal-backdrop" data-act="close"></div>
    <div class="share-modal-box" role="dialog" aria-label="مشاركة الريلز">
      <div class="share-modal-header"><span>مشاركة الريلز — v51</span>
        <button type="button" class="share-close-btn" data-act="close" aria-label="إغلاق">✕</button></div>
      <div class="share-modal-actions">
        <button type="button" class="share-opt-btn" data-act="prepare">1) تجهيز الفيديو بالصوت</button>
        <button type="button" class="share-opt-btn" data-act="share">2) مشاركة</button>
        <button type="button" class="share-opt-btn" data-act="download">تنزيل</button>
        <button type="button" class="share-opt-btn" data-act="raw">تنزيل الخلفية فقط (بدون صوت)</button>
        <button type="button" class="share-opt-btn" data-act="copy">نسخ الكابشن</button>
      </div>
      <p class="share-modal-hint" role="status"></p>
    </div>`;
  document.body.appendChild(modal);

  const btn = act => modal.querySelector(`.share-opt-btn[data-act="${act}"]`);
  const say = msg => { modal.querySelector('.share-modal-hint').textContent = msg; };
  const refresh = busy => {
    btn('prepare').disabled = busy || !!job.file;
    btn('raw').disabled = busy;
    btn('share').disabled = btn('download').disabled = !job.file;
  };
  refresh(false);

  modal.addEventListener('click', async e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (!act) return;
    if (act === 'close') return closeShareModal();
    const caption = buildFullCaption(card._item);
    try {
      if (act === 'copy') say(await copyTextSafe(caption) ? 'تم نسخ الكابشن' : 'تعذر النسخ');
      if (act === 'download') { saveFile(job.file); say('بدأ التنزيل'); }
      if (act === 'share') {
        // بدون أي await قبل share حتى لا يرفضها المتصفح
        if (!navigator.canShare?.({ files: [job.file] })) return say('المشاركة المباشرة غير مدعومة، استخدم «تنزيل»');
        await navigator.share({ files: [job.file], text: caption });
      }
      if (act === 'prepare' || act === 'raw') {
        job.controller = new AbortController();
        const { signal } = job.controller;
        const key = reelKey(card);
        refresh(true);
        if (act === 'raw') {
          const copied = copyTextSafe(caption);
          saveFile(await fetchVideoFile(card.dataset.previewUrl, signal));
          say(`⚠️ الفيديو بدون صوت.${await copied ? ' والكابشن اتنسخ.' : ''}`);
        } else {
          // الحالة 1: فيديو جاهز بصوته — الحالة 2: دمج
          job.file = card._item.readyUrl
            ? await fetchVideoFile(card._item.readyUrl, signal)
            : await mergeReel(card, signal, say);
          card._reel = { key, file: job.file };
          say(job.file.type.includes('webm')
            ? 'جاهز بصيغة WebM، وبعض التطبيقات (مثل فيسبوك) قد ترفضها'
            : 'الفيديو جاهز، اضغط مشاركة أو تنزيل');
        }
        refresh(false);
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      say(`❌ ${err?.message || 'حدث خطأ'}`);
      refresh(false);
    }
  });
}
window.openShareModal = openShareModal;

// زر «حفظ» يفتح نافذة التجهيز والتنزيل
window.prepareReelShare = async card => openShareModal(card);

// تبويب «خطط»
var baseFetchItemByTab = window.fetchItemByTab;
window.fetchItemByTab = async function (tab) {
  const library = window.SALAM_PLANS_LIBRARY;
  if (tab !== 'plans' || !library?.length) return baseFetchItemByTab(tab);
  const p = pickRandom(library);
  return {
    type: 'wisdom',
    badge: `✦ ${p.tag} ✦`,
    openingHook: pickRandom(WISDOM_OPENING_HOOKS),
    closingHook: pickRandom(WISDOM_CLOSING_HOOKS),
    text: p.text,
    surahName: p.source || 'سَلَامْ',
    reciterName: 'دف إسلامي هادئ',
    palette: { color: p.accent || '#ffffff' },
    audioCandidates: []
  };
};

// v51: امسك زراري المشاركة والحفظ قبل أي كود قديم
document.addEventListener('click', e => {
  const button = e.target.closest?.('.reel-card .btn-share, .reel-card .btn-download');
  if (!button) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  openShareModal(button.closest('.reel-card'));
}, true);
