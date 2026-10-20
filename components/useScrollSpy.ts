"use client";

import { useEffect, useState } from "react";

/** Tracks which section crosses the reading line (just under the header) and mirrors it to the URL hash. */
export function useScrollSpy(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0]);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    let ready = false;
    const readyTimer = window.setTimeout(() => (ready = true), 600);

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!hit) return;
        const id = hit.target.id;
        setActive(id);
        if (ready) {
          const hash = id === ids[0] ? " " : `#${id}`;
          if (window.location.hash !== hash.trim()) history.replaceState(null, "", hash === " " ? window.location.pathname : hash);
        }
      },
      // A thin band ~35% down the viewport decides the active section.
      { rootMargin: "-35% 0px -64% 0px" },
    );
    els.forEach((el) => observer.observe(el));

    // Bottom of page: the last section may be too short to reach the band.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive(ids[ids.length - 1]);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(readyTimer);
    };
  }, [ids]);

  return active;
}
