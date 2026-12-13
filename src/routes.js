import { index, route } from "@react-router/dev/routes";

export default [
  index("pages/Home.jsx", { id: "home-en" }),
  route("projects", "pages/ProjectsPage.jsx", { id: "projects-en" }),
  route("projects/:slug", "pages/ProjectDetail.jsx", { id: "project-en" }),

  route("es", "pages/Home.jsx", { id: "home-es" }),
  route("es/projects", "pages/ProjectsPage.jsx", { id: "projects-es" }),
  route("es/projects/:slug", "pages/ProjectDetail.jsx", { id: "project-es" }),

  route("*", "pages/NotFound.jsx"),
];