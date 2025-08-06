import fs from "fs";
import path from "path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import Layout from "@/app/components/layout/Layout";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), "app/blogs", `${slug}.md`);

  let fileContent = "";
  try {
    // Check if file exists first
    if (!fs.existsSync(filePath)) {
      console.log(`File not found: ${filePath}`);
      notFound();
    }

    fileContent = fs.readFileSync(filePath, "utf8");
    console.log(`Successfully read file: ${filePath}`);
  } catch (e) {
    console.error(`Error reading file ${filePath}:`, e);
    notFound();
  }

  const { data, content } = matter(fileContent);

  return (
    <Layout>
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
            <p className="text-xs text-[#A0A0A0] mb-4">{data.date}</p>
            <div className="h-[2px] w-16 bg-[#575757] mb-8"></div>
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
