import { Link } from "react-router-dom";
import { useLang } from "../context/LangContext";

export default function ProjectCard({
  slug,
  title,
  shortDescription,
  mainImage,
  tags,
  cardTags,
  client,
}) {
  const { lang, localize } = useLang();

  const MAX_TAGS = 4;
  const shown = cardTags ?? tags?.slice(0, MAX_TAGS) ?? [];
  const hidden = (tags?.length ?? 0) - shown.length;

  return (
    <Link to={localize(`/projects/${slug}`)}>
      <div className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition-transform duration-300">
        {client && (
          <span className="absolute top-3 left-3 z-10 bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow">
            {lang === "es" ? "Proyecto para cliente" : "Client project"}
          </span>
        )}
        <img
          src={mainImage}
          alt={title[lang]}
          className="w-full h-48 object-cover"
        />
        <div className="p-4 flex flex-col gap-2">
          <h4 className="text-lg font-semibold">{title[lang]}</h4>
          <p className="text-sm text-gray-600">{shortDescription[lang]}</p>
          <div className="flex flex-wrap gap-2 mt-2">
            {shown.map((tag) => (
              <span
                key={tag}
                className="bg-blue-100 text-blue-600 text-xs font-medium px-2 py-1 rounded-full transition hover:bg-blue-200"
              >
                {tag}
              </span>
            ))}
            {hidden > 0 && (
              <span className="text-gray-500 text-xs font-medium px-2 py-1">+{hidden}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
