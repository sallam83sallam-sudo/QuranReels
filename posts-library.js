(() => {
  const DEFAULT_POSTS = [
    {
      tag: 'رسالة سَلَامْ',
      text: 'اطمئن؛ ما كُتب لك سيأتيك ولو كان بين جبلين، وما لم يُكتب لك لن ينالك ولو اجتمع الناس عليه.',
      source: 'سَلَامْ',
      colors: ['#071526', '#163a5f'],
      accent: '#ffd700'
    },
    {
      tag: 'حكمة اليوم',
      text: 'السكينة ليست غياب العواصف، بل قلبٌ ثابت يعرف أن الله يدبّر الأمر من فوق سبع سماوات.',
      source: 'سَلَامْ',
      colors: ['#10243e', '#264653'],
      accent: '#fef3c7'
    },
    {
      tag: 'تذكرة',
      text: 'كلمة طيبة في وقتها قد تُنقذ إنساناً من ثقل أيام كاملة.',
      source: 'سَلَامْ',
      colors: ['#1b1f3b', '#3a2d5c'],
      accent: '#e0f2fe'
    }
  ];

  const studioEl = document.getElementById('posts-studio');
  const canvas = document.getElementById('post-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const counterEl = document.getElementById('post-counter');
  const textInput = document.getElementById('post-text-input');
  const sourceInput = document.getElementById('post-source-input');

  const btnPrev = document.getElementById('btn-prev-post');
  const btnNext = document.getElementById('btn-next-post');
  const btnNew = document.getElementById('btn-new-post');
  const btnCopy = document.getElementById('btn-copy-post');
  const btnDownload = document.getElementById('btn-download-post');
  const btnShare = document.getElementById('btn-share-post');

  let posts = Array.isArray(window.SALAM_POSTS) && window.SALAM_POSTS.length
    ? [...window.SALAM_POSTS]
    : [...DEFAULT_POSTS];
  window.SALAM_POSTS = posts;

  let currentIndex = 0;
  let lastBlobUrl = '';
  let initialized = false;

  function notifyToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.add('hidden'), 2500);
  }

  function revokeLastBlob() {
    if (lastBlobUrl) {
      URL.revokeObjectURL(lastBlobUrl);
      lastBlobUrl = '';
    }
  }

  function drawWrapped(context, text, x, startY, maxWidth, lineHeight, maxLines = 8) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return startY;
    const lines = [];
    let line = '';
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (context.measureText(test).width <= maxWidth || !line) {
        line = test;
      } else {
        lines.push(line);
        line = w;
        if (lines.length >= maxLines) break;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);

    let y = startY;
    for (const l of lines) {
      context.fillText(l, x, y);
      y += lineHeight;
    }
    return y;
  }

  function renderCanvas() {
    if (!canvas || !ctx || !posts.length) return;
    const post = posts[currentIndex] || DEFAULT_POSTS[0];
    const [c1, c2] = post.colors || ['#071526', '#163a5f'];
    const accent = post.accent || '#ffd700';

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 215, 0, 0.28)';
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

    ctx.textAlign = 'center';
    ctx.direction = 'rtl';

    ctx.fillStyle = accent;
    ctx.font = '700 40px Cairo, sans-serif';
    ctx.fillText(`✦ ${post.tag || 'بوست سَلَامْ'} ✦`, canvas.width / 2, 180);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 62px Amiri, serif';
    drawWrapped(ctx, post.text || '', canvas.width / 2, 460, 900, 108, 7);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 38px Cairo, sans-serif';
    ctx.fillText(post.source || 'سَلَامْ', canvas.width / 2, canvas.height - 150);

    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${posts.length}`;
  }

  function showPost(index) {
    if (!posts.length) posts = [...DEFAULT_POSTS];
    currentIndex = ((index % posts.length) + posts.length) % posts.length;
    const post = posts[currentIndex];
    if (textInput) textInput.value = post.text || '';
    if (sourceInput) sourceInput.value = post.source || 'سَلَامْ';
    renderCanvas();
  }

  function syncCurrentFromInputs() {
    if (!posts.length) return;
    posts[currentIndex] = {
      ...posts[currentIndex],
      text: (textInput?.value || '').trim() || posts[currentIndex].text,
      source: (sourceInput?.value || '').trim() || 'سَلَامْ'
    };
    renderCanvas();
  }

  function createPostBlob() {
    renderCanvas();
    return new Promise((resolve) => {
      canvas?.toBlob((blob) => resolve(blob || null), 'image/png');
    });
  }

  async function downloadPost() {
    const blob = await createPostBlob();
    if (!blob) {
      notifyToast('⚠️ تعذّر إنشاء الصورة');
      return;
    }
    revokeLastBlob();
    lastBlobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = lastBlobUrl;
    a.download = `SalamPost_${currentIndex + 1}_${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    notifyToast('✅ تم حفظ البوست');
  }

  async function sharePost() {
    const post = posts[currentIndex] || DEFAULT_POSTS[0];
    const caption = `${post.text}\n— ${post.source || 'سَلَامْ'}`;
    try { await navigator.clipboard?.writeText(caption); } catch (_) {}

    const blob = await createPostBlob();
    if (blob && navigator.canShare) {
      const file = new File([blob], `SalamPost_${Date.now()}.png`, { type: 'image/png' });
      try {
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'بوست سَلَامْ', text: caption });
          notifyToast('✅ تمت المشاركة');
          return;
        }
      } catch (_) {}
    }

    if (navigator.share) {
      try {
        await navigator.share({ title: 'بوست سَلَامْ', text: caption });
        return;
      } catch (_) {}
    }

    await downloadPost();
  }

  function bindEvents() {
    if (initialized) return;
    initialized = true;

    btnPrev?.addEventListener('click', () => showPost(currentIndex - 1));
    btnNext?.addEventListener('click', () => showPost(currentIndex + 1));

    btnNew?.addEventListener('click', () => {
      const base = DEFAULT_POSTS[posts.length % DEFAULT_POSTS.length];
      posts.push({
        ...base,
        tag: 'بوست جديد',
        text: 'اكتب فكرتك هنا لتظهر على القالب مباشرة.',
        source: 'سَلَامْ'
      });
      showPost(posts.length - 1);
      notifyToast('✦ تم إضافة بوست جديد');
    });

    textInput?.addEventListener('input', syncCurrentFromInputs);
    sourceInput?.addEventListener('input', syncCurrentFromInputs);

    btnCopy?.addEventListener('click', async () => {
      const post = posts[currentIndex] || DEFAULT_POSTS[0];
      const text = `${post.text}\n— ${post.source || 'سَلَامْ'}`;
      try { await navigator.clipboard?.writeText(text); } catch (_) {}
      notifyToast('✅ تم نسخ نص البوست');
    });

    btnDownload?.addEventListener('click', downloadPost);
    btnShare?.addEventListener('click', sharePost);

    document.addEventListener('salam:posts-opened', () => {
      showPost(currentIndex);
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    if (studioEl && !studioEl.classList.contains('hidden')) {
      showPost(0);
    }
  });
})();