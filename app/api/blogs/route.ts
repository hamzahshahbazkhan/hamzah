import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { NextResponse } from "next/server";

export async function GET() {
  const dir = path.join(process.cwd(), "app/blogs");
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".md"));
  const posts = files.map(filename => {
    const filePath = path.join(dir, filename);
    const fileContent = fs.readFileSync(filePath, "utf8");
    const { data } = matter(fileContent);
    return {
      slug: filename.replace(/\.md$/, ""),
      title: data.title || filename,
      date: data.date || null,
      description: data.description || "",
    };
  });
  // Sort by date descending
  posts.sort((a, b) => (a.date < b.date ? 1 : -1));
  return NextResponse.json(posts);
} 