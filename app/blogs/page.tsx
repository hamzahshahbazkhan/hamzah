"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

// Helper to fetch blog metadata from the server
async function fetchBlogs() {
  const res = await fetch("/api/blogs");
  if (!res.ok) return [];
  return res.json();
}

export default function BlogsPage() {
  // Pixelated background state and effect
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

  // Fetch blog posts from API
  const [posts, setPosts] = useState<{
    slug: string;
    title: string;
    date: string;
    description: string;
  }[]>([]);
  useEffect(() => {
    fetchBlogs().then(setPosts);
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
              <a href="/blogs" className="text-sm font-medium hover:text-white transition-colors">
                BLOGS
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-grow animate-fade-in">
          <section className="py-24 px-4">
            <div className="max-w-3xl mx-auto">
              <div className="mb-12">
                <h2 className="text-2xl font-bold tracking-tight">BLOGS</h2>
                <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
              </div>
              <div className="grid gap-8">
                {posts.map((post) => (
                  <Link key={post.slug} href={`/blogs/${post.slug}`} className="block border border-[#575757] rounded-lg p-6 hover:bg-[#232323] transition-colors">
                    <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                    <p className="text-xs text-[#A0A0A0] mb-2">{post.date}</p>
                    <p className="text-[#A0A0A0]">{post.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
} 