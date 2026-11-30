import LegacyPage from "@/components/LegacyPage";
import { getPage } from "@/lib/pages";

export default function NotFound() {
  const page = getPage("404");
  if (!page) {
    return (
      <main id="main" style={{ padding: 40 }}>
        <h1>Page not found</h1>
        <a href="/">Go home</a>
      </main>
    );
  }
  return <LegacyPage page={page} />;
}
