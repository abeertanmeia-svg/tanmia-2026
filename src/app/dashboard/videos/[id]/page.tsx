import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { VideoLessonView } from "@/components/VideoLessonView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "درس بالفيديو — فصلنا | منصة معلمات التعليم المجتمعي",
};

export default async function VideoLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const lessonId = Number(id);
  return <VideoLessonView lessonId={Number.isInteger(lessonId) ? lessonId : 0} signedIn={Boolean(user)} />;
}
