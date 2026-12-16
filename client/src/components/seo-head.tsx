import { useEffect } from "react";

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
}

export function SEOHead({ title, description, path = "/" }: SEOHeadProps) {
  useEffect(() => {
    document.title = `${title} | Home Verse Estates`;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const fullTitle = `${title} | Home Verse Estates`;
    setMeta("description", description);
    setMeta("title", fullTitle);
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:url", `https://homeversestates.com${path}`, true);
    setMeta("twitter:title", fullTitle, true);
    setMeta("twitter:description", description, true);

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (canonical) {
      canonical.href = `https://homeversestates.com${path}`;
    }
  }, [title, description, path]);

  return null;
}
