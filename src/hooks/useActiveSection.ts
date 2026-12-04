import { useEffect, useState } from "react";
import { SECTIONS, type SectionId } from "@/content/portfolio";

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = SECTIONS.find((section) => section === entry.target.id);
          if (id) setActive(id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of SECTIONS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}
