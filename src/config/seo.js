import { SITE_URL } from "./site.js";
import { LANGS, DEFAULT_LANG, getLangFromPath, localizePath, stripLang } from "../context/LangContext";

const SITE_NAME = "Lucía Seoane Loureda";
const OG_LOCALES = { en: "en_US", es: "es_ES" };

export function seoMeta({
  pathname,
  title,
  description,
  image = "/og/home.jpg",
  imageAlt = title,
  type = "website",
}) {
  const lang = getLangFromPath(pathname);
  const page = stripLang(pathname);
  const urlFor = (l) => SITE_URL + localizePath(page, l);
  const url = urlFor(lang);

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },

    // Same page in every language, so Google shows the right one
    ...LANGS.map((l) => ({ tagName: "link", rel: "alternate", hrefLang: l, href: urlFor(l) })),
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: urlFor(DEFAULT_LANG) },

    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: SITE_URL + image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    { property: "og:locale", content: OG_LOCALES[lang] },
    ...LANGS.filter((l) => l !== lang).map((l) => ({
      property: "og:locale:alternate",
      content: OG_LOCALES[l],
    })),
    { name: "twitter:card", content: "summary_large_image" },
  ];
}