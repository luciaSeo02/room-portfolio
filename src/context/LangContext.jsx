import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router";

export const LANGS = ["en", "es"];
export const DEFAULT_LANG = "en";

export function getLangFromPath(pathname) {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : DEFAULT_LANG;
}

export function stripLang(pathname) {
  if (getLangFromPath(pathname) === DEFAULT_LANG) return pathname;
  return pathname.slice(3) || "/";
}

export function localizePath(path, lang) {
  if (lang === DEFAULT_LANG) return path;
  const [base, hash] = path.split("#");
  const localized = base === "/" || base === "" ? `/${lang}` : `/${lang}${base}`;
  return hash !== undefined ? `${localized}#${hash}` : localized;
}

export function useLang() {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = getLangFromPath(location.pathname);

  const setLang = useCallback(
    (newLang) => {
      if (newLang === lang) return;
      const target = localizePath(stripLang(location.pathname), newLang);
      navigate(target + location.search + location.hash, { preventScrollReset: true });
    },
    [lang, location.pathname, location.search, location.hash, navigate],
  );

  const localize = useCallback((path) => localizePath(path, lang), [lang]);

  return { lang, setLang, localize };
}