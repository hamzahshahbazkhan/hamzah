"use client";
import { projects } from "../projects";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import Layout from "../components/layout/Layout";

export default function ProjectsPage() {
  return (
    <Layout>
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight">ALL PROJECTS</h2>
            <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
          </div>
          <div className="grid gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="grid md:grid-cols-5 gap-8 border border-[#575757] p-6 rounded-lg hover:bg-[#232323] transition-colors"
              >
                <div className="flex md:col-span-2 items-center">
                  <div className="w-full bg-[#232323] border border-[#575757] transition-transform duration-300 ease-in-out hover:scale-105 shadow-xl shadow-black/50">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={320}
                      height={180}
                      className="w-full h-auto object-contain grayscale-50 hover:grayscale-0 transition-all duration-500 drop-shadow-lg"
                    />
                  </div>
                </div>
                <div className="flex flex-col md:col-span-3 justify-center">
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
          </div>
        </div>
      </section>
    </Layout>
  );
}

