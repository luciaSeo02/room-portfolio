import { index, route } from "@react-router/dev/routes";

export default [
  index("pages/Home.jsx"),
  route("projects/:slug", "pages/ProjectDetail.jsx"),
  route("*", "pages/NotFound.jsx"),
];