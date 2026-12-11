import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { VideoLibrary } from "@/components/VideoLibrary";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "فصلنا — دروس المنهج بالفيديو | منصة معلمات التعليم المجتمعي",
  description: "قناة دروس المنهج بالفيديو: اختاري الصف والمادة، شاهدي الدرس، واكتبي أسئلتك في التعليقات.",
};

export default async function VideosPage() {
  const user = await getCurrentUser();
  return <VideoLibrary signedIn={Boolean(user)} />;
}
