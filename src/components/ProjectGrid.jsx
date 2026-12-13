import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";
import { useLang } from "../context/LangContext";

export default function ProjectGrid({ projects }) {
  const { lang } = useLang();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <ProjectCard
              title={project.title}
              shortDescription={project.shortDescription}
              mainImage={project.mainImage}
              tags={project.tags}
              cardTags={project.cardTags}
              client={project.client}
              lang={lang}
              slug={project.slug}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}