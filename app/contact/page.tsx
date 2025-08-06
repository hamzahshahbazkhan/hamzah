import { Github, Mail, Linkedin, Twitter, Instagram } from "lucide-react";
import Layout from "../components/layout/Layout";

export default function Contact() {
  return (
    <Layout>
      <section className="px-6 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight">CONTACT</h2>
            <div className="h-[2px] w-16 bg-[#575757] mt-4"></div>
          </div>

          <p className="mb-10 text-[#A0A0A0] text-base leading-relaxed">
            Want to connect? Reach out via any of the platforms below. I'm
            always up for a chat — whether it's about code, collabs, or just
            cool stuff.
          </p>

          <div className="grid gap-4">
            <ContactCard
              icon={<Mail className="h-5 w-5 text-white" />}
              label="Email"
              href="mailto:you@example.com"
              handle="khanhamzah142+contact@gmail.com"
            />
            <ContactCard
              icon={<Github className="h-5 w-5 text-white" />}
              label="GitHub"
              href="https://github.com/hamzahshahbazkhan"
              handle="@hamzahshahbazkhan"
            />
            <ContactCard
              icon={<Linkedin className="h-5 w-5 text-white" />}
              label="LinkedIn"
              href="https://linkedin.com/in/hamzahshahbazkhan"
              handle="linkedin.com/in/hamzahshahbazkhan"
            />
            <ContactCard
              icon={<Twitter className="h-5 w-5 text-white" />}
              label="Twitter"
              href="https://x.com/straytjacket"
              handle="@straytjacket"
            />
            <ContactCard
              icon={<Instagram className="h-5 w-5 text-white" />}
              label="Instagram"
              href="https://instagram.com/yourusername"
              handle="@yourusername"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ContactCard({
  icon,
  label,
  href,
  handle,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  handle: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between border border-[#575757] hover:bg-[#232323] transition-colors p-4 rounded-lg group"
    >
      <div className="flex items-center gap-4">
        <div className="p-2 rounded bg-[#2c2c2c] group-hover:bg-[#3a3a3a] transition-colors">
          {icon}
        </div>
        <div className="flex flex-col">
          <span className="text-sm text-[#A0A0A0]">{label}</span>
          <span className="text-white text-base font-medium">{handle}</span>
        </div>
      </div>
      <span className="text-[#A0A0A0] text-sm group-hover:text-white transition-colors">
        ↗
      </span>
    </a>
  );
}
