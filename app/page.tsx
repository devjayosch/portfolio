import Clock from "./clock";
import { data } from "./data";
import ProjectCard from "./project-card";

export default function Home() {
  return (
    <main className="mx-auto max-w-[720px]">
      <nav className="mb-16 flex gap-8 font-medium">
        <a href="#about" className="hover:text-mint">About</a>
        <a href="#projects" className="hover:text-mint">Projects</a>
      </nav>

      <section id="about">
        <h1 className="mb-6 text-5xl font-bold tracking-tighter text-white sm:text-7xl">{data.name}</h1>

        {data.about.map((text) => (
          <p key={text} className="mb-5 whitespace-pre-line">{text}</p>
        ))}

        <div className="my-7 flex gap-7 font-medium">
          {data.links.map((link) => (
            <a key={link.label} href={link.url} className="link">{link.label}</a>
          ))}
        </div>

        <Clock />
      </section>

      <section id="projects" className="mt-16">
        <h2 className="mb-5 text-2xl font-bold text-white">Projects</h2>
        <div className="space-y-4">
          {data.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <footer className="mt-16 text-sm text-muted">© 2026 {data.name}</footer>
    </main>
  );
}
