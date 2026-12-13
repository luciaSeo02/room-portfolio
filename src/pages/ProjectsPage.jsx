import { useSearchParams } from "react-router";
import { motion } from "framer-motion";
import ProjectGrid from "../components/ProjectGrid.jsx";
import projects from "../data/projects.json";
import { useLang, getLangFromPath } from "../context/LangContext";
import { useHydrated } from "../hooks/useHydrated";
import { seoMeta } from "../config/seo";

const SEO = {
  en: {
    title: "Projects · Lucía Seoane Loureda",
    description:
      "All projects by Lucía Seoane Loureda: fullstack web apps, client websites, 3D scenes and animations.",
  },
  es: {
    title: "Proyectos · Lucía Seoane Loureda",
    description:
      "Todos los proyectos de Lucía Seoane Loureda: aplicaciones web fullstack, webs para clientes, escenas 3D y animaciones.",
  },
};

export function meta({ location }) {
  const lang = getLangFromPath(location.pathname);
  return seoMeta({ pathname: location.pathname, ...SEO[lang] });
}

const texts = {
  en: {
    title: "All projects",
    all: "All",
    tags: "Technologies",
    clear: "Clear filters",
    count: (n) => `${n} ${n === 1 ? "project" : "projects"}`,
    empty: "No projects match these filters.",
  },
  es: {
    title: "Todos los proyectos",
    all: "Todos",
    tags: "Tecnologías",
    clear: "Quitar filtros",
    count: (n) => `${n} ${n === 1 ? "proyecto" : "proyectos"}`,
    empty: "Ningún proyecto coincide con estos filtros.",
  },
};

const byDate = [...projects].sort((a, b) => new Date(b.date) - new Date(a.date));
const categories = [...new Set(projects.map((p) => p.category))];

function tagsOf(list) {
  const count = new Map();
  for (const p of list) for (const t of p.tags) count.set(t, (count.get(t) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

function Chip({ active, onClick, children, small }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border transition ${small ? "px-3 py-1 text-sm" : "px-4 py-2"} ${
        active
          ? "bg-blue-500 text-white border-blue-500"
          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
      }`}
    >
      {children}
    </button>
  );
}

export default function ProjectsPage() {
  const { lang } = useLang();
  const t = texts[lang];

  const [searchParams, setSearchParams] = useSearchParams();
  const hydrated = useHydrated();
  const category = hydrated ? searchParams.get("category") : null;
  const tag = hydrated ? searchParams.get("tag") : null;

  const setFilter = (next) => {
    const params = new URLSearchParams();
    if (next.category) params.set("category", next.category);
    if (next.tag) params.set("tag", next.tag);
    setSearchParams(params, { replace: true, preventScrollReset: true });
  };

  const inCategory = category ? byDate.filter((p) => p.category === category) : byDate;
  const visible = tag ? inCategory.filter((p) => p.tags.includes(tag)) : inCategory;
  const availableTags = tagsOf(inCategory);

  return (
    <section className="max-w-6xl mx-auto p-6 pb-16">
      <motion.h1
        className="text-4xl font-bold text-center mt-6 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {t.title}
      </motion.h1>

      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <Chip active={!category} onClick={() => setFilter({})}>
          {t.all}
        </Chip>
        {categories.map((cat) => (
          <Chip
            key={cat}
            active={category === cat}
            onClick={() => setFilter({ category: cat })}
          >
            {cat}
          </Chip>
        ))}
      </div>

      <div className="mb-8">
        <p className="text-center text-sm text-gray-500 mb-3">{t.tags}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {availableTags.map((name) => (
            <Chip
              key={name}
              small
              active={tag === name}
              onClick={() => setFilter({ category, tag: tag === name ? null : name })}
            >
              {name}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
        <span>{t.count(visible.length)}</span>
        {(category || tag) && (
          <button type="button" onClick={() => setFilter({})} className="text-blue-500 hover:underline">
            {t.clear}
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <ProjectGrid projects={visible} />
      ) : (
        <p className="text-center text-gray-500 py-12">{t.empty}</p>
      )}
    </section>
  );
}