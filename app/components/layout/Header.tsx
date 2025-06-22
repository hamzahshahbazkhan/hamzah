"use client";

import { Github, Linkedin } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  jokerTheme: boolean;
  onToggleJokerTheme: () => void;
  themeClasses: {
    border: string;
    link: string;
  };
}

export default function Header({
  jokerTheme,
  onToggleJokerTheme,
  themeClasses,
}: HeaderProps) {
  return (
    <header className={`w-full border-b ${themeClasses.border}`}>
      <div className="mx-auto flex h-16 items-center justify-between px-12">
        <div className="font-bold tracking-wider">
          <span
            className="text-xl cursor-pointer"
            onDoubleClick={onToggleJokerTheme}
          >
            HMZA
          </span>
        </div>
        <nav className="flex gap-6">
          <a
            href="/projects"
            className={`text-sm font-medium transition-colors ${jokerTheme ? themeClasses.link : "hover:text-white"}`}
          >
            PROJECTS
          </a>
          <Link
            href="/blogs"
            className={`text-sm font-medium transition-colors ${jokerTheme ? themeClasses.link : "hover:text-white"}`}
          >
            BLOGS
          </Link>
          <a
            href="mailto:hello@example.com"
            className={`text-sm font-medium transition-colors ${jokerTheme ? themeClasses.link : "hover:text-white"}`}
          >
            CONTACT
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className={`transition-colors ${jokerTheme ? themeClasses.link : "hover:text-white"}`}
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className={`transition-colors ${jokerTheme ? themeClasses.link : "hover:text-white"}`}
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
        </div>
      </div>
    </header>
  );
}
