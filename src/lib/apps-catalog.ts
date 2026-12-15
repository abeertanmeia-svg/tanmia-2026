/**
 * تطبيقات المعلمات على المنصة: كل تطبيق ملف HTML مستقل داخل public/apps،
 * مجموعة تحت قسم واحد. النسخ القديمة محفوظة في public/apps/archive وغير مرتبطة هنا.
 */
export type AppItem = {
  slug: string;
  title: string;
  desc: string;
  icon: string;
  /**
   * سبب سحب التطبيق من العرض. الملف نفسه يبقى في public/apps كأرشيف،
   * لكن لا يظهر في قائمة /apps. القاعدة: ممنوع أي بيانات تلاميذ.
   */
  withdrawn?: string;
};

export type AppGroup = {
  key: string;
  title: string;
  desc: string;
  icon: string;
  accent: "indigo" | "emerald" | "rose" | "amber" | "teal";
  apps: AppItem[];
};

export const FEATURED_APP: AppItem = {
  slug: "classroom-bag",
  title: "الحقيبة التعليمية الكاملة للإدارة الصفية",
  desc: "حقيبة كاملة لإدارة اليوم الدراسي في الصفوف متعددة المستويات: إدارة الوقت، الإشارات الصوتية للمعلمة، ومشاهد التوزيع الثلاثة — معلمة واحدة مع الصفوف ١–٣، ومجموعة الانتظار مع معلمة المهني، ثم التوزيع النهائي والمتابعة.",
  icon: "backpack",
};

