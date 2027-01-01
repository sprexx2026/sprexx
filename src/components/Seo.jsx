import { useEffect } from "react";

export default function Seo({ title, description, canonical }) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;
    window.scrollTo(0, 0);
    const canonicalUrl = canonical || window.location.origin + window.location.pathname;
    let link = document.querySelector( 'link[rel=''canonical'']');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;
  }, [title, description, canonical]);
  return null;
}
