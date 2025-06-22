"use client";

import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";
import { projects } from "../../projects";

interface ProjectsSectionProps {
  jokerTheme: boolean;
  themeClasses: {
    button: string;
    border: string;
  };
}

export default function ProjectsSection({
  jokerTheme,
  themeClasses,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-48 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight">FEATURED WORK</h2>
          <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
        </div>
        <div className="grid gap-16">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="grid md:grid-cols-2 gap-8 border-b border-[#575757] pb-16"
              >
                <div className="aspect-video w-full overflow-hidden bg-[#232323] border border-[#575757] transition-transform duration-300 ease-in-out hover:scale-110 shadow-xl shadow-black/50">
                  <Image
                    src={project.image}
                    // src="/Stegaknows.png"
                    alt={project.title}
                    width={380}
                    height={180}
                    className="h-full w-full object-fill grayscale-25 hover:grayscale-0 transition-all duration-500 drop-shadow-lg"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="inline-block px-2 py-1 text-xs border border-[#575757] mb-2">
                    FEATURED PROJECT
                  </div>
                  <h3 className="text-xl font-bold mb-4">{project.title}</h3>
                  <p className="mb-6 text-[#A0A0A0]">{project.description}</p>
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={tech} className="text-xs text-[#A0A0A0]">
                        {tech}
                        {idx < project.technologies.length - 1 && (
                          <span className="mx-1">•</span>
                        )}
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

          <div className=" flex  w-full">
            <a
              href="/projects"
              className={`inline-block px-4 py-2 border ${jokerTheme ? themeClasses.button : themeClasses.border + " hover:bg-[#575757] hover:text-white"} transition-all duration-300 ease-in-out transform hover:-translate-y-1`}
            >
              VIEW MORE
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
