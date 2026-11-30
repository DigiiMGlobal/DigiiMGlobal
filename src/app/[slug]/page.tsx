import LegacyPage from "@/components/LegacyPage";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { getAllSlugs, getPage } from "@/lib/pages";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return pageMetadata(page);
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return (
    <>
      <JsonLd json={page.jsonLd} />
      <LegacyPage page={page} />
    </>
  );
}
