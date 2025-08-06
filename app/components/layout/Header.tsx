"use client";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  jokerTheme: boolean;
  onToggleJokerTheme: () => void;
  themeClasses: {
    bg: string;
    text: string;
    border: string;
    hover: string;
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
          <Link href="/" className="text-xl">
            HMZA
          </Link>
        </div>

        <nav className="flex gap-6">
          <Link
            href="/"
            className="text-sm font-medium hover:text-white transition-colors"
          >
            HOME
          </Link>
          {/* <a */}
          {/*   href="/#projects" */}
          {/*   className="text-sm font-medium hover:text-white transition-colors" */}
          {/* > */}
          {/*   PROJECTS */}
          {/* </a> */}
          <Link
            href="/projects"
            className="text-sm font-medium hover:text-white transition-colors"
          >
            PROJECTS
          </Link>
          <Link
            href="/blogs"
            className="text-sm font-medium hover:text-white transition-colors"
          >
            BLOGS
          </Link>
          <Link
            href="mailto:hello@example.com"
            className="text-sm font-medium hover:text-white transition-colors"
          >
            CONTACT
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            <Linkedin className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </a>
        </div>
      </div>
    </header>
  );
}
