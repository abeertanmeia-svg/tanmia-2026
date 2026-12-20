/**
 * مكتبة التطبيقات للمعلمة: صفحة واحدة، كل تطبيق كارت (اسم + سطر + «افتحي»).
 * قواعد عبير (١٥ ديسمبر ٢٠٢٦): مفيش تسجيل ولا حسابات؛ المنصة بتفتح التطبيق وبس؛
 * بيانات المعلمة (تحضير، اختبارات، استمارات، كنترول، أسماء تلاميذ) على جهازها؛
 * مفيش تطبيق يتشال حتى لو مكرر — المكرر يفضل جنبه مع سطر بيوضح الفرق.
 */

export type LibraryApp = {
  /** مسار أو رابط التطبيق */
  href: string;
  title: string;
  /** سطر واحد: بيعمل إيه */
  desc: string;
  icon: string;
  /** التطبيق مش على المنصة: بيفتح موقع تاني */
  external?: boolean;
  /** موقوف مؤقتًا: بيجمع أسماء تلاميذ/درجات — مستني قرار عبير */
  paused?: string;
  /** مش جاهزة للعرض: السبب في سطر واحد — الكارت بيفضل ظاهر بس مش بيتفتح */
  notReady?: string;
  /** نسخة من تطبيق تاني — الفرق في سطر */
  duplicateOf?: string;
};

export type LibraryGroup = {
  key: string;
  title: string;
  desc: string;
  icon: string;
  accent: "indigo" | "emerald" | "rose" | "amber" | "teal";
  apps: LibraryApp[];
};

