import { Link } from "waku";

// Image-led card. Projects without a screenshot get a logo tile instead of a fake cover.
export const ProjectCard = ({ project, eager = false }) => (
  <Link
    to={`/projects/${project.slug}`}
    className="group flex flex-col h-full bg-background hover:bg-muted/40 transition-colors"
  >
    <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-muted bg-muted">
      {project.cover ? (
        <img
          src={project.cover.src}
          width={project.cover.width}
          height={project.cover.height}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:14px_14px]">
          <img
            src={`/images/${project.logo}`}
            width={72}
            height={72}
            alt=""
            loading="lazy"
            className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl outline outline-1 -outline-offset-1 outline-black/10"
          />
        </div>
      )}
    </div>
    <div className="flex flex-col gap-1.5 p-4 sm:p-5 flex-1">
      <div className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <img
            src={`/images/${project.logo}`}
            width={18}
            height={18}
            alt=""
            className="w-[18px] h-[18px] rounded-[4px] outline outline-1 -outline-offset-1 outline-black/5"
          />
          {project.title}
        </h3>
        <span className="text-xs text-primary/50 tabular whitespace-nowrap">{project.year}</span>
      </div>
      <p className="text-sm sm:text-[15px] text-primary/70 leading-relaxed text-pretty">{project.summary}</p>
      <div className="mt-auto pt-2 flex items-center justify-between gap-3">
        <span className="text-xs sm:text-sm font-semibold px-2 py-0.5 rounded bg-brand/10 text-[#0077aa]">
          {project.metric}
        </span>
        <span
          aria-hidden="true"
          className="text-sm font-semibold text-primary/40 group-hover:text-primary group-hover:translate-x-0.5 transition"
        >
          read →
        </span>
      </div>
    </div>
  </Link>
);

// 2-up grid (1-up on phones); the 2px gap over a muted background draws the shared borders.
export const ProjectGrid = ({ projects, eagerFirst = false }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 bg-muted">
    {projects.map((p, i) => (
      <li
        key={p.slug}
        className={projects.length % 2 === 1 && i === projects.length - 1 ? "sm:col-span-2" : ""}
      >
        <ProjectCard project={p} eager={eagerFirst && i < 2} />
      </li>
    ))}
  </ul>
);
