import type { Metadata } from "next";
import { Icon } from "@/components/Icons";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "منصة معلمات مصر - تنمية 2026 | معلمات مبدعات بالذكاء الاصطناعي",
  description:
    "مكتبة الموارد وخطط التدريس المفتوحة للمعلمات في التعليم المجتمعي والابتدائي: تحضير الدروس، علاج القرائية، إدارة الفصول متعددة المستويات، والوسائل التعليمية منخفضة التكلفة.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <a
          href="https://whatsapp.com/channel/0029Vb8VxGfJuyAEAsjOmm0C"
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-emerald-600 px-4 py-2 text-center text-sm font-bold text-white hover:bg-emerald-700"
        >
          <Icon name="megaphone" className="h-4 w-4" /> تابعي قناتنا على واتساب
        </a>
        {children}
      </body>
    </html>
  );
}
