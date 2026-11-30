import fs from "fs";
import path from "path";

export type PageData = {
  slug: string;
  route: string;
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  jsonLd: string | null;
  waMsg: string;
  bodyAttrs: Record<string, string>;
  html: string;
  scripts: string[];
};

const PAGES_DIR = path.join(process.cwd(), "src/content/pages");

export function getPage(slug: string): PageData | null {
  const file = path.join(PAGES_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as PageData;
}

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith(".json") && f !== "_index.json")
    .map((f) => f.replace(/\.json$/, ""))
    .filter((s) => s !== "index" && s !== "404");
}
