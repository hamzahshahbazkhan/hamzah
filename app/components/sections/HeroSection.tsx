"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="flex items-center justify-center min-h-[40vh] px-4 py-8">
      <div className="max-w-4xl w-full">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 flex justify-center relative">
            <div className="relative h-35 w-35 overflow-hidden rounded-md border-2 border-[#575757] bg-[#232323] transition-transform duration-300 ease-in-out hover:scale-105 shadow-2xl shadow-black/60">
              <Image
                // src="https://pics.craiyon.com/2023-10-14/34475270768a40c59fe833f76da9518a.webp"
                src="/profile.jpg"
                alt="Profile"
                width={160}
                height={160}
                priority
                className="object-cover grayscale-40 drop-shadow-xl"
              />
              <div className="absolute inset-0 bg-[#181818] opacity-20 mix-blend-multiply"></div>
            </div>
          </div>
          <div className="md:w-2/3 space-y-4 text-center md:text-left">
            <div className="space-y-2">
              <div className="inline-block px-2 py-1 text-xs border border-[#575757] mb-2">
                SOFTWARE ENGINEER
              </div>
              <h1 className="text-3xl font-bold tracking-tighter md:text-4xl animate-fade-in-down">
                <span className="block">HAMZAH KHAN</span>
              </h1>
              <div className="h-[2px] w-24 bg-[#c27c4d] grayscale-50 my-3 mx-auto md:mx-0"></div>
            </div>
            <p className="text-base leading-relaxed">
              Hey, I’m Hamzah. I build things I actually want to use.
              <br />I live in TypeScript and Neovim (btw). Figuring things out
              diving head first (sometimes face first).
            </p>

            <p className="text-base leading-relaxed text-[#A0A0A0]">
              Lately learning Rust and exploring web3.
            </p>
            <div className="pt-2">
              <a
                href="/resume.pdf"
                className="inline-block px-3 py-2 text-sm border border-[#575757] hover:bg-[#575757] hover:text-white transition-all duration-300 ease-in-out transform hover:-translate-y-1"
              >
                RESUME.PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
