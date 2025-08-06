"use client";
import { projects } from "../../projects";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import { getThemeClasses } from "../../utils/theme";

export default function ProjectsSection() {
  const { jokerTheme } = useTheme();
  const themeClasses = getThemeClasses(jokerTheme);

  return (
    <section id="projects" className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight">SELECTED WORK</h2>
            <div className="h-[2px] w-16 bg-[#575757] mt-3"></div>
          </div>
          <a
            href="/projects"
            className="inline-block px-3 py-2 text-sm border border-[#575757] hover:bg-[#575757] hover:text-white transition-all duration-300 ease-in-out transform hover:-translate-y-1"
          >
            VIEW ALL
          </a>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="border border-[#575757] p-4 rounded-lg hover:bg-[#232323] transition-colors"
              >
                <div className=" w-full overflow-hidden bg-[#232323] border border-[#575757] transition-transform duration-300 ease-in-out hover:scale-105 shadow-xl shadow-black/50 mb-3">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={320}
                    height={120}
                    className="w-full h-auto object-contain grayscale hover:grayscale-0 transition-all duration-500 drop-shadow-lg"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold">{project.title}</h3>
                  <p className="text-sm text-[#A0A0A0]">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={tech} className="text-xs text-[#A0A0A0]">
                        {tech}
                        {idx < project.technologies.length - 1 && (
                          <span className="mx-1">•</span>
                        )}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 pt-2">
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
        <div className="flex justify-center mt-8">
          <a
            href="/projects"
            className="inline-block px-4 py-2 text-sm border border-[#575757] hover:bg-[#575757] hover:text-white transition-all duration-300 ease-in-out transform hover:-translate-y-1"
          >
            VIEW MORE
          </a>
        </div>
      </div>
    </section>
  );
}
