"use client";

import { useEffect, useRef } from "react";

export default function SkillsScroll() {
  const scrollTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollText = scrollTextRef.current;
    if (scrollText) {
      const textWidth = scrollText.scrollWidth;
      const animation = scrollText.animate(
        [
          { transform: "translateX(0)" },
          { transform: `translateX(-${textWidth / 2}px)` },
        ],
        {
          duration: 20000,
          iterations: Number.POSITIVE_INFINITY,
        },
      );
      return () => animation.cancel();
    }
  }, []);

  const skills =
    "TYPESCRIPT • REACT • NEXT.JS • NODE.JS • PYTHON • GRAPHQL • MONGODB • POSTGRESQL • AWS • DOCKER • TAILWIND • ";

  return (
    <section className="w-full py-2 overflow-hidden border-y border-[#575757]">
      <div
        ref={scrollTextRef}
        className="whitespace-nowrap py-4 text-xl font-bold tracking-wider"
      >
        {Array(2).fill(skills).join("")}
      </div>
    </section>
  );
}
