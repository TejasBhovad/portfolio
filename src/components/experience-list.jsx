import LinkContainer from "./link-container";

// Each role is a native <details>: one line by default, resume bullets on open.
export const ExperienceList = ({ experience, open = false }) => (
  <ul className="w-full flex flex-col gap-1">
    {experience.map((exp) => {
      const head = (
        <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-4 py-1">
          <div className="flex-1 min-w-0 flex items-center flex-wrap gap-x-1 gap-y-0.5 text-[15px] sm:text-base">
            {exp.points.length > 0 && (
              <span
                aria-hidden="true"
                className="chev inline-block w-3 text-primary/40 transition-transform"
              >
                ›
              </span>
            )}
            <span>{exp.title}</span>
            <span className="text-primary/50">at</span>
            <LinkContainer logo={`/images/${exp.logo}`} label={exp.company} link={exp.link} />
          </div>
          <div
            className={`text-sm sm:text-base text-primary/50 tabular whitespace-nowrap sm:text-right ${
              exp.points.length ? "pl-4 sm:pl-0" : ""
            }`}
          >
            {exp.startDate} – {exp.endDate}
          </div>
        </div>
      );

      if (!exp.points.length) {
        return (
          <li key={exp.company} className="pl-4">
            {head}
          </li>
        );
      }

      return (
        <li key={exp.company}>
          <details open={open} className="group">
            <summary className="rounded hover:bg-muted/50 -mx-1 px-1 transition-colors">{head}</summary>
            <div className="pl-4 pb-3 pt-1 flex flex-col gap-2">
              <ul className="flex flex-col gap-1.5 list-disc pl-4 marker:text-primary/30">
                {exp.points.map((pt) => (
                  <li key={pt} className="text-sm sm:text-[15px] text-primary/75 leading-relaxed text-pretty">
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {exp.stack.map((t) => (
                  <span key={t} className="text-xs px-1.5 py-0.5 rounded bg-muted text-primary/70">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </details>
        </li>
      );
    })}
  </ul>
);
