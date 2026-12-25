import Clock from "./clock";
import { data } from "./data";

export default function Home() {
  const paragraphs = data.about.flatMap((text) => text.split(/\n\s*\n/));

  return (
    <main>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
      </nav>

      <section id="about">
        <h1>{data.name}</h1>
        {paragraphs.map((text) => <p key={text}>{text}</p>)}
        <div className="links">
          {data.links.map((l) => <a key={l.label} href={l.url}>{l.label}</a>)}
        </div>
        <Clock />
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <ul>
          {data.projects.map((p) => {
            const linked = p.url && p.url !== "#";
            const Tag = linked ? "a" : "div";
            return (
              <li key={p.title}>
                <Tag className="project" href={linked ? p.url : undefined}>
                  <span className="top">
                    <strong>{p.title}</strong>
                    <span>{linked ? p.year : "In progress"}</span>
                  </span>
                  <span>{p.text}</span>
                </Tag>
              </li>
            );
          })}
        </ul>
      </section>

      <footer>© {new Date().getFullYear()} {data.name}</footer>
    </main>
  );
}
