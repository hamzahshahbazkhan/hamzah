"use client";

import { Github, Linkedin, Mail } from "lucide-react";

interface FooterProps {
  themeClasses: {
    border: string;
  };
}

export default function Footer({ themeClasses }: FooterProps) {
  return (
    <footer className={`border-t ${themeClasses.border} py-6`}>
      <div className="w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-12">
        <p className="text-xs text-[#A0A0A0]">
          © {new Date().getFullYear()} HMZA
        </p>
        <div className="flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#A0A0A0] hover:text-white transition-colors"
          >
            <Github className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#A0A0A0] hover:text-white transition-colors"
          >
            <Linkedin className="h-4 w-4" />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a
            href="mailto:hello@example.com"
            className="text-[#A0A0A0] hover:text-white transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span className="sr-only">Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
