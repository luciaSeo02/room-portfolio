export const SITE_URL = (
  import.meta.env.VITE_SITE_URL ?? "https://luciaseo-portfolio.vercel.app"
).replace(/\/$/, "");

export const absoluteUrl = (path = "/") =>
  /^https?:\/\//.test(path)
    ? path
    : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;