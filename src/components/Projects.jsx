import { Link } from "react-router";
import { motion } from "framer-motion";
import ProjectGrid from "./ProjectGrid.jsx";
import projects from "../data/projects.json";
import { useLang } from "../context/LangContext";

const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));

const texts = {
  en: { title: "Featured projects", all: `See all projects (${projects.length})` },
  es: { title: "Proyectos destacados", all: `Ver todos los proyectos (${projects.length})` },
};

export default function Projects() {
  const { lang, localize } = useLang();

  return (
    <section id="projects" className="max-w-6xl mx-auto p-6">
      <motion.h2
        className="text-3xl font-bold text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {texts[lang].title}
      </motion.h2>

      <ProjectGrid projects={featured} />

      <div className="flex justify-center mt-10">
        <Link
          to={localize("/projects")}
          className="px-6 py-3 rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
        >
          {texts[lang].all} →
        </Link>
      </div>
    </section>
  );
}