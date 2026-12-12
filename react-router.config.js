import { copyFile } from "node:fs/promises";
import path from "node:path";
import projects from "./src/data/projects.json" with { type: "json" };

/** @type {import("@react-router/dev/config").Config} */
export default {
  appDirectory: "src",
  ssr: false,
  prerender: () => {
    const paths = ["/", ...projects.map((p) => `/projects/${p.slug}`)];
    return [...paths, ...paths.map((p) => (p === "/" ? "/es" : `/es${p}`))];
  },

  async buildEnd({ viteConfig }) {
    const client = viteConfig.build.outDir;
    await copyFile(path.join(client, "__spa-fallback.html"), path.join(client, "404.html"));
  },
};