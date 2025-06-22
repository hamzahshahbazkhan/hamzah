'use client'
import { projects } from "../projects";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProjectsPage() {
  // Pixelated background state and effect (copied from main page)
  const [pixels, setPixels] = useState(() =>
    Array.from({ length: 1600 }).map(() => ({
      opacity: Math.random() > 0.5 ? 0.5 : 0.2,
      backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
    }))
  );
  useEffect(() => {
    const interval = setInterval(() => {
      setPixels(
        Array.from({ length: 1600 }).map(() => ({
          opacity: Math.random() > 0.5 ? 0.5 : 0.2,
          backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
        }))
      );
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#181818] text-[#D4D4D4] font-mono">
      {/* Pixelated backdrop */}
      <div className="fixed inset-0 z-0 opacity-5">
        <div className="grid grid-cols-[repeat(40,1fr)] grid-rows-[repeat(40,1fr)] h-full w-full">
          {pixels.map((pixel, i) => (
            <div
              key={i}
              className="border-[0.5px] border-[#575757]"
              style={{
                opacity: pixel.opacity,
                backgroundColor: pixel.backgroundColor,
              }}
            />
          ))}
        </div>
      </div>
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="w-full border-b border-[#575757]">
          <div className="mx-auto flex h-16 items-center justify-between px-12">
            <div className="font-bold tracking-wider">
              <span className="text-xl">HMZA</span>
            </div>
            <nav className="flex gap-6">
              <a href="/" className="text-sm font-medium hover:text-white transition-colors">
                HOME
              </a>
              <a href="/projects" className="text-sm font-medium hover:text-white transition-colors">
                ALL PROJECTS
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-grow animate-fade-in">
          <section className="py-24 px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <h2 className="text-2xl font-bold tracking-tight">ALL PROJECTS</h2>
                <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
              </div>
              <div className="grid gap-16">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="grid md:grid-cols-2 gap-8 border-b border-[#575757] pb-16"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#232323] border border-[#575757] transition-transform duration-300 ease-in-out hover:scale-105 shadow-xl shadow-black/50">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={320}
                        height={180}
                        className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500 drop-shadow-lg"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      {project.featured && (
                        <div className="inline-block px-2 py-1 text-xs border border-[#575757] mb-2">
                          FEATURED PROJECT
                        </div>
                      )}
                      <h3 className="text-xl font-bold mb-4">{project.title}</h3>
                      <p className="mb-6 text-[#A0A0A0]">{project.description}</p>
                      <div className="mb-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={tech} className="text-xs text-[#A0A0A0]">
                            {tech}
                            {idx < project.technologies.length - 1 && <span className="mx-1">•</span>}
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-4">
                        <a
                          href={project.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-sm hover:text-white transition-colors"
                        >
                          <Github className="h-4 w-4" />
                          CODE
                        </a>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-sm hover:text-white transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                          DEMO
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
} 