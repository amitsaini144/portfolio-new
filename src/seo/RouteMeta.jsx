import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ROUTE_META, canonicalFor } from "./routes";

const setAttr = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

// Keeps title/description/canonical correct during client-side navigation.
function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = ROUTE_META[pathname] ? pathname : "/";
    const { title, description } = ROUTE_META[path];
    const url = canonicalFor(path);

    document.title = title;
    setAttr('meta[name="description"]', "content", description);
    setAttr('link[rel="canonical"]', "href", url);
    setAttr('meta[property="og:url"]', "content", url);
    setAttr('meta[property="og:title"]', "content", title);
    setAttr('meta[property="og:description"]', "content", description);
    setAttr('meta[name="twitter:title"]', "content", title);
    setAttr('meta[name="twitter:description"]', "content", description);
  }, [pathname]);

  return null;
}

export default RouteMeta;
