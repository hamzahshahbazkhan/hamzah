import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import PixelBackground from "../../components/PixelBackground";

export async function generateStaticParams() {
  const files = await fs.readdir(path.join(process.cwd(), "app/blogs"));
  return files
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => ({
      slug: filename.replace(".md", ""),
    }));
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const filePath = path.join(process.cwd(), "app/blogs", `${slug}.md`);
  let fileContent = "";

  try {
    fileContent = await fs.readFile(filePath, "utf8");
  } catch (e) {
    notFound();
    console.log(e);
  }

  const { data, content } = matter(fileContent);

  return (
    <div className="min-h-screen flex flex-col bg-[#181818] text-[#D4D4D4] font-mono">
      <PixelBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="w-full border-b border-[#575757]">
          <div className="mx-auto flex h-16 items-center justify-between px-12">
            <div className="font-bold tracking-wider">
              <span className="text-xl">HMZA</span>
            </div>
            <nav className="flex gap-6">
              <a
                href="/"
                className="text-sm font-medium hover:text-white transition-colors"
              >
                HOME
              </a>
              <a
                href="/projects"
                className="text-sm font-medium hover:text-white transition-colors"
              >
                ALL PROJECTS
              </a>
              <a
                href="/blogs"
                className="text-sm font-medium hover:text-white transition-colors"
              >
                BLOGS
              </a>
            </nav>
          </div>
        </header>
        <main className="flex-grow animate-fade-in">
          <section className="py-24 px-4">
            <div className="max-w-3xl mx-auto">
              <div className="mb-12">
                <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
                <p className="text-xs text-[#A0A0A0] mb-4">{data.date}</p>
                <div className="h-[2px] w-16 bg-[#575757] mb-8"></div>
                <div className="max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ children }) => (
                        <h1 className="text-3xl font-bold mt-8 mb-4 text-text">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-2xl font-bold mt-6 mb-3 text-white">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-xl font-bold mt-4 mb-2 text-white">
                          {children}
                        </h3>
                      ),
                      h4: ({ children }) => (
                        <h4 className="text-lg font-bold mt-4 mb-2 text-white">
                          {children}
                        </h4>
                      ),
                      h5: ({ children }) => (
                        <h5 className="text-base font-bold mt-3 mb-2 text-white">
                          {children}
                        </h5>
                      ),
                      h6: ({ children }) => (
                        <h6 className="text-sm font-bold mt-3 mb-2 text-white">
                          {children}
                        </h6>
                      ),
                      p: ({ children }) => (
                        <p className="mb-4 leading-7 text-[#D4D4D4]">
                          {children}
                        </p>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside mb-4 space-y-2 text-[#D4D4D4]">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside mb-4 space-y-2 text-[#D4D4D4]">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="text-[#D4D4D4] mb-1">{children}</li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-[#575757] pl-4 my-6 text-[#A0A0A0] italic bg-[#2A2A2A] py-2 rounded-r">
                          {children}
                        </blockquote>
                      ),
                      code: ({
                        node,
                        inline,
                        className,
                        children,
                        ...props
                      }) => {
                        if (inline) {
                          return (
                            <code
                              className="bg-[#2D2D2D] text-[#569CD6] px-2 py-1 rounded text-sm font-mono"
                              {...props}
                            >
                              {children}
                            </code>
                          );
                        }
                        return (
                          <pre className="bg-[#2D2D2D] border border-[#575757] rounded p-4 overflow-x-auto my-4">
                            <code
                              className="text-[#D4D4D4] text-sm font-mono"
                              {...props}
                            >
                              {children}
                            </code>
                          </pre>
                        );
                      },
                      strong: ({ children }) => (
                        <strong className="font-bold text-white">
                          {children}
                        </strong>
                      ),
                      em: ({ children }) => (
                        <em className="italic text-[#D4D4D4]">{children}</em>
                      ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          className="text-[#c27c4d] hover:text-white underline transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {children}
                        </a>
                      ),
                      hr: () => (
                        <hr className="border-t border-[#575757] my-8" />
                      ),
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-4">
                          <table className="min-w-full border border-[#575757]">
                            {children}
                          </table>
                        </div>
                      ),
                      thead: ({ children }) => (
                        <thead className="bg-[#2D2D2D]">{children}</thead>
                      ),
                      tbody: ({ children }) => <tbody>{children}</tbody>,
                      tr: ({ children }) => (
                        <tr className="border-b border-[#575757]">
                          {children}
                        </tr>
                      ),
                      th: ({ children }) => (
                        <th className="px-4 py-2 text-left text-white font-bold">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="px-4 py-2 text-[#D4D4D4]">{children}</td>
                      ),
                    }}
                  >
                    {content}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
