import type { Project } from "./data";

const cardClass = "block rounded-[14px] border border-line bg-card px-6 py-5 text-base leading-[1.8]";
const linkClass = "transition hover:border-accent hover:shadow-glow-accent motion-reduce:transition-none";

export default function ProjectCard({ title, text, year, url }: Project) {
  const isLinked = url !== "#";

  const content = (
    <>
      <div className="mb-1 flex justify-between gap-4 text-muted">
        <h3 className="text-[19px] font-bold text-white">{title}</h3>
        <span>{isLinked ? year : "In progress"}</span>
      </div>
      <p>{text}</p>
    </>
  );

  return isLinked ? (
    <a href={url} className={`${cardClass} ${linkClass}`}>{content}</a>
  ) : (
    <div className={cardClass}>{content}</div>
  );
}
