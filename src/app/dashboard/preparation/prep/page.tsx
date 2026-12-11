import { getCurrentUser } from "@/lib/auth";
import { aiConfigured } from "@/lib/ai";
import { PrepGenerator } from "@/components/PrepGenerator";

export const dynamic = "force-dynamic";

export default async function PrepStudioPage() {
  const user = await getCurrentUser();
  return <PrepGenerator loggedIn={!!user} aiEnabled={aiConfigured()} />;
}
