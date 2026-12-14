import { copyFile, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

async function getPages() {
  const projects = JSON.parse(await readFile("src/data/projects.json", "utf8"));
  return ["/", "/projects", ...projects.map((p) => `/projects/${p.slug}`)];
}
const toEs = (p) => (p === "/" ? "/es" : `/es${p}`);

/** @type {import("@react-router/dev/config").Config} */
export default {
  appDirectory: "src",
  ssr: false,
  future: {
    v8_middleware: true,
    v8_splitRouteModules: true,
    v8_viteEnvironmentApi: true,
    v8_passThroughRequests: true,
    v8_trailingSlashAwareDataRequests: true,
  },
  async prerender() {
    const pages = await getPages();
    return [...pages, ...pages.map(toEs)];
  },

  async buildEnd({ viteConfig }) {
    const client = viteConfig.environments?.client?.build?.outDir ?? viteConfig.build.outDir;
    const site = (viteConfig.env.VITE_SITE_URL ?? "").replace(/\/$/, "");
    const pages = await getPages();

    await copyFile(path.join(client, "__spa-fallback.html"), path.join(client, "404.html"));

    const entry = (loc, en, es) => `  <url>
    <loc>${site}${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${site}${en}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${site}${es}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${en}"/>
  </url>`;
    const urls = pages.flatMap((p) => [entry(p, p, toEs(p)), entry(toEs(p), p, toEs(p))]);
    await writeFile(
      path.join(client, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`,
    );

    await writeFile(
      path.join(client, "robots.txt"),
      `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
    );
  },
};