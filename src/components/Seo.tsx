import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { SITE_URL } from "../config/site";

interface SeoProps {
  title: string;
  description: string;
  /** Route path beginning with "/", e.g. "/products" */
  path: string;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Per-page SEO: title, description, canonical and Open Graph tags. */
export default function Seo({ title, description, path }: SeoProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    document.title = title;
    document.documentElement.lang = i18n.language;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path, i18n.language]);

  return null;
}
