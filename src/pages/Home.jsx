import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { seoMeta } from "../config/seo";
import { getLangFromPath } from "../context/LangContext";

const SEO = {
  en: {
    title: "Lucía Seoane Loureda · Fullstack Developer & 3D Artist",
    description:
      "Portfolio of Lucía Seoane Loureda, fullstack web developer and 3D artist from A Coruña. Web projects, client work and interactive 3D.",
    imageAlt: "Lucía Seoane Loureda's 3D room portfolio",
  },
  es: {
    title: "Lucía Seoane Loureda · Desarrolladora Fullstack y Artista 3D",
    description:
      "Portfolio de Lucía Seoane Loureda, desarrolladora web fullstack y artista 3D de A Coruña. Proyectos web, trabajos para clientes y 3D interactivo.",
    imageAlt: "Portfolio 3D de Lucía Seoane Loureda",
  },
};

export function meta({ location }) {
  const lang = getLangFromPath(location.pathname);
  return seoMeta({ pathname: location.pathname, ...SEO[lang] });
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </>
  );
}