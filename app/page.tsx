import Clock from "./clock";
import { data } from "./data";
import ProjectCard from "./project-card";

const sections = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
];

const paragraphs = data.about.flatMap((text) => text.split(/\n\s*\n/));

export default function Home() {
  return (
    <main className="mx-auto max-w-[720px]">
      <nav className="mb-18 flex gap-8 font-medium">
        {sections.map(({ label, href }) => (
          <a key={href} href={href} className="hover:text-accent">{label}</a>
        ))}
      </nav>

      <section id="about">
        <h1 className="mb-6 text-[clamp(44px,10vw,72px)] leading-[1.1] font-bold tracking-[-0.045em] text-white text-shadow-glow-strong">
          {data.name}
        </h1>
        <div className="space-y-[18px]">
          {paragraphs.map((text) => <p key={text}>{text}</p>)}
        </div>
        <div className="my-7 flex flex-wrap gap-x-7 gap-y-2 font-medium">
          {data.links.map(({ label, url }) => (
            <a
              key={label}
              href={url}
              className="text-accent underline decoration-1 underline-offset-[5px] text-shadow-glow-accent hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>
        <Clock />
      </section>

      <section id="projects" className="mt-18">
        <h2 className="mb-5 text-[26px] leading-[1.8] font-bold tracking-tight text-white">Projects</h2>
        <ul className="grid gap-3.5">
          {data.projects.map((project) => (
            <li key={project.title}><ProjectCard {...project} /></li>
          ))}
        </ul>
      </section>

      <footer className="mt-18 text-[15px] text-muted">
        © {new Date().getFullYear()} {data.name}
      </footer>
    </main>
  );
}
