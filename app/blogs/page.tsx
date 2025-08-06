import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import Layout from "../components/layout/Layout";

export default function BlogsPage() {
  // Read all markdown files from the blogs directory
  const blogsDirectory = path.join(process.cwd(), "app/blogs");

  try {
    const filenames = fs.readdirSync(blogsDirectory);
    console.log("Found files in blogs directory:", filenames);

    const posts = filenames
      .filter((filename) => filename.endsWith(".md"))
      .map((filename) => {
        const filePath = path.join(blogsDirectory, filename);
        const fileContent = fs.readFileSync(filePath, "utf8");
        const { data } = matter(fileContent);

        return {
          slug: filename.replace(".md", ""),
          title: data.title || "Untitled",
          date: data.date || "No date",
          description: data.description || "No description",
        };
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    console.log("Processed posts:", posts);

    return (
      <Layout>
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-2xl font-bold tracking-tight">BLOGS</h2>
              <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
            </div>
            <div className="grid gap-8">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="block border border-[#575757] rounded-lg p-6 hover:bg-[#232323] transition-colors"
                >
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  <p className="text-xs text-[#A0A0A0] mb-2">{post.date}</p>
                  <p className="text-[#A0A0A0]">{post.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    );
  } catch (error) {
    console.error("Error reading blogs directory:", error);
    return (
      <Layout>
        <section className="py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-2xl font-bold tracking-tight">BLOGS</h2>
              <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
            </div>
            <div className="text-center">
              <p className="text-[#A0A0A0]">
                Error loading blogs. Please try again later.
              </p>
            </div>
          </div>
        </section>
      </Layout>
    );
  }
}

