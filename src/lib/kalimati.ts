// ── كلماتي: محتوى تدريبات اللغة العربية (منقولة كما هي من تطبيق كلماتي) ──


// 1) تقطيع الكلمات إلى مقاطع
export const SEGMENT_WORDS = [
  { word: 'مَدْرَسَة', syllables: ['مَدْ', 'رَ', 'سَة'] },
  { word: 'كِتَاب', syllables: ['كِ', 'تَاب'] },
  { word: 'قَلَم', syllables: ['قَ', 'لَم'] },
  { word: 'حَدِيقَة', syllables: ['حَ', 'دِي', 'قَة'] },
  { word: 'مُعَلِّم', syllables: ['مُ', 'عَلْ', 'لِم'] },
  { word: 'مِفْتَاح', syllables: ['مِفْ', 'تَاح'] },
  { word: 'كِتَابَة', syllables: ['كِ', 'تَا', 'بَة'] },
  { word: 'سَيَّارَة', syllables: ['سَيْ', 'يَا', 'رَة'] },
  { word: 'مَطْبَخ', syllables: ['مَطْ', 'بَخ'] },
  { word: 'زُهُور', syllables: ['زُ', 'هُور'] },
  { word: 'تِلْمِيذ', syllables: ['تِلْ', 'مِيذ'] },
  { word: 'نَجْمَة', syllables: ['نَجْ', 'مَة'] },
  { word: 'عُصْفُور', syllables: ['عُصْ', 'فُور'] },
  { word: 'شَجَرَة', syllables: ['شَ', 'جَ', 'رَة'] },
  { word: 'مُدَرِّس', syllables: ['مُ', 'دَرْ', 'رِس'] },
  { word: 'مَكْتَبَة', syllables: ['مَكْ', 'تَ', 'بَة'] },
  { word: 'مُسْتَشْفَى', syllables: ['مُسْ', 'تَشْ', 'فَى'] },
  { word: 'بُرْتُقَال', syllables: ['بُرْ', 'تُ', 'قَال'] },
  { word: 'حَقِيبَة', syllables: ['حَ', 'قِي', 'بَة'] },
  { word: 'مِقَصّ', syllables: ['مِ', 'قَصّ'] },
]

// 2) المضاد
export const OPPOSITE_PAIRS = [
  { word: 'كبير', opposite: 'صغير' },
  { word: 'طويل', opposite: 'قصير' },
  { word: 'سعيد', opposite: 'حزين' },
  { word: 'نظيف', opposite: 'متسخ' },
  { word: 'سريع', opposite: 'بطيء' },
  { word: 'قوي', opposite: 'ضعيف' },
  { word: 'حار', opposite: 'بارد' },
  { word: 'الليل', opposite: 'النهار' },
  { word: 'فوق', opposite: 'تحت' },
  { word: 'غني', opposite: 'فقير' },
  { word: 'جديد', opposite: 'قديم' },
  { word: 'صعب', opposite: 'سهل' },
  { word: 'كريم', opposite: 'بخيل' },
  { word: 'شجاع', opposite: 'جبان' },
  { word: 'ناجح', opposite: 'فاشل' },
  { word: 'واسع', opposite: 'ضيق' },
  { word: 'ثقيل', opposite: 'خفيف' },
  { word: 'حلو', opposite: 'مرّ' },
  { word: 'مفتوح', opposite: 'مغلق' },
  { word: 'أول', opposite: 'آخر' },
]

