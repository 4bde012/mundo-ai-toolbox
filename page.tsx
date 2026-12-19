import { MundoApp } from "@/components/mundo-app";
import { getPrompts } from "@/lib/prompts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const prompts = await getPrompts();
  return <MundoApp initialPrompts={prompts} />;
}
