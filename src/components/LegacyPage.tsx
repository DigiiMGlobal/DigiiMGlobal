import DgScripts from "./DgScripts";
import type { PageData } from "@/lib/pages";

export default function LegacyPage({ page }: { page: PageData }) {
  const noLn = Boolean(page.bodyAttrs["data-no-ln"]);
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      <DgScripts scripts={page.scripts} waMsg={page.waMsg || undefined} noLn={noLn} />
    </>
  );
}