// 3) خريطة الكلمة
export const WORD_MAPS = [
  {
    word: 'كتاب',
    root: 'ك ت ب',
    meanings: ['مؤلَّف مكتوب', 'مجموعة أوراق مطبوعة'],
    synonyms: ['مؤلَّف', 'سِفر', 'مصنَّف'],
    antonyms: [],
    forms: ['كتابان', 'كتب'],
    derivatives: ['كاتب', 'مكتوب', 'مكتبة', 'كتابة', 'يكتب'],
    sentence: 'قرأتُ كتابًا مفيدًا في التاريخ.',
  },
  {
    word: 'علم',
    root: 'ع ل م',
    meanings: ['معرفة ويقين', 'دراسة تبحث في حقائق الأشياء'],
    synonyms: ['معرفة', 'دراية'],
    antonyms: ['جهل'],
    forms: ['علمان', 'علوم'],
    derivatives: ['عالم', 'معلوم', 'تعليم', 'معلمة', 'يعلم'],
    sentence: 'العلمُ نورٌ يهدي صاحبه.',
  },
  {
    word: 'صديق',
    root: 'ص د ق',
    meanings: ['من تصادقه وتثق به', 'رفيق صدق ووفاء'],
    synonyms: ['رفيق', 'زميل', 'خليل'],
    antonyms: ['عدوّ'],
    forms: ['صديقان', 'أصدقاء'],
    derivatives: ['صداقة', 'صادق', 'صدق', 'تصديق'],
    sentence: 'الصديقُ الوفيّ كنزٌ لا يُقدَّر بثمن.',
  },
  {
    word: 'مدرسة',
    root: 'د ر س',
    meanings: ['مكان التعليم', 'مؤسسة تعليمية'],
    synonyms: ['معهد', 'مؤسسة تعليمية'],
    antonyms: [],
    forms: ['مدرستان', 'مدارس'],
    derivatives: ['دارس', 'دراسة', 'يدرس', 'مُدرِّس', 'درس'],
    sentence: 'المدرسةُ بيتي الثاني.',
  },
  {
    word: 'قلب',
    root: 'ق ل ب',
    meanings: ['عضو يضخ الدم في الجسم', 'مركز الشعور والوجدان'],
    synonyms: ['فؤاد', 'لبّ'],
    antonyms: [],
    forms: ['قلبان', 'قلوب'],
    derivatives: ['يقلب', 'تقليب', 'انقلاب', 'منقلب'],
    sentence: 'القلبُ مرآةُ صاحبه.',
  },
  {
    word: 'نور',
    root: 'ن و ر',
    meanings: ['ضياء يضيء ما حوله', 'هداية وبيان'],
    synonyms: ['ضياء', 'ضوء'],
    antonyms: ['ظلمة'],
    forms: ['نوران', 'أنوار'],
    derivatives: ['منارة', 'منير', 'استنارة', 'نوّر'],
    sentence: 'النورُ يبدّد الظلام.',
  },
  {
    word: 'جبل',
    root: 'ج ب ل',
    meanings: ['مرتفع عظيم من الأرض', 'ما يثبت ويشتدّ'],
    synonyms: ['طَوْد'],
    antonyms: ['سهل'],
    forms: ['جبلان', 'جبال'],
    derivatives: ['جبليّ', 'جُبَيل'],
    sentence: 'الجبلُ الشاهق تكلّله الثلوج.',
  },
  {
    word: 'كلمة',
    root: 'ك ل م',
    meanings: ['لفظ يدل على معنى', 'وحدة بناء الجملة'],
    synonyms: ['لفظ', 'مصطلح'],
    antonyms: [],
    forms: ['كلمتان', 'كلمات'],
    derivatives: ['كلام', 'متكلم', 'تكليم', 'كليم'],
    sentence: 'الكلمةُ الطيبة صدقة.',
  },
]

// 4) شبكة الكلمة — عائلة الجذر
export const WORD_NETS = [
  {
    root: 'ك ت ب',
    family: ['كتاب', 'كاتب', 'مكتوب', 'مكتبة', 'كتابة', 'يكتب'],
    others: ['قلم', 'مدرسة', 'ورقة', 'رحلة'],
  },
  {
    root: 'ع ل م',
    family: ['عالم', 'معلوم', 'تعليم', 'معلمة', 'يعلم', 'علوم'],
    others: ['مدرسة', 'قلم', 'حبر', 'كرسي'],
  },
  {
    root: 'د ر س',
    family: ['مدرسة', 'دارس', 'دراسة', 'يدرس', 'مُدرِّس', 'درس'],
    others: ['كتاب', 'طاولة', 'حبر', 'رحلة'],
  },
  {
    root: 'ص د ق',
    family: ['صديق', 'صداقة', 'صادق', 'صدق', 'تصديق', 'يصدق'],
    others: ['رفيق', 'زميل', 'كتاب', 'سلام'],
  },
  {
    root: 'ن و ر',
    family: ['نور', 'منارة', 'منير', 'استنارة', 'نوّر', 'أنوار'],
    others: ['ظلام', 'شمس', 'قمر', 'ليل'],
  },
  {
    root: 'ق ل ب',
    family: ['قلب', 'يقلب', 'انقلاب', 'تقليب', 'منقلب', 'قلّاب'],
    others: ['فؤاد', 'صدر', 'رأس', 'يد'],
  },
  {
    root: 'ج م ل',
    family: ['جمال', 'جميل', 'جماليّ', 'تجميل', 'أجمل', 'مجمل'],
    others: ['قبيح', 'حسن', 'ماء', 'طريق'],
  },
]

