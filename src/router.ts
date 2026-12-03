import { useEffect, useState } from "react";

export type Route = { parts: string[]; query: URLSearchParams };

const parse = (): Route => {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [path, qs = ""] = raw.split("?");
  return { parts: path.split("/").filter(Boolean), query: new URLSearchParams(qs) };
};

export function useRoute(): Route {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export const href = (path: string) => `#/${path.replace(/^\//, "")}`;
export const go = (path: string) => {
  window.location.hash = href(path);
};
