/** فصلنا — قناة دروس المنهج بالفيديو: ثوابت ومساعدات مشتركة بين الواجهة والخادم. */

export const VIDEO_GRADES = [
  { value: 1, label: "الصف الأول" },
  { value: 2, label: "الصف الثاني" },
  { value: 3, label: "الصف الثالث" },
  { value: 4, label: "الصف الرابع" },
  { value: 5, label: "الصف الخامس" },
  { value: 6, label: "الصف السادس" },
];

export const VIDEO_SUBJECTS = [
  "القرآن الكريم",
  "التربية الدينية",
  "اللغة العربية",
  "الرياضيات",
  "العلوم",
  "الدراسات الاجتماعية",
  "اللغة الإنجليزية",
  "المهارات الحياتية",
  "متعدد التخصصات",
];

export const PLATFORM_LABELS: Record<string, string> = {
  youtube: "يوتيوب",
  vimeo: "فيميو",
  dailymotion: "ديلي موشن",
  facebook: "فيسبوك",
  instagram: "إنستجرام",
  telegram: "تليجرام",
  drive: "جوجل درايف",
  file: "ملف فيديو",
  link: "رابط خارجي",
};

export type ParsedVideo = {
  kind: keyof typeof PLATFORM_LABELS;
  label: string;
  embed?: string;
  thumb?: string;
  watch?: string;
  src?: string;
};

export type VideoLesson = {
  id: number;
  title: string;
  grade: number;
  subject: string;
  description: string;
  videoUrl: string;
  platform: string;
  authorName: string;
  status: "pending" | "approved" | "rejected";
  comments: number;
  createdAt: string;
};

export type VideoComment = {
  id: number;
  lessonId: number;
  authorName: string;
  text: string;
  createdAt: string;
};

export function gradeLabel(value: number) {
  return VIDEO_GRADES.find((g) => g.value === Number(value))?.label ?? `الصف ${value}`;
}

/** يحوّل رابط الفيديو الملصوق إلى شيء يمكن تشغيله داخل الصفحة (بدون استضافة على المنصة). */
export function parseVideo(url: string): ParsedVideo | null {
  const raw = String(url ?? "").trim();
  if (!raw) return null;
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  const yt = youtube(withProto);
  if (yt) return yt;
  const others: Array<(u: string) => ParsedVideo | null> = [vimeo, dailymotion, facebook, instagram, telegram, drive, videoFile];
  for (const fn of others) {
    const parsed = fn(withProto);
    if (parsed) return parsed;
  }
  return { kind: "link", label: PLATFORM_LABELS.link, watch: withProto };
}

function youtube(raw: string): ParsedVideo | null {
  const patterns = [
    /(?:youtube\.com|youtube-nocookie\.com)\/watch\?[^#]*\bv=([\w-]{6,})/i,
    /youtu\.be\/([\w-]{6,})/i,
    /(?:youtube\.com|youtube-nocookie\.com)\/embed\/([\w-]{6,})/i,
    /youtube\.com\/shorts\/([\w-]{6,})/i,
    /youtube\.com\/live\/([\w-]{6,})/i,
  ];
  let id: string | null = null;
  for (const re of patterns) {
    const m = raw.match(re);
    if (m) {
      id = m[1];
      break;
    }
  }
  if (!id && /^[\w-]{11}$/.test(raw)) id = raw;
  if (!id) return null;
  return {
    kind: "youtube",
    label: PLATFORM_LABELS.youtube,
    embed: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
    thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    watch: `https://www.youtube.com/watch?v=${id}`,
  };
}

function vimeo(url: string): ParsedVideo | null {
  const m = url.match(/vimeo\.com\/(?:video\/)?(\d{5,})(?:\/([\w]+))?/i);
  if (!m) return null;
  return {
    kind: "vimeo",
    label: PLATFORM_LABELS.vimeo,
    embed: `https://player.vimeo.com/video/${m[1]}`,
    watch: url,
  };
}

function dailymotion(url: string): ParsedVideo | null {
  const m = url.match(/dailymotion\.com\/(?:video|embed\/video)\/([\w]+)/i);
  if (!m) return null;
  return {
    kind: "dailymotion",
    label: PLATFORM_LABELS.dailymotion,
    embed: `https://www.dailymotion.com/embed/video/${m[1]}`,
    thumb: `https://www.dailymotion.com/thumbnail/video/${m[1]}`,
    watch: url,
  };
}

function facebook(url: string): ParsedVideo | null {
  if (!/(?:facebook\.com|fb\.watch)/i.test(url)) return null;
  return {
    kind: "facebook",
    label: PLATFORM_LABELS.facebook,
    embed: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`,
    watch: url,
  };
}

function instagram(url: string): ParsedVideo | null {
  const m = url.match(/instagram\.com\/(?:reel|p|tv)\/([\w-]+)/i);
  if (!m) return null;
  return {
    kind: "instagram",
    label: PLATFORM_LABELS.instagram,
    embed: `https://www.instagram.com/p/${m[1]}/embed`,
    watch: url,
  };
}

function telegram(url: string): ParsedVideo | null {
  if (!/t\.me\//i.test(url)) return null;
  return { kind: "telegram", label: PLATFORM_LABELS.telegram, watch: url };
}

function drive(url: string): ParsedVideo | null {
  const m = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{10,})/i);
  if (!m) return null;
  return {
    kind: "drive",
    label: PLATFORM_LABELS.drive,
    embed: `https://drive.google.com/file/d/${m[1]}/preview`,
    watch: url,
  };
}

function videoFile(url: string): ParsedVideo | null {
  if (!/\.(mp4|webm|ogv|m4v|mov)(\?|#|$)/i.test(url)) return null;
  return { kind: "file", label: PLATFORM_LABELS.file, src: url };
}
