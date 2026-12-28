// مولّد مكتبة بوستات وقوالب لا نهائية + خطط تدبر (يُضاف أو يُدمج في posts.js)
const EXTRA_THEMES = [
  { colors: ['#071526', '#163a5f'], accent: '#ffd700', tag: 'رسالة سَلَامْ' },
  { colors: ['#0d1b2a', '#1b4965'], accent: '#fef3c7', tag: 'تدبر وخطط' },
  { colors: ['#141e30', '#2b5876'], accent: '#fde68a', tag: 'ورد اليوم' },
  { colors: ['#0b2e26', '#195446'], accent: '#e0f2fe', tag: 'سكينة' }
];

const PLAN_TEMPLATES = [
  { days: 10, title: 'جدول 10 أيام مع القرآن', steps: 'اليوم 1: سورة ق بتدبر • اليوم 2: قصة يوسف • اليوم 3: عباد الرحمن • الأيام 4–10: ورد ختمة ثابت' },
  { days: 7, title: 'أسبوع إحياء القلب', steps: 'اقرأ بتأنٍ لا هذّاً، دوّن آية واحدة يومياً، وراجع التفسير المختصر قبل النوم' },
  { days: 30, title: 'خطة شهر الطمأنينة', steps: 'صفحتان بعد الفجر + صفحتان بعد المغرب + 5 دقائق محاسبة نفس' }
];

const POST_SEEDS = [
  'اطمئن؛ ما كُتب لك سيأتيك ولو كان بين جبلين.',
  'القرآن لا يُقرأ للهذّ فقط؛ يُقرأ ليُحيي ما ذبل في القلب.',
  'خطوة صغيرة ثابتة خير من اندفاع ينقطع.',
  'اسأل نفسك اليوم: أين أنا من صفات عباد الرحمن؟'
];

window.SALAM_PLANS_LIBRARY = Array.from({ length: 120 }, (_, i) => {
  const plan = PLAN_TEMPLATES[i % PLAN_TEMPLATES.length];
  const theme = EXTRA_THEMES[i % EXTRA_THEMES.length];
  return {
    tag: `${plan.title} #${i + 1}`,
    text: `${plan.steps} — احفظها وارجع لها.`,
    source: 'سَلَامْ',
    colors: theme.colors,
    accent: theme.accent
  };
});

window.buildInfinitePosts = function buildInfinitePosts(count = 200) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const theme = EXTRA_THEMES[i % EXTRA_THEMES.length];
    const seed = POST_SEEDS[i % POST_SEEDS.length];
    out.push({
      tag: `${theme.tag} ${i + 1}`,
      text: i % 5 === 0 ? `${seed} (تذكرة عملية)` : seed,
      source: 'سَلَامْ',
      colors: theme.colors,
      accent: theme.accent
    });
  }
  return out;
};