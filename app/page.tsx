// "use client";
//
// import { Github, Mail, Linkedin, ExternalLink } from "lucide-react";
// import { useEffect, useRef, useState, useCallback } from "react";
// import Image from "next/image";
// import { projects } from "./projects";
//
// export default function Portfolio() {
//   const scrollTextRef = useRef<HTMLDivElement>(null);
//   const [showEasterEgg, setShowEasterEgg] = useState(false);
//   const [card, setCard] = useState<{rank: string, suit: string, color: string} | null>(null);
//   const [retroMode, setRetroMode] = useState(false);
//   const [pixelRain, setPixelRain] = useState(false);
//   const [jokerTheme, setJokerTheme] = useState(false);
//
//   // State for pixel grid
//   const [pixels, setPixels] = useState(() =>
//     Array.from({ length: 1600 }).map(() => ({
//       opacity: Math.random() > 0.5 ? 0.5 : 0.2,
//       backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
//     }))
//   );
//
//   const suits = [
//     { symbol: '♥', color: '#ff4d4f', name: 'hearts' },
//     { symbol: '♦', color: '#ff4d4f', name: 'diamonds' },
//     { symbol: '♣', color: '#A0A0A0', name: 'clubs' },
//     { symbol: '♠', color: '#A0A0A0', name: 'spades' },
//   ];
//   const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
//
//   function getRandomCard() {
//     const suit = suits[Math.floor(Math.random() * suits.length)];
//     const rank = ranks[Math.floor(Math.random() * ranks.length)];
//     return { rank, suit: suit.symbol, color: suit.color };
//   }
//
//   // Randomize pixel grid every 0.5s
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPixels(
//         Array.from({ length: 1600 }).map(() => ({
//           opacity: Math.random() > 0.5 ? 0.5 : 0.2,
//           backgroundColor: Math.random() > 0.7 ? "#575757" : "transparent",
//         }))
//       );
//     }, 500);
//     return () => clearInterval(interval);
//   }, []);
//
//   useEffect(() => {
//     const scrollText = scrollTextRef.current;
//     if (scrollText) {
//       const textWidth = scrollText.scrollWidth;
//       const animation = scrollText.animate(
//         [
//           { transform: "translateX(0)" },
//           { transform: `translateX(-${textWidth / 2}px)` },
//         ],
//         {
//           duration: 20000,
//           iterations: Number.POSITIVE_INFINITY,
//         },
//       );
//       return () => animation.cancel();
//     }
//   }, []);
//
//   // Aaronson stack (corrected)
//   const aaronsonStack = [
//     { rank: 'JS', suit: '♠' }, // 1
//     { rank: 'KC', suit: '♣' }, // 2
//     { rank: '5C', suit: '♣' }, // 3
//     { rank: '2H', suit: '♥' }, // 4
//     { rank: '9S', suit: '♠' }, // 5
//     { rank: 'AS', suit: '♠' }, // 6
//     { rank: '3H', suit: '♥' }, // 7
//     { rank: '6C', suit: '♣' }, // 8
//     { rank: '8D', suit: '♦' }, // 9
//     { rank: 'AC', suit: '♣' }, // 10
//     { rank: '10S', suit: '♠' }, // 11
//     { rank: '5H', suit: '♥' }, // 12
//     { rank: '2D', suit: '♦' }, // 13
//     { rank: 'KD', suit: '♦' }, // 14
//     { rank: '7D', suit: '♦' }, // 15
//     { rank: '8C', suit: '♣' }, // 16
//     { rank: '3S', suit: '♠' }, // 17
//     { rank: 'AD', suit: '♦' }, // 18
//     { rank: '7S', suit: '♠' }, // 19
//     { rank: '5S', suit: '♠' }, // 20
//     { rank: 'QD', suit: '♦' }, // 21
//     { rank: 'AH', suit: '♥' }, // 22
//     { rank: '8S', suit: '♠' }, // 23
//     { rank: '3D', suit: '♦' }, // 24
//     { rank: '7H', suit: '♥' }, // 25
//     { rank: 'QH', suit: '♥' }, // 26
//     { rank: '5D', suit: '♦' }, // 27
//     { rank: '7C', suit: '♣' }, // 28
//     { rank: '4H', suit: '♥' }, // 29
//     { rank: 'KH', suit: '♥' }, // 30
//     { rank: '4D', suit: '♦' }, // 31
//     { rank: '10D', suit: '♦' }, // 32
//     { rank: 'JC', suit: '♣' }, // 33
//     { rank: 'JH', suit: '♥' }, // 34
//     { rank: '10C', suit: '♣' }, // 35
//     { rank: 'JD', suit: '♦' }, // 36
//     { rank: '4S', suit: '♠' }, // 37
//     { rank: '10H', suit: '♥' }, // 38
//     { rank: '6H', suit: '♥' }, // 39
//     { rank: '3C', suit: '♣' }, // 40
//     { rank: '2S', suit: '♠' }, // 41
//     { rank: '9H', suit: '♥' }, // 42
//     { rank: 'KS', suit: '♠' }, // 43
//     { rank: '6S', suit: '♠' }, // 44
//     { rank: '4C', suit: '♣' }, // 45
//     { rank: '8H', suit: '♥' }, // 46
//     { rank: '9C', suit: '♣' }, // 47
//     { rank: 'QS', suit: '♠' }, // 48
//     { rank: '6D', suit: '♦' }, // 49
//     { rank: 'QC', suit: '♣' }, // 50
//     { rank: '2C', suit: '♣' }, // 51
//     { rank: '9D', suit: '♦' }, // 52
//   ];
//   const [aaronsonIndex, setAaronsonIndex] = useState(0);
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setAaronsonIndex(i => (i + 1) % aaronsonStack.length);
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);
//
//   useEffect(() => {
//     if (retroMode) {
//       document.body.classList.add('retro-mode');
//     } else {
//       document.body.classList.remove('retro-mode');
//     }
//   }, [retroMode]);
//
//   useEffect(() => {
//     if (jokerTheme) {
//       document.body.classList.add('joker-theme');
//     } else {
//       document.body.classList.remove('joker-theme');
//     }
//   }, [jokerTheme]);
//
//   const getThemeClasses = () => {
//     if (jokerTheme) {
//       return {
//         bg: 'bg-[#10030f]',
//         cardBg: 'bg-[#1d0a16]',
//         accent: '#8a0c18',
//         border: 'border-[#4b1852]',
//         text: 'text-[#5aaf3d]',
//         textSecondary: 'text-[#c9c5d2]',
//         textMuted: 'text-[#6f6076]',
//         hoverBg: 'hover:bg-[#361238]',
//         link: 'text-[#5aaf3d] hover:text-[#8a0c18]',
//         button: 'bg-[#361238] text-[#5aaf3d] border-[#4b1852] hover:bg-[#5aaf3d] hover:text-[#10030f] hover:border-[#8a0c18]',
//         gradient: 'bg-gradient-to-r from-[#10030f] via-[#361238] to-[#5aaf3d]'
//       };
//     }
//     return {
//       bg: 'bg-[#181818]',
//       text: 'text-[#D4D4D4]',
//       textSecondary: 'text-[#A0A0A0]',
//       textMuted: 'text-[#A0A0A0]',
//       border: 'border-[#575757]',
//       hoverBg: 'hover:bg-[#575757]',
//       cardBg: 'bg-[#232323]',
//       accent: '#575757',
//       gradient: '',
//       link: 'text-[#c27c4d] hover:text-white',
//       button: 'bg-[#575757] text-white border-[#575757] hover:bg-[#c27c4d] hover:text-white hover:border-[#c27c4d]'
//     };
//   };
//
//   return (
//     <div className={`min-h-screen flex flex-col ${getThemeClasses().bg} ${getThemeClasses().text} font-mono`}>
//       {/* Pixelated backdrop */}
//       <div className="fixed inset-0 z-0 opacity-5">
//         <div className="grid grid-cols-[repeat(40,1fr)] grid-rows-[repeat(40,1fr)] h-full w-full">
//           {pixels.map((pixel, i) => (
//             <div
//               key={i}
//               className={`border-[0.5px] ${getThemeClasses().border}`}
//               style={{
//                 opacity: pixel.opacity,
//                 backgroundColor: pixel.backgroundColor,
//               }}
//             />
//           ))}
//         </div>
//       </div>
//
//       {/* Main content */}
//       <div className="relative z-10 flex flex-col min-h-screen">
//         {/* Aaronson Stack Easter Egg */}
//         <div className="absolute right-8 top-20">
//           <div className={`bg-transparent ${getThemeClasses().textMuted} p-2 rounded-lg shadow min-w-[80px] flex justify-center`}>
//             <p className="font-mono font-semibold text-lg flex items-center gap-2 tracking-widest">
//               <span>{aaronsonStack[aaronsonIndex].rank}</span>
//               <span>{aaronsonStack[aaronsonIndex].suit}</span>
//             </p>
//           </div>
//         </div>
//         {/* Header */}
//         <header className={`w-full border-b ${getThemeClasses().border}`}>
//           <div className="mx-auto flex h-16 items-center justify-between px-12">
//             <div className="font-bold tracking-wider">
//               <span className="text-xl cursor-pointer" onDoubleClick={() => setJokerTheme(j => !j)}>
//                 HMZA
//               </span>
//             </div>
//             <nav className="flex gap-6">
//               <a href="#projects" className={`text-sm font-medium transition-colors ${jokerTheme ? getThemeClasses().link : 'hover:text-white'}`}>
//                 PROJECTS
//               </a>
//               <a href="/projects" className={`text-sm font-medium transition-colors ${jokerTheme ? getThemeClasses().link : 'hover:text-white'}`}>
//                 ALL PROJECTS
//               </a>
//               <a href="mailto:hello@example.com" className={`text-sm font-medium transition-colors ${jokerTheme ? getThemeClasses().link : 'hover:text-white'}`}>
//                 CONTACT
//               </a>
//             </nav>
//             <div className="flex items-center gap-4">
//               <a href="https://github.com" target="_blank" rel="noreferrer" className={`transition-colors ${jokerTheme ? getThemeClasses().link : 'hover:text-white'}`}>
//                 <Github className="h-5 w-5" />
//                 <span className="sr-only">GitHub</span>
//               </a>
//               <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={`transition-colors ${jokerTheme ? getThemeClasses().link : 'hover:text-white'}`}>
//                 <Linkedin className="h-5 w-5" />
//                 <span className="sr-only">LinkedIn</span>
//               </a>
//             </div>
//           </div>
//         </header>
//
//         <main className="flex-grow animate-fade-in">
//           {/* Hero Section */}
//           <section className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
//             <div className="max-w-6xl w-full">
//               <div className="flex flex-col md:flex-row gap-8 items-center">
//                 <div className="md:w-1/3 flex justify-center relative">
//                   <div
//                     className="relative h-48 w-48 overflow-hidden rounded-md border-2 border-[#575757] bg-[#232323] transition-transform duration-300 ease-in-out hover:scale-105 shadow-2xl shadow-black/60"
//                     onMouseEnter={() => {
//                       setShowEasterEgg(true);
//                       setCard(getRandomCard());
//                     }}
//                     onMouseLeave={() => setShowEasterEgg(false)}
//                   >
//                     <Image
//                       src={jokerTheme ? "/joker-profile.jpg" : "https://pics.craiyon.com/2023-10-14/34475270768a40c59fe833f76da9518a.webp"}
//                       alt="Profile"
//                       width={192}
//                       height={192}
//                       priority
//                       className={`object-cover drop-shadow-xl transition-all duration-500 ${jokerTheme ? '' : 'grayscale'}`}
//                     />
//                     <div className="absolute inset-0 bg-[#181818] opacity-20 mix-blend-multiply"></div>
//                   </div>
//                   {showEasterEgg && card && (
//                     <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-[#D4D4D4] text-black p-2 rounded-lg shadow-lg min-w-[80px] flex justify-center">
//                       <p className="font-bold text-lg flex items-center gap-2">
//                         <span>{card.rank}</span>
//                         <span style={{ color: card.color }}>{card.suit}</span>
//                       </p>
//                     </div>
//                   )}
//                 </div>
//                 <div className="md:w-2/3 space-y-6">
//                   <div className="space-y-2">
//                     <div className="inline-block px-2 py-1 text-xs border border-[#575757] mb-2">
//                       SOFTWARE ENGINEER
//                     </div>
//                     <h1 className="text-4xl font-bold tracking-tighter md:text-5xl animate-fade-in-down">
//                       <span className="block">HAMZAH KHAN</span>
//                     </h1>
//                     <div className="h-[2px] w-32 bg-[#575757] my-4"></div>
//                   </div>
//                   <p className="text-lg leading-relaxed">
//                     I build exceptional and accessible digital experiences for
//                     the web. With a focus on clean code and intuitive
//                     interfaces, I create applications that solve real problems.
//                   </p>
//                   <p className="leading-relaxed">
//                     Currently working on innovative solutions that push the
//                     boundaries of whats possible in web development. Always
//                     learning, always building.
//                   </p>
//                   <div className="pt-4">
//                     <a
//                       href="/resume.pdf"
//                       className={`inline-block px-4 py-2 border ${jokerTheme ? getThemeClasses().button : getThemeClasses().border + ' hover:bg-[#575757] hover:text-white'} transition-all duration-300 ease-in-out transform hover:-translate-y-1`}
//                     >
//                       RESUME.PDF
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>
//
//           {/* Skills Section */}
//           <section className="w-full py-2 overflow-hidden border-y border-[#575757]">
//             <div
//               ref={scrollTextRef}
//               className="whitespace-nowrap py-4 text-xl font-bold tracking-wider"
//             >
//               {Array(2)
//                 .fill(
//                   "TYPESCRIPT • REACT • NEXT.JS • NODE.JS • PYTHON • GRAPHQL • MONGODB • POSTGRESQL • AWS • DOCKER • TAILWIND • ",
//                 )
//                 .join("")}
//             </div>
//           </section>
//
//           {/* Projects Section */}
//           <section id="projects" className="py-48 px-4">
//             <div className="max-w-3xl mx-auto">
//               <div className="mb-12">
//                 <h2 className="text-2xl font-bold tracking-tight">
//                   SELECTED WORK
//                 </h2>
//                 <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
//                 <div className="mt-4">
//                   <a
//                     href="/projects"
//                     className={`inline-block px-4 py-2 border ${jokerTheme ? getThemeClasses().button : getThemeClasses().border + ' hover:bg-[#575757] hover:text-white'} transition-all duration-300 ease-in-out transform hover:-translate-y-1`}
//                   >
//                     VIEW ALL
//                   </a>
//                 </div>
//               </div>
//               <div className="grid gap-16">
//                 {projects.filter(p => p.featured).map((project) => (
//                   <div
//                     key={project.id}
//                     className="grid md:grid-cols-2 gap-8 border-b border-[#575757] pb-16"
//                   >
//                     <div className="aspect-video w-full overflow-hidden bg-[#232323] border border-[#575757] transition-transform duration-300 ease-in-out hover:scale-105 shadow-xl shadow-black/50">
//                       <Image
//                         src={project.image}
//                         alt={project.title}
//                         width={320}
//                         height={180}
//                         className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500 drop-shadow-lg"
//                       />
//                     </div>
//                     <div className="flex flex-col justify-center">
//                       <div className="inline-block px-2 py-1 text-xs border border-[#575757] mb-2">
//                         FEATURED PROJECT
//                       </div>
//                       <h3 className="text-xl font-bold mb-4">
//                         {project.title}
//                       </h3>
//                       <p className="mb-6 text-[#A0A0A0]">
//                         {project.description}
//                       </p>
//                       <div className="mb-6 flex flex-wrap gap-2">
//                         {project.technologies.map((tech, idx) => (
//                           <span key={tech} className="text-xs text-[#A0A0A0]">
//                             {tech}
//                             {idx < project.technologies.length - 1 && <span className="mx-1">•</span>}
//                           </span>
//                         ))}
//                       </div>
//                       <div className="flex gap-4">
//                         <a
//                           href={project.codeUrl}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="flex items-center gap-1 text-sm hover:text-white transition-colors"
//                         >
//                           <Github className="h-4 w-4" />
//                           CODE
//                         </a>
//                         <a
//                           href={project.demoUrl}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="flex items-center gap-1 text-sm hover:text-white transition-colors"
//                         >
//                           <ExternalLink className="h-4 w-4" />
//                           DEMO
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </section>
//         </main>
//
//         {/* Footer */}
//         <footer className="border-t border-[#575757] py-6">
//           <div className="w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-12">
//             <p className="text-xs text-[#A0A0A0]">
//               © {new Date().getFullYear()} HMZA
//             </p>
//             <div className="flex gap-4">
//               <a
//                 href="https://github.com"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-[#A0A0A0] hover:text-white transition-colors"
//               >
//                 <Github className="h-4 w-4" />
//                 <span className="sr-only">GitHub</span>
//               </a>
//               <a
//                 href="https://linkedin.com"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="text-[#A0A0A0] hover:text-white transition-colors"
//               >
//                 <Linkedin className="h-4 w-4" />
//                 <span className="sr-only">LinkedIn</span>
//               </a>
//               <a
//                 href="mailto:hello@example.com"
//                 className="text-[#A0A0A0] hover:text-white transition-colors"
//               >
//                 <Mail className="h-4 w-4" />
//                 <span className="sr-only">Email</span>
//               </a>
//             </div>
//           </div>
//         </footer>
//       </div>
//     </div>
//   );
// }
"use client";