export const APP_GROUPS: AppGroup[] = [
  {
    key: "class",
    title: "إدارة الصف",
    desc: "أدوات تنظيم اليوم والحصة والروتين.",
    icon: "clipboard",
    accent: "indigo",
    apps: [
      {
        slug: "al-hadith-platform",
        title: "منصة التعلم الحديث",
        desc: "منصة الصف الكاملة: التابس، صندوق الحروف، كروت المواد، ومتابعة نقاطي.",
        icon: "school",
        withdrawn: "بيجمع بيانات تلاميذ: اسم التلميذ، متوسطات الدرجات، وتصدير حضور CSV.",
      },
      {
        slug: "smart-teacher",
        title: "منصة المعلم الذكي",
        desc: "لوحة تحضير وتنظيم للمعلمة تجمع أدوات الحصة في مكان واحد.",
        icon: "brain",
      },
      {
        slug: "mit-elakrad-home",
        title: "منصة مدرسة",
        desc: "واجهة صف متكاملة ببداية سريعة للحصة ومتابعة التلاميذ.",
        icon: "home",
      },
    ],
  },
  {
    key: "arabic",
    title: "اللغة العربية",
    desc: "دروس وحروف وقراءة وأناشيد جاهزة للعرض.",
    icon: "book",
    accent: "emerald",
    apps: [
      {
        slug: "letters-train",
        title: "قطار الحروف",
        desc: "لعبة حروف بالصوت: التلميذ يضغط الحرف ويسمع صوته وقصته.",
        icon: "letters",
      },
      {
        slug: "reading-notebook",
        title: "كراسة حصة القراءة والأناشيد",
        desc: "كراسة الصف الثاني والثالث بنظام المتابعة الأسبوعي، جاهزة للطباعة A4.",
        icon: "book",
      },
      {
        slug: "grade1-arabic",
        title: "الصف الأول — دروس اللغة العربية",
        desc: "خمسة عشر درسًا في ملف واحد: حروف وقصص استماع ونشيد ومراجعة.",
        icon: "pen",
      },
      {
        slug: "lughati-magazine",
        title: "مجلة لغتي الجميلة",
        desc: "مجلة صفية للغة العربية تجمع أنشطة القراءة والكتابة في شكل مجلة.",
        icon: "image",
      },
      {
        slug: "mit-elakrad-day",
        title: "يوم جميل وازرع نبتة",
        desc: "نشاط صفّي مصوّر بخطوات مرقّمة لزراعة نبتة ومتابعتها.",
        icon: "sprout",
      },
    ],
  },
  {
    key: "games",
    title: "الألعاب والتفاعل",
    desc: "ألعاب وأنشطة تفاعلية تشد التلاميذ.",
    icon: "gamepad",
    accent: "rose",
    apps: [
      {
        slug: "grammar-games",
        title: "ألعاب القواعد",
        desc: "ألعاب لتدريب القواعد اللغوية داخل الحصة بجولات قصيرة.",
        icon: "puzzle",
      },
      {
        slug: "interactive-wall",
        title: "الحائط التفاعلي",
        desc: "حائط صفّي تفاعلي لعرض مشاركات التلاميذ وأنشطتهم.",
        icon: "image",
      },
      {
        slug: "robot-workshop",
        title: "ورشة الروبوت",
        desc: "ورشة الروبوت بالنسخة الكاملة: خطوات وشرح وأنشطة للتلاميذ.",
        icon: "robot",
      },
    ],
  },
  {
    key: "plans",
    title: "التوزيع والخطط",
    desc: "توزيع المنهج والأنشطة ونماذج التحضير.",
    icon: "calendar",
    accent: "amber",
    apps: [
      {
        slug: "lesson-plan",
        title: "خطة درس متكاملة",
        desc: "قالب خطة درس للصفوف ١–٣: تحليل المحتوى، المفاهيم، الحقائق، والأنشطة.",
        icon: "clipboard",
      },
      {
        slug: "distribution-curriculum",
        title: "توزيع المنهج",
        desc: "توزيع المنهج على الحصص مع خطة الحصة ومتعدد المستويات.",
        icon: "calendar",
      },
      {
        slug: "distribution-activities",
        title: "توزيع الأنشطة",
        desc: "توزيع الأنشطة الصفية على الأسابيع بصورة جاهزة للطباعة.",
        icon: "sheet",
      },
    ],
  },
  {
    key: "docs",
    title: "التوثيق والتواصل",
    desc: "مراجعة الملفات، توثيق الشغل، ومنصات التواصل.",
    icon: "megaphone",
    accent: "teal",
    apps: [
      {
        slug: "review-system",
        title: "نظام مراجعة الملفات — اعتماد تربوي",
        desc: "نظام لمراجعة ملفات المعلمات واعتمادها تربويًا خطوة بخطوة.",
        icon: "check",
      },
      {
        slug: "community-schools",
        title: "منصة مدارس المجتمع",
        desc: "منصة تجمع شغل مدارس التعليم المجتمعي في مكان واحد.",
        icon: "school",
        withdrawn: "بيجمع بيانات تلاميذ: أسماء ودرجات مع تصدير CSV.",
      },
      {
        slug: "mit-elakrad-doc",
        title: "منصة التوثيق",
        desc: "توثيق أنشطة الصف وأعمال التلاميذ بصورة منظمة.",
        icon: "folder",
      },
      {
        slug: "tawasol-platform",
        title: "منصة تواصل الأساسية",
        desc: "منصة تواصل للمنهج المصري من الصف الأول إلى الثالث: قسم للمعلمة وقسم للتلميذ وخريطة الدروس.",
        icon: "book",
        withdrawn: "بيجمع بيانات تلاميذ: إعداد اختبار باسم التلميذ وتصدير results.csv.",
      },
      {
        slug: "tawasol-kubra",
        title: "منصة تواصل الكبرى",
        desc: "منصة تواصل بين المعلمات: أخبار، مهام، ومتابعة.",
        icon: "message",
        withdrawn: "بيجمع بيانات تلاميذ: لوحة مدرسة فيها درجات وحضور وتصدير.",
      },
      {
        slug: "tawasol-mit-elakrad",
        title: "منصة تواصل — المدرسة",
        desc: "منصة التواصل الخاصة بالمدرسة: رسائل ومتابعة يومية.",
        icon: "message",
        withdrawn: "بيجمع بيانات تلاميذ: اختبارات بتحفظ النتائج وتصدّر CSV.",
      },
    ],
  },
];

export const APPS_COUNT =
  APP_GROUPS.reduce((n, g) => n + g.apps.filter((a) => !a.withdrawn).length, 0) + 1;

/** مجموعات العرض: بدون التطبيقات المسحوبة، وبدون مجموعة تبقى فاضية. */
export function visibleGroups(): AppGroup[] {
  return APP_GROUPS.map((g) => ({ ...g, apps: g.apps.filter((a) => !a.withdrawn) })).filter((g) => g.apps.length > 0);
}

/** عدد التطبيقات المسحوبة من العرض (ملفاتها تبقى في المستودع كأرشيف). */
export const WITHDRAWN_COUNT = APP_GROUPS.reduce(
  (n, g) => n + g.apps.filter((a) => a.withdrawn).length,
  0,
);
