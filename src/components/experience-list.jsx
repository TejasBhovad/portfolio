import LinkContainer from "./link-container";
import { Chips } from "./section";

const Head = ({ exp, expandable }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-4">
    <div className="flex-1 min-w-0 flex items-center flex-wrap gap-x-1 gap-y-0.5">
      <span>{exp.title}</span>
      <span className="text-ink-muted">at</span>
      <LinkContainer logo={`/images/${exp.logo}`} label={exp.company} link={exp.link} />
    </div>
    <div className="flex items-center gap-2 text-ink-muted whitespace-nowrap">
      <span>
        {exp.startDate} – {exp.endDate}
      </span>
      <span
        aria-hidden="true"
        className={`chev w-4 text-center text-ink-faint transition-transform ${expandable ? "" : "invisible"}`}
      >
        ›
      </span>
    </div>
  </div>
);

// One line per role, as before. Roles with resume bullets open to show them.
export const ExperienceList = ({ experience }) => (
  <ul className="flex flex-col gap-1">
    {experience.map((exp) =>
      exp.points.length ? (
        <li key={exp.company}>
          <details>
            <summary className="-mx-2 px-2 py-1 rounded hover:bg-fill active:bg-line transition-colors">
              <Head exp={exp} expandable />
            </summary>
            <div className="details-body flex flex-col gap-3 pt-2 pb-3">
              <ul className="flex flex-col gap-2 list-disc pl-5 marker:text-ink-faint">
                {exp.points.map((pt) => (
                  <li key={pt} className="text-ink-muted text-pretty">
                    {pt}
                  </li>
                ))}
              </ul>
              <Chips items={exp.stack} />
            </div>
          </details>
        </li>
      ) : (
        <li key={exp.company} className="py-1">
          <Head exp={exp} />
        </li>
      )
    )}
  </ul>
);
