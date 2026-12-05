import type { Metadata } from "next";
import { KalimatiHub } from "@/components/KalimatiHub";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "كلماتي — تدريبات اللغة العربية | منصة معلمات التعليم المجتمعي",
  description: "تدريبات تفاعلية على المفردات والتراكيب: تقطيع الكلمات، المضاد، اسم وفعل وحرف، تحويل الجملة، خريطة الكلمة، والمفرد والمثنى والجمع.",
};

export default function KalimatiPage() {
  return <KalimatiHub />;
}
