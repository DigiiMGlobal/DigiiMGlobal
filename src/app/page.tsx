import LegacyPage from "@/components/LegacyPage";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { getPage } from "@/lib/pages";
import { notFound } from "next/navigation";

export function generateMetadata() {
  const page = getPage("index");
  if (!page) return {};
  return pageMetadata(page);
}

export default function HomePage() {
  const page = getPage("index");
  if (!page) notFound();
  return (
    <>
      <JsonLd json={page.jsonLd} />
      <LegacyPage page={page} />
    </>
  );
}
