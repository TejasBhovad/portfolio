// Headline numbers: 2x2 on phones, 4 across from sm. The 2px gap draws the hairlines.
export const Stats = ({ items = [], className = "" }) => (
  <dl className={`grid grid-cols-2 sm:grid-cols-4 gap-0.5 bg-muted ${className}`}>
    {items.map((s) => (
      <div key={s.label} className="flex flex-col-reverse gap-0.5 p-4 sm:p-5 bg-background">
        <dt className="text-xs sm:text-sm text-primary/55 leading-snug">{s.label}</dt>
        <dd className="text-2xl sm:text-3xl font-bold tracking-tight tabular">{s.value}</dd>
      </div>
    ))}
  </dl>
);
