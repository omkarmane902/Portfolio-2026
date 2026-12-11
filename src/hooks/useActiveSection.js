import { useEffect, useState } from "react";

/** Returns the id of the section currently crossing the middle of the screen. */
export default function useActiveSection(ids) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["home", ...ids].map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []); // eslint-disable-line
  return active;
}
