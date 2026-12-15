/**
 * كتب الطالب الرسمية من مكتبة وزارة التربية والتعليم — الترم الأول ٢٠٢٦/٢٠٢٧.
 * المصدر: https://ellibrary.moe.gov.eg/books/Books-Primary/
 * الملفات على CDN الوزارة (روابط مباشرة)، ولا تُستضاف على المنصة.
 * اللينك بيحتوي السنة، فلازم تحديث سنوي.
 */

export type MoeBook = {
  grade: string;
  subject: string;
  url: string;
  sizeMb: number;
};

export const MOE_TERM_LABEL = "الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧";
export const MOE_SOURCE_URL = "https://ellibrary.moe.gov.eg/books/Books-Primary/";

export const MOE_BOOKS: MoeBook[] = [
  { grade: "الصف الأول الابتدائي", subject: "اللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Arabic_language_prim1_t1.pdf", sizeMb: 70.0 },
  { grade: "الصف الأول الابتدائي", subject: "اللغة الإنجليزية-لغة أجنبية أولى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/English_language_prim1_t1.pdf", sizeMb: 78.0 },
  { grade: "الصف الأول الابتدائي", subject: "الرياضيات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_Ar_prim1_t1.pdf", sizeMb: 30.4 },
  { grade: "الصف الأول الابتدائي", subject: "الرياضيات باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_EN_P1_T1.pdf", sizeMb: 37.6 },
  { grade: "الصف الأول الابتدائي", subject: "الرياضيات باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_FR_P1_T1.pdf", sizeMb: 24.9 },
  { grade: "الصف الأول الابتدائي", subject: "التربية الدينية الإسلامية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Islamic_religion_prim1_t1.pdf", sizeMb: 26.5 },
  { grade: "الصف الأول الابتدائي", subject: "التربية الدينية المسيحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Cristian_religion_prim1_t1.pdf", sizeMb: 17.7 },
  { grade: "الصف الثاني الابتدائي", subject: "اللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Arabic_language_prim2_t1.pdf", sizeMb: 31.4 },
  { grade: "الصف الثاني الابتدائي", subject: "اللغة الإنجليزية-لغة أجنبية أولى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/English_language_prim2_t1.pdf", sizeMb: 38.1 },
  { grade: "الصف الثاني الابتدائي", subject: "الرياضيات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Math_Ar_prim2_t1.pdf", sizeMb: 31.2 },
  { grade: "الصف الثاني الابتدائي", subject: "الرياضيات باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Math_EN_P2_T1.pdf", sizeMb: 32.6 },
  { grade: "الصف الثاني الابتدائي", subject: "التربية الدينية الإسلامية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Islamic_religion_prim2_t1.pdf", sizeMb: 21.2 },
  { grade: "الصف الثاني الابتدائي", subject: "التربية الدينية المسيحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Cristian_religion_prim2_t1.pdf", sizeMb: 13.9 },
  { grade: "الصف الثالث الابتدائي", subject: "اللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Arabic_language_prim3_t1.pdf", sizeMb: 36.7 },
  { grade: "الصف الثالث الابتدائي", subject: "اللغة الإنجليزية-لغة أجنبية أولى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/English_language_prim3_t1.pdf", sizeMb: 24.6 },
  { grade: "الصف الثالث الابتدائي", subject: "الرياضيات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_Ar_prim3_t1.pdf", sizeMb: 23.7 },
  { grade: "الصف الثالث الابتدائي", subject: "الرياضيات باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_EN_P3_T1.pdf", sizeMb: 23.5 },
  { grade: "الصف الثالث الابتدائي", subject: "الرياضيات باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_FR_P3_T1.pdf", sizeMb: 17.1 },
  { grade: "الصف الثالث الابتدائي", subject: "التربية الدينية الإسلامية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Islamic_religion_prim3_t1.pdf", sizeMb: 36.7 },
  { grade: "الصف الثالث الابتدائي", subject: "التربية الدينية المسيحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Cristian_religion_prim3_t1.pdf", sizeMb: 11.5 },
  { grade: "الصف الرابع الابتدائي", subject: "اللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Arabic_language_prim4_t1.pdf", sizeMb: 63.5 },
  { grade: "الصف الرابع الابتدائي", subject: "اللغة الإنجليزية-لغة أجنبية أولى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/English_language_prim4_t1.pdf", sizeMb: 27.8 },
  { grade: "الصف الرابع الابتدائي", subject: "الرياضيات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_Ar_prim4_t1.pdf", sizeMb: 24.3 },
  { grade: "الصف الرابع الابتدائي", subject: "الرياضيات باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_EN_P4_T1.pdf", sizeMb: 24.9 },
  { grade: "الصف الرابع الابتدائي", subject: "الرياضيات باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_FR_P4_T1.pdf", sizeMb: 96.3 },
  { grade: "الصف الرابع الابتدائي", subject: "التربية الدينية الإسلامية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Islamic_religion_prim4_t1.pdf", sizeMb: 33.4 },
  { grade: "الصف الرابع الابتدائي", subject: "التربية الدينية المسيحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Cristian_religion_prim4_t1.pdf", sizeMb: 42.7 },
  { grade: "الصف الرابع الابتدائي", subject: "العلوم باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_Ar_prim4_t1.pdf", sizeMb: 34.5 },
  { grade: "الصف الرابع الابتدائي", subject: "العلوم باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_EN_PRIM4_Tr1.pdf", sizeMb: 28.1 },
  { grade: "الصف الرابع الابتدائي", subject: "العلوم باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_FR_prim4_TR1.pdf", sizeMb: 60.4 },
  { grade: "الصف الرابع الابتدائي", subject: "الدراسات الاجتماعية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Social_studies_prim4_t1.pdf", sizeMb: 61.4 },
  { grade: "الصف الرابع الابتدائي", subject: "تكنولوجيا المعلومات والاتصالات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/ICT_ARABIC_Prim4_TR1.pdf", sizeMb: 12.7 },
  { grade: "الصف الرابع الابتدائي", subject: "مهارات إدارة الأسرة وريادة الأعمال", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Family_management_Prim4_TR1.pdf", sizeMb: 18.8 },
  { grade: "الصف الرابع الابتدائي", subject: "مهارات الزراعة وريادة الأعمال", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Farming_skills_prim4_t1.pdf", sizeMb: 8.5 },
  { grade: "الصف الرابع الابتدائي", subject: "المكتبات ومهارات البحث", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Libraries_prim4_t1.pdf", sizeMb: 1.2 },
  { grade: "الصف الرابع الابتدائي", subject: "التربية المسرحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Theater_prim4_t1.pdf", sizeMb: 2.6 },
  { grade: "الصف الخامس الابتدائي", subject: "اللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Arabic_langugae_prim5_t1.pdf", sizeMb: 35.6 },
  { grade: "الصف الخامس الابتدائي", subject: "اللغة الإنجليزية-لغة أجنبية أولى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/English_language_prim5_t1.pdf", sizeMb: 17.9 },
  { grade: "الصف الخامس الابتدائي", subject: "الرياضيات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Math_Ar_prim5_t1.pdf", sizeMb: 48.6 },
  { grade: "الصف الخامس الابتدائي", subject: "الرياضيات باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Math_EN_prim5_t1.pdf", sizeMb: 35.5 },
  { grade: "الصف الخامس الابتدائي", subject: "الرياضيات باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Math_FR_prim5_TR1.pdf", sizeMb: 16.4 },
  { grade: "الصف الخامس الابتدائي", subject: "التربية الدينية الإسلامية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Islamic_prim5_tr1.pdf", sizeMb: 25.3 },
  { grade: "الصف الخامس الابتدائي", subject: "التربية الدينية المسيحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Cristian_reliogion_prim5_t1.pdf", sizeMb: 46.7 },
  { grade: "الصف الخامس الابتدائي", subject: "العلوم باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Science_Ar_prim5_t1.pdf", sizeMb: 30.7 },
  { grade: "الصف الخامس الابتدائي", subject: "العلوم باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Science_EN_Prim5_TR1.pdf", sizeMb: 62.7 },
  { grade: "الصف الخامس الابتدائي", subject: "العلوم باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Science_FR_prim5_TR1.pdf", sizeMb: 60.1 },
  { grade: "الصف الخامس الابتدائي", subject: "الدراسات الاجتماعية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Social_studies_prim5_t1.pdf", sizeMb: 22.7 },
  { grade: "الصف الخامس الابتدائي", subject: "تكنولوجيا المعلومات والاتصالات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/ICT_ARABIC_Prim5_TR1.pdf", sizeMb: 13.7 },
  { grade: "الصف الخامس الابتدائي", subject: "مهارات إدارة الأسرة وريادة الأعمال", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Family_management_Prim5_TR1.pdf", sizeMb: 17.9 },
  { grade: "الصف الخامس الابتدائي", subject: "مهارات الزراعة وريادة الأعمال", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Farming_skills_prim5_t1.pdf", sizeMb: 10.9 },
  { grade: "الصف الخامس الابتدائي", subject: "المكتبات ومهارات البحث", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Libraries_prim5_t1.pdf", sizeMb: 2.1 },
  { grade: "الصف الخامس الابتدائي", subject: "التربية المسرحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Theater_prim5_t1.pdf", sizeMb: 2.5 },
  { grade: "الصف السادس الابتدائي", subject: "اللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Arabic_Primary6_T1.pdf", sizeMb: 44.3 },
  { grade: "الصف السادس الابتدائي", subject: "اللغة الإنجليزية-لغة أجنبية أولى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/English_Primary6_T1.pdf", sizeMb: 39.4 },
  { grade: "الصف السادس الابتدائي", subject: "الرياضيات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_Primary6_T1.pdf", sizeMb: 65.0 },
  { grade: "الصف السادس الابتدائي", subject: "الرياضيات باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_EN_P6_T1.pdf", sizeMb: 32.8 },
  { grade: "الصف السادس الابتدائي", subject: "الرياضيات باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_FR_P6_T1.pdf", sizeMb: 8.3 },
  { grade: "الصف السادس الابتدائي", subject: "التربية الدينية الإسلامية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Islamic_Education_Primary6_T1.pdf", sizeMb: 13.5 },
  { grade: "الصف السادس الابتدائي", subject: "التربية الدينية المسيحية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Christian_Education_Primary6_T1.pdf", sizeMb: 14.1 },
  { grade: "الصف السادس الابتدائي", subject: "العلوم باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_Primary6_T1.pdf", sizeMb: 32.9 },
  { grade: "الصف السادس الابتدائي", subject: "العلوم باللغة الإنجليزية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_EN_prim6_TR1.pdf", sizeMb: 25.3 },
  { grade: "الصف السادس الابتدائي", subject: "العلوم باللغة الفرنسية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_FR_prim6_TR1.pdf", sizeMb: 26.1 },
  { grade: "الصف السادس الابتدائي", subject: "الدراسات الاجتماعية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Social_Studies_Primary6_T1.pdf", sizeMb: 90.0 },
  { grade: "الصف السادس الابتدائي", subject: "تكنولوجيا المعلومات والاتصالات باللغة العربية", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/ICT_ARABIC_Prim6_TR1.pdf", sizeMb: 10.8 },
  { grade: "الصف السادس الابتدائي", subject: "مهارات إدارة الأسرة وريادة الأعمال", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Family_management_Prim6_TR1.pdf", sizeMb: 14.4 },
  { grade: "الصف السادس الابتدائي", subject: "مهارات الزراعة وريادة الأعمال", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Farming_skills_prim6_t1.pdf", sizeMb: 12.3 },
  { grade: "الصف السادس الابتدائي", subject: "المكتبات ومهارات البحث", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Libraries_prim6_t1.pdf", sizeMb: 3.2 },
  { grade: "الصف السادس الابتدائي", subject: "الإعلام التربوى", url: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Educational_Media_prim6_t1.pdf", sizeMb: 1.8 },
];

export const MOE_GRADES = ["الصف الأول الابتدائي", "الصف الثاني الابتدائي", "الصف الثالث الابتدائي", "الصف الرابع الابتدائي", "الصف الخامس الابتدائي", "الصف السادس الابتدائي"];

export function booksByGrade() {
  return MOE_GRADES.map((grade) => ({
    grade,
    books: MOE_BOOKS.filter((b) => b.grade === grade),
  })).filter((g) => g.books.length > 0);
}

/** اسم مادة مقروء: يشيل الشرطة والتكرار ويقصّر الطويل. */
export function subjectLabel(subject: string) {
  return subject.replace(/-/g, " — ").trim();
}
