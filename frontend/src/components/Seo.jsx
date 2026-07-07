import { useEffect } from "react";
import brand from "../config/brand";

/**
 * Drop <Seo title="..." description="..." /> at the top of any page
 * to set the document title, meta description, and Open Graph tags.
 * No dependencies — directly manipulates document.head.
 */
export default function Seo({ title, description, image, type = "website" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${brand.shortName}` : brand.name;
    document.title = fullTitle;

    const desc = description || brand.tagline;
    const ogImage = image || "https://picsum.photos/seed/meridian-hero/1200/630";
    const url = window.location.href;

    setMeta("description", desc);
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:type", type, "property");
    setMeta("og:url", url, "property");
    setMeta("og:image", ogImage, "property");
    setMeta("og:site_name", brand.name, "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", desc);
    setMeta("twitter:image", ogImage);

    setCanonical(url);
  }, [title, description, image, type]);

  return null;
}

function setMeta(name, content, attr = "name") {
  if (!content) return;
  let tag = document.querySelector(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}