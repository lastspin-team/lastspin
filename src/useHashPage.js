import { useCallback, useEffect, useState } from "react";
import { PAGES } from "./data";

const fromAddress = () => {
  const page = window.location.hash.replace(/^#\/?/, "");
  return PAGES.includes(page) ? page : "wheel";
};

// Простая маршрутизация по хэшу адреса (#wheel, #history ...).
export function useHashPage() {
  const [page, setPage] = useState(fromAddress);

  useEffect(() => {
    const onChange = () => setPage(fromAddress());
    window.addEventListener("popstate", onChange);
    window.addEventListener("hashchange", onChange);
    return () => {
      window.removeEventListener("popstate", onChange);
      window.removeEventListener("hashchange", onChange);
    };
  }, []);

  const go = useCallback((next) => {
    if (!PAGES.includes(next)) next = "wheel";
    if (window.location.hash !== "#" + next) history.pushState(null, "", "#" + next);
    setPage(next);
  }, []);

  return [page, go];
}
