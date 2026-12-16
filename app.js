const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');

// 1. الـ 8 قراء المطلوبين (أعلى جودة وثبات)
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

// 2. مكتبة الحكم والمواعظ الإسلامية (تتكرر وتدور بشكل لا نهائي)
const WISDOM_LIST = [
  { text: 'لا تحزن إن الله معنا؛ ما خاب عبدٌ فوض أمره لربه وتوكل عليه.', author: 'موعظة إيمانية' },
  { text: 'من أصلح سريرته أصلح الله علانيته، ومن أصلح ما بينه وبين الله أصلح الله ما بينه وبين الناس.', author: 'عمر بن الخطاب رضي الله عنه' },
  { text: 'دع الأيام تفعل ما تشاء، وطب نفساً إذا حكم القضاء.', author: 'الإمام الشافعي' },
  { text: 'في القلب شعثٌ لا يلمّه إلا الإقبال على الله، وفيه وحشةٌ لا يزيلها إلا الأنس به.', author: 'ابن القيم' },
  { text: 'إنما الدنيا حلم، والآخرة يقظة، والموت متوسط بينهما.', author: 'الحسن البصري' },
  { text: 'ما ندمتُ على سكوتي مرة، ولكنني ندمتُ على الكلام مراراً.', author: 'عمر بن الخطاب رضي الله عنه' },
  { text: 'إذا ضاقت بك الدنيا فقل: يا حي يا قيوم برحمتك أستغيث، فإن الفرج قريب.', author: 'تذكرة' },
  { text: 'الرزق مقسوم، والأجل محتوم، والهم لا يغيّر من القدر شيئاً، فاستعن بالله ولا تعجز.', author: 'حكمة' },
  { text: 'أكثروا من الاستغفار، فإنكم لا تدرون متى تنزل الرحمة.', author: 'الحسن البصري' },
  { text: 'من لزم الحمد تتابعت عليه الخيرات، ومن لزم الاستغفار فُتحت له المغاليق.', author: 'ابن القيم' },
  { text: 'القلوب أوعية، فخيرها أوعاها للخير، فاملأ قلبك بحب الله وذكره.', author: 'علي بن أبي طالب رضي الله عنه' },
  { text: 'لا تستوحشوا طريق الحق لقلة سالكيه.', author: 'علي بن أبي طالب رضي الله عنه' }
];

// 3. مولّد 240 خلفية حية متحركة بالترتيب والتكرار
const TOTAL_LIVE_BACKGROUNDS = 240;
let bgSequenceIndex = 0;

function getNextLiveBackground() {
  const idx = bgSequenceIndex % TOTAL_LIVE_BACKGROUNDS;
  bgSequenceIndex++;

  const hue1 = (idx * 17) % 360;
  const hue2 = (hue1 + 35 + (idx % 4) * 15) % 360;
  const hue3 = (hue1 + 80) % 360;
  const angle = (idx * 23) % 360;

  const c1 = `hsl(${hue1}, 55%, 10%)`;
  const c2 = `hsl(${hue2}, 60%, 19%)`;
  const c3 = `hsl(${hue3}, 50%, 12%)`;

  return {
    number: idx + 1,
    gradient: `linear-gradient(${angle}deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`
  };
}

let currentAudio = new Audio();
let activeReelIndex = -1;
let totalReelsCreated = 0;
let wisdomIndex = 0;
let isLoadingMore = false;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function pad3(num) {
  return String(num).padStart(3, '0');
}

async function fetchRandomAyah() {
  const randomAyahNum = Math.floor(Math.random() * 6236) + 1;
  const res = await fetch(`https://api.alquran.cloud/v1/ayah/${randomAyahNum}/quran-uthmani`);
  const json = await res.json();
  const data = json.data;

  const reciter = RECITERS[Math.floor(Math.random() * RECITERS.length)];
  const surahPadded = pad3(data.surah.number);
  const ayahPadded = pad3(data.numberInSurah);
  const audioUrl = `https://everyayah.com/data/${reciter.folder}/${surahPadded}${ayahPadded}.mp3`;

  return {
    type: 'quran',
    text: data.text,
    surahName: `${data.surah.name} • آية ${data.numberInSurah}`,
    reciterName: reciter.name,
    audioUrl
  };
}

