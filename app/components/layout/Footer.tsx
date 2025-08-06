"use client";

import { useEffect, useState } from "react";

interface FooterProps {
  themeClasses: {
    border: string;
  };
}

export default function Footer({ themeClasses }: FooterProps) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={`border-t ${themeClasses.border} py-4`}>
      <div className="w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-12">
        <p className="text-xs text-[#A0A0A0]">© {year ? year : ""} HMZA</p>
        <div className="flex gap-4">
          <a
            href="/contact"
            className="text-xs text-[#A0A0A0] hover:text-white transition-colors"
          >
            CONTACT
          </a>
        </div>
      </div>
    </footer>
  );
}
