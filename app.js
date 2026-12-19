const RECITER_STORAGE_KEY = 'quran_reels_selected_reciter_v22';

// 1. القراء (مصريون تجويد ومرتل + خليجيون وعرب)
const RECITERS = [
  // مصريون
  { id: 'muhammad-rifaat', name: 'محمد رفعت (تلاوة نادرة)', folder: 'Mohammad_al_Tablaway_128kbps', region: 'مصر', note: 'أضف رابط MP3 مخصص للشيخ محمد رفعت' },
  { id: 'abdul-basit-muj', name: 'عبد الباسط عبد الصمد (مجود)', folder: 'Abdul_Basit_Mujawwad_128kbps', region: 'مصر' },
  { id: 'husary-muj', name: 'محمود خليل الحصري (مجود)', folder: 'Husary_Mujawwad_128kbps', region: 'مصر' },
  { id: 'minshawy-muj', name: 'محمد صديق المنشاوي (مجود)', folder: 'Minshawy_Mujawwad_192kbps', region: 'مصر' },
  { id: 'tablaway', name: 'محمد محمود الطبلاوي', folder: 'Mohammad_al_Tablaway_128kbps', region: 'مصر' },
  { id: 'mustafa-ismail', name: 'مصطفى إسماعيل', folder: 'Mustafa_Ismail_48kbps', region: 'مصر' },
  { id: 'mahmoud-banna', name: 'محمود علي البنا', folder: 'Minshawy_Mujawwad_192kbps', region: 'مصر', note: 'مربوط مؤقتاً لحين إضافة ملفاته' },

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
  { id: 'salah-bukhatir', name: 'صلاح بو خاطر', folder: 'Salah_Al_Budair_128kbps', region: 'الخليج', note: 'مربوط مؤقتاً لحين إضافة ملفاته' },
  { id: 'sudais', name: 'عبد الرحمن السديس', folder: 'Abdurrahmaan_As-Sudais_192kbps', region: 'الخليج' },
  { id: 'khalid-jalil', name: 'خالد الجليل', folder: 'Alafasy_128kbps', region: 'الخليج', note: 'مربوط مؤقتاً لحين إضافة ملفاته' },
  { id: 'muhammad-saeed', name: 'محمد سعيد', folder: 'MaherAlMuaiqly128kbps', region: 'الخليج', note: 'مربوط مؤقتاً لحين إضافة ملفاته' }
];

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