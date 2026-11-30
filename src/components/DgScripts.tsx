"use client";

import { useEffect, useMemo } from "react";

type Props = {
  scripts?: string[];
  waMsg?: string;
  noLn?: boolean;
};

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-dg-src="${src}"]`,
    );
    if (existing) {
      if (existing.dataset.loaded === "1") resolve();
      else existing.addEventListener("load", () => resolve(), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.dataset.dgSrc = src;
    s.onload = () => {
      s.dataset.loaded = "1";
      resolve();
    };
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(s);
  });
}

export default function DgScripts({ scripts = [], waMsg, noLn }: Props) {
  const scriptKey = useMemo(() => scripts.join("|"), [scripts]);

  useEffect(() => {
    if (waMsg) document.body.setAttribute("data-wa-msg", waMsg);
    else document.body.removeAttribute("data-wa-msg");
    if (noLn) document.body.setAttribute("data-no-ln", "");
    else document.body.removeAttribute("data-no-ln");
  }, [waMsg, noLn]);

  useEffect(() => {
    let cancelled = false;
    const list = scriptKey ? scriptKey.split("|") : [];
    (async () => {
      try {
        await loadScript("/js/config.js");
        await loadScript("/js/data.js");
        if (cancelled) return;
        document
          .querySelectorAll('script[data-dg-src="/js/dg.js"]')
          .forEach((n) => n.remove());
        delete (window as unknown as { dg?: unknown }).dg;
        await loadScript("/js/dg.js");
        for (const name of list) {
          if (cancelled) return;
          const src = `/js/${name}`;
          document
            .querySelectorAll(`script[data-dg-src="${src}"]`)
            .forEach((n) => n.remove());
          await loadScript(src);
        }
      } catch (e) {
        console.error(e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [scriptKey]);

  return null;
}
