import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { getLangFromPath } from "./context/LangContext";
import { SITE_URL } from "./config/site.js";
import "./style.css";

const TITLE = "Lucía Seoane Loureda · Fullstack Developer & 3D Artist";
const DESCRIPTION =
  "Portfolio of Lucía Seoane Loureda, fullstack web developer and 3D artist from A Coruña. Web projects, client work and interactive 3D.";

export function meta() {
  return [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { tagName: "link", rel: "canonical", href: `${SITE_URL}/` },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Lucía Seoane Loureda" },
    { property: "og:title", content: TITLE },
    {
      property: "og:description",
      content: "Web projects, client work and interactive 3D by Lucía Seoane Loureda.",
    },
    { property: "og:url", content: `${SITE_URL}/` },
    { property: "og:image", content: `${SITE_URL}/og-image.png` },
    { property: "og:image:width", content: "1471" },
    { property: "og:image:height", content: "850" },
    { property: "og:image:alt", content: "Lucía Seoane Loureda's 3D room portfolio" },
    { property: "og:locale", content: "en_US" },
    { property: "og:locale:alternate", content: "es_ES" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function links() {
  return [
    { rel: "icon", type: "image/png", href: "/favicon-96x96.png", sizes: "96x96" },
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    { rel: "shortcut icon", href: "/favicon.ico" },
    { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
    { rel: "manifest", href: "/site.webmanifest" },
  ];
}

export function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <html lang={getLangFromPath(pathname)}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#ffffff" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}