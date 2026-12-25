import type { Project } from "./data";

export default function ProjectCard({ project }: { project: Project }) {
  const hasLink = project.url !== "#";

  return (
    <a
      href={hasLink ? project.url : undefined}
      className="block rounded-xl border border-line bg-card px-6 py-5 text-base leading-7 transition [&[href]]:hover:border-mint"
    >
      <div className="mb-1 flex justify-between text-muted">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <span>{hasLink ? project.year : "In progress"}</span>
      </div>
      <p>{project.text}</p>
    </a>
  );
}