// 5) المفرد والمثنى والجمع
export const NUMBER_FORMS = [
  { singular: 'كتاب', dual: 'كتابان', plural: 'كتب' },
  { singular: 'قلم', dual: 'قلمان', plural: 'أقلام' },
  { singular: 'طالب', dual: 'طالبان', plural: 'طلاب' },
  { singular: 'معلم', dual: 'معلمان', plural: 'معلمون' },
  { singular: 'بيت', dual: 'بيتان', plural: 'بيوت' },
  { singular: 'شجرة', dual: 'شجرتان', plural: 'أشجار' },
  { singular: 'سيارة', dual: 'سيارتان', plural: 'سيارات' },
  { singular: 'ولد', dual: 'ولدان', plural: 'أولاد' },
  { singular: 'بنت', dual: 'بنتان', plural: 'بنات' },
  { singular: 'عصفور', dual: 'عصفوران', plural: 'عصافير' },
  { singular: 'مهندس', dual: 'مهندسان', plural: 'مهندسون' },
  { singular: 'فتاة', dual: 'فتاتان', plural: 'فتيات' },
  { singular: 'مسجد', dual: 'مسجدان', plural: 'مساجد' },
  { singular: 'مدينة', dual: 'مدينتان', plural: 'مدن' },
  { singular: 'باب', dual: 'بابان', plural: 'أبواب' },
  { singular: 'نجمة', dual: 'نجمتان', plural: 'نجوم' },
  { singular: 'صديق', dual: 'صديقان', plural: 'أصدقاء' },
  { singular: 'وردة', dual: 'وردتان', plural: 'ورود' },
]

// 6) الجملة الاسمية ← الفعلية
export const SENTENCES = [
  { nominal: 'الطالبُ مجتهدٌ', verbal: 'اجتهدَ الطالبُ', wrong: ['الطالبُ اجتهدَ', 'مجتهدٌ الطالبُ'] },
  { nominal: 'الشمسُ مشرقةٌ', verbal: 'أشرقتِ الشمسُ', wrong: ['الشمسُ أشرقتْ', 'مشرقةٌ الشمسُ'] },
  { nominal: 'العصفورُ مغردٌ', verbal: 'غرّدَ العصفورُ', wrong: ['العصفورُ غرّدَ', 'مغردٌ العصفورُ'] },
  { nominal: 'القطةُ نائمةٌ', verbal: 'نامتِ القطةُ', wrong: ['القطةُ نامتْ', 'نائمةٌ القطةُ'] },
  { nominal: 'التلميذةُ نشيطةٌ', verbal: 'نشطتِ التلميذةُ', wrong: ['التلميذةُ نشطتْ', 'نشيطةٌ التلميذةُ'] },
  { nominal: 'البحرُ هائجٌ', verbal: 'هاجَ البحرُ', wrong: ['البحرُ هاجَ', 'هائجٌ البحرُ'] },
  { nominal: 'الوردةُ متفتحةٌ', verbal: 'تفتّحتِ الوردةُ', wrong: ['الوردةُ تفتّحتْ', 'متفتحةٌ الوردةُ'] },
  { nominal: 'المعلمةُ حاضرةٌ', verbal: 'حضرتِ المعلمةُ', wrong: ['المعلمةُ حضرتْ', 'حاضرةٌ المعلمةُ'] },
  { nominal: 'السماءُ صافيةٌ', verbal: 'صفتِ السماءُ', wrong: ['السماءُ صفتْ', 'صافيةٌ السماءُ'] },
  { nominal: 'الجنودُ منتصرون', verbal: 'انتصرَ الجنودُ', wrong: ['الجنودُ انتصروا', 'منتصرون الجنودُ'] },
  { nominal: 'المطرُ غزيرٌ', verbal: 'كثرَ المطرُ', wrong: ['المطرُ كثرَ', 'غزيرٌ المطرُ'] },
  { nominal: 'الطائرةُ محلقةٌ', verbal: 'حلّقتِ الطائرةُ', wrong: ['الطائرةُ حلّقتْ', 'محلقةٌ الطائرةُ'] },
]

