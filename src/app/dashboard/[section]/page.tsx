import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { countResources, gradeCounts, levelCounts, listResources, PAGE_SIZE, subjectCounts, typeCounts } from "@/lib/resources";
import { getSection } from "@/lib/sections";
import { SectionBoard } from "@/components/SectionBoard";
import { MualimatHub } from "@/components/MualimatHub";

export const dynamic = "force-dynamic";

/** أدوات جاهزة تظهر كبانر في رأس قسمها. */
const SECTION_BANNERS: Record<string, { href: string; icon: string; title: string; text: string; external?: boolean }[]> = {
  preparation: [{
    href: "/dashboard/preparation/prep",
    icon: "🧩",
    title: "مولّد التحضير متعدد الصفوف",
    text: "درس واحد وصفوف مختلفة في الحصة نفسها: أهداف لكل صف، أنشطة موزّعة بالوقت، وتقويم.",
  }, {
    href: "/dashboard/books",
    icon: "📕",
    title: "كتب الوزارة — كتب الطالب للصفوف ١–٦",
    text: "٦٨ كتابًا رسميًا للترم الأول ٢٠٢٦/٢٠٢٧ بروابط مباشرة من مكتبة الوزارة، مقسّمة بالصف والمادة.",
  }],
  strategies: [{
    href: "/dashboard/strategies",
    icon: "🧠",
    title: "استراتيجيات الدرس — أوراق وأنشطة وألعاب",
    text: "اختاري الصف والمادة واكتبي عنوان الدرس: تطلعلك استراتيجية تدريس، وورقة عمل A4، وأنشطة لثلاثة مستويات، وألعاب بخامات بسيطة.",
  }],
  literacy: [{
    href: "/dashboard/kalimati",
    icon: "🔤",
    title: "كلماتي — تدريبات اللغة العربية",
    text: "تقطيع الكلمات، المضاد، اسم وفعل وحرف، تحويل الجملة، وخريطة الكلمة — تدريبات تفاعلية على الموبايل.",
  }, {
    href: "/dashboard/literacy/iqra",
    icon: "📚",
    title: "أقرأ وأكتب — مكتبة الحروف وأوراق العمل",
    text: "٢٨ حرفًا بأشكالها وأمثلتها، الحركات والمدود، مكتبة كلمات وجمل، وأوراق عمل تتطبع A4 بخط كبير.",
  }, {
    href: "/iqra-app.html",
    icon: "🎒",
    title: "أقرأ وأكتب — نسخة الطالب",
    text: "تطبيق الطالب: ٢٨ حرفًا، خطوات التعلم (اسمع، تتبع، اكتب)، سؤال تدريب، مسار الحروف، والتقدم الأسبوعي.",
    external: true,
  }],
  exchange: [{
    href: "/dashboard/videos",
    icon: "🎬",
    title: "فصلنا — دروس المنهج بالفيديو",
    text: "قناة فيديوهات الدروس: اختاري الصف والمادة، شاهدي الدرس، وشاركي درسك مع المعلمات.",
  }],
};

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section: slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();
  const user = await getCurrentUser();
  const viewer = user ? { id: user.id, role: user.role } : null;
  const [rows, total, counts, subjects, grades, levels] = await Promise.all([
    listResources({ section: section.slug, limit: PAGE_SIZE + 1 }, viewer),
    countResources({ section: section.slug }, viewer),
    typeCounts(section.slug, viewer),
    subjectCounts(section.slug, viewer),
    gradeCounts(section.slug, viewer),
    levelCounts(section.slug, viewer),
  ]);
  const items = rows.slice(0, PAGE_SIZE);
  const board = (
    <Suspense>
      <SectionBoard
        section={section}
        initialItems={items}
        initialHasMore={rows.length > PAGE_SIZE}
        totalCount={total}
        typeCounts={counts}
        subjectCounts={subjects}
        gradeCounts={grades}
        levelCounts={levels}
        currentUser={user ? { id: user.id, name: user.name, role: user.role } : null}
      />
    </Suspense>
  );

  // قسم «معلمات مبدعات»: يبدأ برحلة المعلمة وتحدي الأسبوع ومكتبة الموارد،
  // ثم تظهر إضافات المعلمات نفسها في القسم.
  if (section.slug === "ai") {
    return (
      <div className="space-y-8">
        <MualimatHub extraCount={total} />
        <div id="teacher-additions" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2 border-t border-slate-200 pt-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 md:text-2xl">إضافات المعلمات في القسم</h2>
              <p className="mt-1 text-sm text-slate-500">أدوات وبرومبتات ومشاركات أضافتها المعلمات — أضيفي إضافتك أيضًا.</p>
            </div>
            <Link href="/dashboard/new" className="text-sm font-bold text-indigo-700 hover:underline">
              + شاركي إضافة جديدة
            </Link>
          </div>
          {board}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {(SECTION_BANNERS[section.slug] ?? []).map((b) => {
        const inner = (
          <>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/20 text-2xl">{b.icon}</span>
              <div>
                <p className="font-bold">{b.title}</p>
                <p className="text-xs text-white/90">{b.text}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-xl bg-white px-4 py-2 text-sm font-bold text-indigo-700">{b.external ? "افتح ↗" : "افتحيه ←"}</span>
          </>
        );
        const cls =
          "flex items-center justify-between gap-4 rounded-3xl bg-gradient-to-l from-indigo-600 via-violet-600 to-fuchsia-600 p-5 text-white shadow-xl transition hover:brightness-110";
        return b.external ? (
          <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" className={cls}>
            {inner}
          </a>
        ) : (
          <Link key={b.href} href={b.href} className={cls}>
            {inner}
          </Link>
        );
      })}
      {board}
    </div>
  );
}