function createReelElement(item) {
  const bg = getNextLiveBackground();
  const reelIdx = totalReelsCreated++;

  const card = document.createElement('section');
  card.className = 'reel-card';
  card.dataset.index = reelIdx;
  if (item.audioUrl) card.dataset.audio = item.audioUrl;

  let textSizeClass = '';
  if (item.type === 'wisdom') {
    textSizeClass = 'wisdom-text';
  } else if (item.text.length > 220) {
    textSizeClass = 'long-text';
  } else if (item.text.length > 110) {
    textSizeClass = 'medium-text';
  }

  const badgeText = item.type === 'quran' ? '﴿ وَذَكِّرْ ﴾' : '✨ حكمة وموعظة ✨';
  const displayText = item.type === 'quran' ? `﴿ ${item.text} ﴾` : `" ${item.text} "`;
  const metaHtml = item.type === 'quran'
    ? `<span>${item.surahName}</span><span class="meta-dot">•</span><span>${item.reciterName}</span>`
    : `<span>${item.author}</span>`;

  card.innerHTML = `
    <div class="live-bg" style="background-image: ${bg.gradient};"></div>
    <div class="play-indicator">🔊</div>
    <div class="reel-content">
      <div class="reel-badge">${badgeText}</div>
      <div class="ayah-text ${textSizeClass}">${displayText}</div>
      <div>
        <div class="meta-pill">${metaHtml}</div>
        <div class="bg-counter">خلفية حية ${bg.number} / ${TOTAL_LIVE_BACKGROUNDS}</div>
      </div>
    </div>
    <div class="side-actions">
      <button class="action-btn share-btn" title="مشاركة">
        <div class="action-icon share-icon">📤</div>
        <span>مشاركة</span>
      </button>
      <button class="action-btn copy-btn" title="نسخ النص">
        <div class="action-icon">📋</div>
        <span>نسخ</span>
      </button>
    </div>
  `;

  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions')) return;
    if (!item.audioUrl) return;

    const indicator = card.querySelector('.play-indicator');
    if (currentAudio.src === item.audioUrl && !currentAudio.paused) {
      currentAudio.pause();
      indicator.textContent = '⏸️';
    } else {
      currentAudio.src = item.audioUrl;
      currentAudio.play().catch(() => showToast('اضغط مرة أخرى لتشغيل الصوت'));
      indicator.textContent = '🔊';
    }
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 700);
  });

  card.querySelector('.share-btn').addEventListener('click', async () => {
    const shareText = item.type === 'quran'
      ? `﴿ ${item.text} ﴾\n— ${item.surahName} (${item.reciterName})`
      : `"${item.text}"\n— ${item.author}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'ريلز القرآن', text: shareText });
      } catch (_) {}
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
      const ayah = await fetchRandomAyah();
      createReelElement(ayah);
    }
    const wisdom = WISDOM_LIST[wisdomIndex % WISDOM_LIST.length];
    wisdomIndex++;
    createReelElement({ type: 'wisdom', text: wisdom.text, author: wisdom.author });
  } catch (err) {
    showToast('تأكد من اتصالك بالإنترنت لتحميل المزيد');
  } finally {
    isLoadingMore = false;
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const idx = Number(entry.target.dataset.index);
      activeReelIndex = idx;

      const audioUrl = entry.target.dataset.audio;
      if (audioUrl) {
        currentAudio.pause();
        currentAudio.src = audioUrl;
        currentAudio.play().catch(() => {});
      } else {
        currentAudio.pause();
      }

      if (idx >= totalReelsCreated - 2) {
        loadMoreReels();
      }
    }
  });
}, { threshold: 0.65 });

loadMoreReels();