export const LIBRARY_GROUPS: LibraryGroup[] = [
  {
    key: "plan",
    title: "التحضير والتخطيط",
    desc: "من الدرس الواحد للتحضير الكامل وتوزيع المنهج.",
    icon: "clipboard",
    accent: "indigo",
    apps: [
      { href: "/dashboard/preparation/prep", title: "مولّد التحضير متعدد الصفوف", desc: "درس واحد لصفوف مختلفة: أهداف لكل صف، أنشطة موزّعة بالوقت، وتقويم.", icon: "clipboard", notReady: "بتطلب تسجيل دخول دلوقتي، والوعد إنها تفتح من غير حساب." },
      { href: "/apps/lesson-plan.html", title: "خطّة درس متكاملة", desc: "قالب خطة درس للصفوف ١–٣: تحليل المحتوى والمفاهيم والأنشطة.", icon: "pen" },
      { href: "/apps/distribution-curriculum.html", title: "توزيع المنهج", desc: "توزيع المنهج على الحصص مع خطة الحصة ومتعدد المستويات.", icon: "calendar" },
      { href: "/apps/distribution-activities.html", title: "توزيع الأنشطة", desc: "توزيع الأنشطة الصفية على الأسابيع جاهز للطباعة.", icon: "sheet" },
      { href: "/dashboard/prompts", title: "بنك البرومبتات", desc: "أوامر جاهزة للنسخ: تحضير، قصص، قرائية، تقييم، وتصميم بطاقات.", icon: "sparkles" },
      { href: "/dashboard/assistant", title: "المساعد الذكي", desc: "مساعد يجاوب على أسئلة التحضير والأنشطة داخل المنصة.", icon: "brain", notReady: "بيطلب تسجيل دخول دلوقتي، والوعد إنه يشتغل من غير حساب." },
    ],
  },
  {
    key: "class",
    title: "إدارة الصف والحصة",
    desc: "تنظيم اليوم والحصة والروتين ومتابعة التلميذات.",
    icon: "school",
    accent: "emerald",
    apps: [
      { href: "/apps/classroom-bag.html", title: "الحقيبة التعليمية الكاملة للإدارة الصفية", desc: "إدارة وقت الحصة، إشارات صوتية، وتوزيع الصفوف متعددة المستويات.", icon: "backpack" },
      { href: "/apps/smart-teacher.html", title: "مخطط منصة المعلم الذكي", desc: "خريطة المنصة: أربع طبقات وأربع مسارات — مش أداة تشغيل.", icon: "brain" },
      { href: "/apps/mit-elakrad-home.html", title: "منصة مدرسة", desc: "واجهة صف متكاملة ببداية سريعة للحصة ومتابعة التلاميذ.", icon: "home" },
      { href: "/apps/mit-elakrad-day.html", title: "منصة مدرسة — يوم جميل وازرع نبتة", desc: "نشاط صفّي مصوّر بخطوات مرقّمة لزراعة نبتة ومتابعتها.", icon: "sprout" },
      { href: "/dashboard/tools", title: "أدوات الحصة", desc: "مؤقت المحطات، فحص القرائية السريع، وأدوات تنظيم الحصة.", icon: "clock" },
      { href: "/dashboard/notebooks", title: "دفاتر المتابعة", desc: "دفاتر أسبوعية لمتابعة القراءة والواجبات لكل تلميذة.", icon: "folder" },
      { href: "/apps/al-hadith-platform.html", title: "منصة التعلم الحديث", desc: "منصة صف كاملة بالتابس وصندوق الحروف وكروت المواد.", icon: "school", paused: "بيجمع أسماء تلاميذ ودرجات ويصدّر حضور CSV" },
    ],
  },
  {
    key: "arabic",
    title: "القراءة واللغة العربية",
    desc: "حروف وقراءة وكلمات وكراسات جاهزة للطباعة.",
    icon: "book",
    accent: "teal",
    apps: [
      { href: "/dashboard/literacy/iqra", title: "أقرأ وأكتب", desc: "٢٨ حرفًا بأشكالها وحركاتها وأوراق عمل تتطبع A4.", icon: "book" },
      { href: "/iqra-app.html", title: "أقرأ وأكتب — نسخة الطالب", desc: "اسمع، تتبع، اكتب، مع مسار الحروف والتقدم الأسبوعي.", icon: "pen", duplicateOf: "أقرأ وأكتب", },
      { href: "/dashboard/kalimati", title: "كلماتي", desc: "سبعة تدريبات على الكلمات: تقطيع، مضاد، اسم وفعل وحرف.", icon: "letters" },
      { href: "/apps/letters-train.html", title: "قطار الحروف", desc: "لعبة حروف بالصوت: التلميذة تضغط الحرف وتسمع صوته وقصته.", icon: "letters" },
      { href: "/apps/reading-notebook.html", title: "كراسة حصة القراءة والأناشيد", desc: "كراسة الصف الثاني والثالث بمتابعة أسبوعية جاهزة للطباعة.", icon: "book" },
      { href: "/apps/grade1-arabic.html", title: "الصف الأول — دروس اللغة العربية", desc: "خمسة عشر درسًا في ملف واحد: حروف وقصص استماع ونشيد.", icon: "pen" },
      { href: "/apps/lughati-magazine.html", title: "مجلة لغتي الجميلة", desc: "مجلة صفية تجمع أنشطة القراءة والكتابة في شكل مجلة.", icon: "image" },
    ],
  },
  {
    key: "tools",
    title: "الاستراتيجيات والوسائل",
    desc: "استراتيجية لكل درس ووسائل وبوسترات جاهزة.",
    icon: "toolbox",
    accent: "rose",
    apps: [
      { href: "/dashboard/strategies", title: "استراتيجيات الدرس", desc: "من عنوان الدرس: استراتيجية تدريس، ورقة عمل، وأنشطة لثلاثة مستويات.", icon: "puzzle" },
      { href: "/posters", title: "مكتبة البوسترات", desc: "بوسترات السلسلة جاهزة للطباعة A4، بلا أرقام ولا بيانات.", icon: "image" },
      { href: "/wasael", title: "معمل الوسائل", desc: "وسائل حسية منخفضة التكلفة بخامات بسيطة.", icon: "toolbox" },
      { href: "/references", title: "المراجع والوثائق", desc: "مراجع المبادرة ووثائقها في مكان واحد.", icon: "folder" },
      { href: "/dashboard/guide", title: "دليل المنصة", desc: "خطوات الاستخدام من أول تحضير لحد الطباعة.", icon: "book" },
    ],
  },
  {
    key: "games",
    title: "ألعاب جاهزة",
    desc: "ألعاب تعليمية معمولة ومجرّبة، بتفتح في تاب جديد.",
    icon: "gamepad",
    accent: "indigo",
    apps: [
      { href: "https://mable.gg/g/apk8b6", title: "قطار المقاطع", desc: "تقسيم الكلمة العربية إلى مقاطع صوتية وجمع النجوم.", icon: "gamepad", external: true },
      { href: "https://mable.gg/g/3gmcx0", title: "ملتقى معلمات مبدعات بالذكاء", desc: "لعبة كلمات على Mable — بتفتح بره المنصة.", icon: "gamepad", external: true },
      { href: "https://mable.gg/g/ma1ymj", title: "قطار الرياضيات", desc: "جدول الضرب: عشرة محطات وثلاث اختيارات لكل سؤال.", icon: "gamepad", external: true },
      { href: "https://mable.gg/g/e773hd", title: "مزرعة مكونات الأعداد", desc: "تقسيم عدد من ١ إلى ١٠ بين حظيرتين.", icon: "gamepad", external: true },
      { href: "https://mable.gg/g/pd2k95", title: "رحلة حروف الجر", desc: "جمع حروف الجر في الغابة لتكملة الجمل.", icon: "gamepad", external: true },
    ],
  },
  {
    key: "activity",
    title: "الأنشطة والتفاعل",
    desc: "أنشطة صفية وورش وألعاب قواعد.",
    icon: "puzzle",
    accent: "amber",
    apps: [
      { href: "/apps/grammar-games.html", title: "ألعاب القواعد", desc: "ألعاب لتدريب القواعد اللغوية داخل الحصة بجولات قصيرة.", icon: "puzzle" },
      { href: "/apps/interactive-wall.html", title: "الحائط التفاعلي", desc: "حائط صفّي لعرض مشاركات التلميذات وأنشطتهن.", icon: "image" },
      { href: "/apps/robot-workshop.html", title: "ورشة الروبوت", desc: "خطوات وشرح وأنشطة لورشة روبوت كاملة.", icon: "robot" },
      { href: "/games", title: "صفحة الألعاب", desc: "الألعاب الخمسة بتفاصيل كل لعبة قبل الفتح.", icon: "gamepad" },
    ],
  },
  {
    key: "docs",
    title: "التوثيق والمتابعة",
    desc: "مراجعة الملفات، توثيق الشغل، الفيديو، والنماذج.",
    icon: "check",
    accent: "emerald",
    apps: [
      { href: "/apps/review-system.html", title: "نظام مراجعة الملفات", desc: "مراجعة ملفات المعلمات واعتمادها تربويًا خطوة بخطوة.", icon: "check" },
      { href: "/apps/mit-elakrad-doc.html", title: "منصة التوثيق", desc: "توثيق أنشطة الصف وأعمال التلميذات بصورة منظمة.", icon: "folder" },
      { href: "/dashboard/videos", title: "فصلنا — دروس بالفيديو", desc: "دروس المنهج بالفيديو بالصف والمادة، مع إضافة درس برابط.", icon: "video" },
      { href: "/dashboard/forms", title: "استمارات المشاركة", desc: "استمارات ترسلها المعلمة لفريق المبادرة: بياناتها وتجربتها واحتياجاتها.", icon: "sheet" },
      { href: "/dashboard/books", title: "كتب الوزارة", desc: "كتب الطالب للصفوف ١–٦ بروابط مباشرة من مكتبة الوزارة.", icon: "book" },
      { href: "/apps/community-schools.html", title: "منصة مدارس المجتمع", desc: "منصة تجمع شغل مدارس التعليم المجتمعي في مكان واحد.", icon: "school", paused: "بيجمع أسماء تلاميذ ودرجات مع تصدير CSV" },
    ],
  },
  {
    key: "platforms",
    title: "منصات المعلمات",
    desc: "مواقع وتطبيقات شغالة على النت — بتفتح بره المنصة.",
    icon: "external",
    accent: "rose",
    apps: [
      { href: "https://tanmeia2008.wixsite.com/-site", title: "موقع معلمات مبدعات", desc: "الموقع التعريفي للمبادرة على Wix.", icon: "external", external: true, notReady: "الصفحة فيها رقم تواصل شخصي، فمش بنعرضها قبل ما يتشال." },
      { href: "https://tanmia2026tanmia2026.floot.app/", title: "Floot — Tanmia 2026", desc: "مساحة المشروعات على Floot: Tanmia وحروفنا نور.", icon: "external", external: true, notReady: "الصفحة فيها رقم تواصل شخصي، فمش بنعرضها قبل ما يتشال." },
      { href: "https://moallem-plus-phi.vercel.app/", title: "معلم بلس", desc: "تحضير وإدارة صف، بدون تسجيل.", icon: "external", external: true, notReady: "الصفحة فيها رقم تواصل شخصي، فمش بنعرضها قبل ما يتشال." },
      { href: "https://fox-fjcd6h.my.canva.site", title: "الأميرة والطريق المفقود", desc: "لعبة جدول الضرب على Canva.", icon: "external", external: true },
      { href: "/apps/tawasol-arabic.html", title: "منصة تواصل — التحضير والتدريس", desc: "منصة تواصل بتحضير الحصة وتدريسها تفاعليًا للصفوف ١–٣.", icon: "book", paused: "بيجمع أسماء تلاميذ", duplicateOf: "منصة تواصل — الأساسية" },
      { href: "/apps/tawasol-platform.html", title: "منصة تواصل — الأساسية", desc: "قسم للمعلمة وقسم للتلميذة وخريطة الدروس.", icon: "book", paused: "بيجمع أسماء تلاميذ ويصدّر results.csv", duplicateOf: "منصة تواصل — التحضير والتدريس" },
      { href: "/apps/tawasol-kubra.html", title: "منصة تواصل — الكبرى", desc: "أخبار ومهام ومتابعة بين المعلمات.", icon: "message", paused: "لوحة مدرسة فيها درجات وحضور وتصدير", duplicateOf: "منصة تواصل — الأساسية" },
      { href: "/apps/tawasol-mit-elakrad.html", title: "منصة تواصل — المدرسة", desc: "رسائل ومتابعة يومية للمدرسة.", icon: "message", paused: "اختبارات بتحفظ النتائج وتصدّر CSV", duplicateOf: "منصة تواصل — الأساسية" },
    ],
  },
];

export const LIBRARY_TOTAL = LIBRARY_GROUPS.reduce((n, g) => n + g.apps.length, 0);
export const LIBRARY_EXTERNAL = LIBRARY_GROUPS.reduce((n, g) => n + g.apps.filter((a) => a.external).length, 0);
export const LIBRARY_PAUSED = LIBRARY_GROUPS.reduce((n, g) => n + g.apps.filter((a) => a.paused).length, 0);
export const LIBRARY_NOT_READY = LIBRARY_GROUPS.reduce((n, g) => n + g.apps.filter((a) => !a.paused && a.notReady).length, 0);
