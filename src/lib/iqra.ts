// ── «أقرأ وأكتب»: مكتبة الحروف والحركات والكلمات والجمل ──
// الحروف والحركات: محتوى تعليمي قياسي (٢٨ حرفًا + الحركات والمدود والسكون والتنوين).
// الكلمات والجمل: مأخوذة من مكتبة «كلماتي» الموجودة (src/lib/kalimati.ts) — لا تكرار لمكتبة قائمة.

import { SEGMENT_WORDS, OPPOSITE_PAIRS, CLASSIFY_WORDS, SENTENCES } from "./kalimati";

export type LetterRow = {
  letter: string;
  name: string;
  forms: { isolated: string; initial: string; medial: string; final: string };
  examples: string[];
};

export const LETTERS: LetterRow[] = [
  { letter: "ا", name: "ألف", forms: { isolated: "ا", initial: "ا", medial: "ـا", final: "ـا" }, examples: ["أَسَد", "أَرْنَب", "بَاب"] },
  { letter: "ب", name: "باء", forms: { isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" }, examples: ["بَاب", "بَقَرَة", "كِتَاب"] },
  { letter: "ت", name: "تاء", forms: { isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" }, examples: ["تَمْر", "تُفَّاح", "بِنْت"] },
  { letter: "ث", name: "ثاء", forms: { isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" }, examples: ["ثَعْلَب", "ثَلَاثَة", "مِثْل"] },
  { letter: "ج", name: "جيم", forms: { isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" }, examples: ["جَمَل", "جَبَل", "نَجْم"] },
  { letter: "ح", name: "حاء", forms: { isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" }, examples: ["حِصَان", "حَقِيبَة", "مِفْتَاح"] },
  { letter: "خ", name: "خاء", forms: { isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" }, examples: ["خُبْز", "خَرُوف", "مَطْبَخ"] },
  { letter: "د", name: "دال", forms: { isolated: "د", initial: "د", medial: "ـد", final: "ـد" }, examples: ["دَجَاجَة", "دَرْس", "وَلَد"] },
  { letter: "ذ", name: "ذال", forms: { isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" }, examples: ["ذَهَب", "ذِئْب", "لَذِيذ"] },
  { letter: "ر", name: "راء", forms: { isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" }, examples: ["رَجُل", "رُمَّان", "بَحْر"] },
  { letter: "ز", name: "زاي", forms: { isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" }, examples: ["زَهْرَة", "زَيْت", "مَوْز"] },
  { letter: "س", name: "سين", forms: { isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" }, examples: ["سَمَك", "سَيَّارَة", "شَمْس"] },
  { letter: "ش", name: "شين", forms: { isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" }, examples: ["شَجَرَة", "شَمْس", "عَشَرَة"] },
  { letter: "ص", name: "صاد", forms: { isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" }, examples: ["صَقْر", "صَابُون", "مِقَصّ"] },
  { letter: "ض", name: "ضاد", forms: { isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" }, examples: ["ضِفْدَع", "ضَوْء", "أَرْض"] },
  { letter: "ط", name: "طاء", forms: { isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط" }, examples: ["طَائِر", "طَمَاطِم", "بَطَّة"] },
  { letter: "ظ", name: "ظاء", forms: { isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ" }, examples: ["ظَرْف", "ظِلّ", "حَظّ"] },
  { letter: "ع", name: "عين", forms: { isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع" }, examples: ["عَيْن", "عُصْفُور", "عَسَل"] },
  { letter: "غ", name: "غين", forms: { isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ" }, examples: ["غَزَال", "غَيْم", "صَغِير"] },
  { letter: "ف", name: "فاء", forms: { isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف" }, examples: ["فِيل", "فَرَاشَة", "خَرُوف"] },
  { letter: "ق", name: "قاف", forms: { isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق" }, examples: ["قَمَر", "قَلَم", "بَقَرَة"] },
  { letter: "ك", name: "كاف", forms: { isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك" }, examples: ["كِتَاب", "كَلْب", "سَمَك"] },
  { letter: "ل", name: "لام", forms: { isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" }, examples: ["لَيْمُون", "لَوْح", "جَمَل"] },
  { letter: "م", name: "ميم", forms: { isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" }, examples: ["مَاء", "مَدْرَسَة", "قَلَم"] },
  { letter: "ن", name: "نون", forms: { isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" }, examples: ["نَجْم", "نَحْلَة", "بُسْتَان"] },
  { letter: "ه", name: "هاء", forms: { isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه" }, examples: ["هِلَال", "هَدِيَّة", "وَجْه"] },
  { letter: "و", name: "واو", forms: { isolated: "و", initial: "و", medial: "ـو", final: "ـو" }, examples: ["وَرْدَة", "وَلَد", "دَلْو"] },
  { letter: "ي", name: "ياء", forms: { isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي" }, examples: ["يَد", "يَاسَمِين", "كُرْسِيّ"] },
];

export type MarkRow = { symbol: string; name: string; note: string; examples: string[] };

export const HARAKAT: MarkRow[] = [
  { symbol: "بَ", name: "الفتحة", note: "شرطة صغيرة فوق الحرف", examples: ["بَ", "تَ", "كَتَبَ"] },
  { symbol: "بُ", name: "الضمة", note: "واو صغيرة فوق الحرف", examples: ["بُ", "تُ", "كُتُب"] },
  { symbol: "بِ", name: "الكسرة", note: "شرطة صغيرة تحت الحرف", examples: ["بِ", "تِ", "بِنْت"] },
];

export const MUDUD: MarkRow[] = [
  { symbol: "بَا", name: "المد بالألف", note: "ألف بعد الفتحة — يُمدّ الصوت", examples: ["بَا", "مَا", "بَاب"] },
  { symbol: "بُو", name: "المد بالواو", note: "واو بعد الضمة — يُمدّ الصوت", examples: ["بُو", "نُور", "يَقُول"] },
  { symbol: "بِي", name: "المد بالياء", note: "ياء بعد الكسرة — يُمدّ الصوت", examples: ["بِي", "فِيل", "كَبِير"] },
];

export const SUKUN: MarkRow[] = [
  { symbol: "بْ", name: "السكون", note: "دائرة صغيرة فوق الحرف — يُنطق ساكنًا", examples: ["بْ", "مَدْرَسَة", "شَمْس"] },
];

export const TANWEEN: MarkRow[] = [
  { symbol: "بًا", name: "تنوين الفتح", note: "فتحتان فوق الحرف", examples: ["بًا", "كِتَابًا", "وَلَدًا"] },
  { symbol: "بٌ", name: "تنوين الضم", note: "ضمتان فوق الحرف", examples: ["بٌ", "كِتَابٌ", "وَلَدٌ"] },
  { symbol: "بٍ", name: "تنوين الكسر", note: "كسرتان تحت الحرف", examples: ["بٍ", "كِتَابٍ", "وَلَدٍ"] },
];

/** مجموعات الكلمات — كلها من مكتبة «كلماتي» القائمة، بدون محتوى جديد. */
export const WORD_GROUPS: { key: string; label: string; note: string; words: string[] }[] = [
  {
    key: "kalimati",
    label: "كلمات من مكتبة كلماتي",
    note: "٢٠ كلمة من تدريب تقطيع الكلمات",
    words: SEGMENT_WORDS.map((w) => w.word),
  },
  {
    key: "opposites",
    label: "المتضادات",
    note: "٢٠ زوجًا من تدريب المضاد",
    words: OPPOSITE_PAIRS.flatMap((p) => [p.word, p.opposite]),
  },
  {
    key: "classify",
    label: "أسماء وأفعال وحروف",
    note: "٣٠ كلمة من تدريب اسم وفعل وحرف",
    words: CLASSIFY_WORDS.map((w) => w.word),
  },
];

/** جمل قصيرة للقراءة — من تدريب تحويل الجملة في «كلماتي». */
export const SENTENCE_LIST = SENTENCES.map((s) => ({ nominal: s.nominal, verbal: s.verbal }));

export function letterExamples(letter: string): string[] {
  return LETTERS.find((l) => l.letter === letter)?.examples ?? [];
}
