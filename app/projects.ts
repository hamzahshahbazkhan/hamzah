export type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  codeUrl: string;
  demoUrl: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "STEGAKNOWS",
    description:
      "A brief description of this project, what technologies were used, and what problems it solves. This is where you would explain your role and the impact of the project.",
    technologies: ["REACT", "NODE.JS", "MONGODB"],
    image: "/Stegaknows.png",
    codeUrl: "#",
    demoUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "SPECTOP",
    description:
      "A brief description of this project, what technologies were used, and what problems it solves. This is where you would explain your role and the impact of the project.",
    technologies: ["REACT", "NODE.JS", "MONGODB"],
    image: "/Spectop.png",
    codeUrl: "#",
    demoUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "BIT-CHESS",
    description:
      "A brief description of this project, what technologies were used, and what problems it solves. This is where you would explain your role and the impact of the project.",
    technologies: ["REACT", "NODE.JS", "MONGODB"],
    image: "/BitChess.png",
    codeUrl: "#",
    demoUrl: "#",
    featured: true,
  },
  {
    id: 4,
    title: "PROJECT_4",
    description: "A non-featured project with a different tech stack.",
    technologies: ["NEXT.JS", "POSTGRESQL", "TAILWIND"],
    image: "/placeholder.svg?height=180&width=320&text=Project+4",
    codeUrl: "#",
    demoUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "PROJECT_5",
    description: "Another non-featured project.",
    technologies: ["PYTHON", "AWS"],
    image: "/placeholder.svg?height=180&width=320&text=Project+5",
    codeUrl: "#",
    demoUrl: "#",
    featured: false,
  },
];