// 7) الاسم والفعل والحرف
export const CLASSIFY_WORDS = [
  { word: 'كتاب', type: 'اسم', note: 'اسم يدل على شيء' },
  { word: 'شجرة', type: 'اسم', note: 'اسم يدل على نبات' },
  { word: 'محمد', type: 'اسم', note: 'اسم علم لشخص' },
  { word: 'مدرسة', type: 'اسم', note: 'اسم يدل على مكان' },
  { word: 'حديقة', type: 'اسم', note: 'اسم يدل على مكان' },
  { word: 'ماء', type: 'اسم', note: 'اسم يدل على مادة' },
  { word: 'عصفور', type: 'اسم', note: 'اسم يدل على حيوان' },
  { word: 'بحر', type: 'اسم', note: 'اسم يدل على مكان' },
  { word: 'طريق', type: 'اسم', note: 'اسم يدل على مكان' },
  { word: 'كتب', type: 'فعل', note: 'فعل ماضٍ' },
  { word: 'يقرأ', type: 'فعل', note: 'فعل مضارع' },
  { word: 'اجتهد', type: 'فعل', note: 'فعل ماضٍ' },
  { word: 'ذهب', type: 'فعل', note: 'فعل ماضٍ' },
  { word: 'تلعب', type: 'فعل', note: 'فعل مضارع' },
  { word: 'شرب', type: 'فعل', note: 'فعل ماضٍ' },
  { word: 'يسبح', type: 'فعل', note: 'فعل مضارع' },
  { word: 'افتح', type: 'فعل', note: 'فعل أمر' },
  { word: 'سمع', type: 'فعل', note: 'فعل ماضٍ' },
  { word: 'في', type: 'حرف', note: 'حرف جر' },
  { word: 'من', type: 'حرف', note: 'حرف جر' },
  { word: 'على', type: 'حرف', note: 'حرف جر' },
  { word: 'إلى', type: 'حرف', note: 'حرف جر' },
  { word: 'عن', type: 'حرف', note: 'حرف جر' },
  { word: 'إنّ', type: 'حرف', note: 'حرف توكيد ونصب' },
  { word: 'لكن', type: 'حرف', note: 'حرف استدراك' },
  { word: 'هل', type: 'حرف', note: 'حرف استفهام' },
  { word: 'كأنّ', type: 'حرف', note: 'حرف تشبيه' },
  { word: 'لم', type: 'حرف', note: 'حرف نفي وجزم' },
  { word: 'قد', type: 'حرف', note: 'حرف تحقيق' },
  { word: 'ثمّ', type: 'حرف', note: 'حرف عطف' },
]

/* ------------------------------- مساعدات ------------------------------- */

export const ARABIC_DIACRITICS = /[\u0640\u064B-\u0652\u0670\u06D6-\u06ED]/g;

export function stripDiacritics(text: string) {
  return text.replace(ARABIC_DIACRITICS, "");
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickOne<T>(items: T[], avoid?: T): T {
  if (items.length === 1) return items[0];
  let item = items[Math.floor(Math.random() * items.length)];
  let guard = 0;
  while (avoid !== undefined && item === avoid && guard < 20) {
    item = items[Math.floor(Math.random() * items.length)];
    guard++;
  }
  return item;
}

export const CLASSIFY_TYPES = ["اسم", "فعل", "حرف"] as const;
export type ClassifyType = (typeof CLASSIFY_TYPES)[number];
