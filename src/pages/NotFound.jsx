import { Link } from "react-router";
import { useLang } from "../context/LangContext";

export function meta() {
  return [{ title: "404 · Lucía Seoane Loureda" }, { name: "robots", content: "noindex" }];
}

export default function NotFound() {
  const { lang, localize } = useLang();

  return (
    <section className="max-w-xl mx-auto px-6 py-24 text-center">
      <h1 className="text-4xl font-bold mb-4">404</h1>
      <p className="mb-8">
        {lang === "es"
          ? "Esta página no existe."
          : "This page doesn't exist."}
      </p>
      <Link to={localize("/")} className="text-blue-500 hover:underline">
        {lang === "es" ? "Volver al inicio" : "Back to home"}
      </Link>
    </section>
  );
}