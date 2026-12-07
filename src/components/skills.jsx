import { Chips } from "./section";

export const Skills = ({ skills }) => (
  <dl className="flex flex-col gap-3">
    {skills.map((g) => (
      <div key={g.group} className="flex flex-col sm:flex-row gap-1.5 sm:gap-4">
        <dt className="sm:w-28 shrink-0 text-small text-ink-muted pt-0.5">{g.group}</dt>
        <dd>
          <Chips items={g.items} />
        </dd>
      </div>
    ))}
  </dl>
);