import PixelGrid from "./components/ui/PixelGrid";
import AaronsonStack from "./components/ui/AaronsonStack";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import SkillsScroll from "./components/sections/SkillsScroll";
import ProjectsSection from "./components/sections/ProjectsSection";
import { useTheme } from "./hooks/useTheme";
import { getThemeClasses } from "./utils/theme";
import DiceRoller from "./components/ui/Dice";

export default function Portfolio() {
  const { jokerTheme, toggleJokerTheme } = useTheme();
  const themeClasses = getThemeClasses(jokerTheme);

  return (
    <div
      className={`min-h-screen flex flex-col ${themeClasses.bg} ${themeClasses.text} font-mono`}
    >
      {/* Pixelated backdrop */}
      <PixelGrid themeClasses={themeClasses} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Aaronson Stack Easter Egg */}
        <AaronsonStack themeClasses={themeClasses} />
        {/* <DiceRoller themeClasses={themeClasses} /> */}

        {/* Header */}
        <Header
          jokerTheme={jokerTheme}
          onToggleJokerTheme={toggleJokerTheme}
          themeClasses={themeClasses}
        />

        <main className="flex-grow animate-fade-in">
          {/* Hero Section */}
          <HeroSection
            jokerTheme={jokerTheme}
            themeClasses={themeClasses}
            onToggleJokerTheme={toggleJokerTheme}
          />
          {/* Skills Section */}
          <SkillsScroll />
          {/* Projects Section */}
          <ProjectsSection
            jokerTheme={jokerTheme}
            themeClasses={themeClasses}
          />
        </main>

        {/* Footer */}
        <Footer themeClasses={themeClasses} />
      </div>
    </div>
  );
}
