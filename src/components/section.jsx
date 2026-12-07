import { Link } from "waku";

// Shared building blocks. Every page uses these so sizes, weights and spacing stay identical.

export const SectionLabel = ({ children, as: Tag = "h2" }) => (
  <Tag className="flex items-center gap-2 text-body font-semibold">
    <span aria-hidden="true" className="w-2 h-2 shrink-0 bg-ink rounded-[2px] rotate-45" />
    {children}
  </Tag>
);

export const Section = ({ label, children, className = "", last = false }) => (
  <section className={`p-4 sm:p-6 flex flex-col gap-4 ${last ? "" : "border-b-2 border-muted"} ${className}`}>
    {label && <SectionLabel>{label}</SectionLabel>}
    {children}
  </section>
);

export const PageHeader = ({ back = { to: "/", label: "home" }, title, children }) => (
  <header className="p-4 sm:p-6 flex flex-col gap-2 border-b-2 border-muted animate-fade-in">
    {back && (
      <Link to={back.to} className="no-print w-fit text-small text-ink-muted hover:text-ink transition-colors">
        <span aria-hidden="true" className="nudge nudge-w">←</span> {back.label}
      </Link>
    )}
    <h1 className="text-display font-semibold">{title}</h1>
    {children && <div className="text-body text-ink-muted max-w-[60ch] text-pretty">{children}</div>}
  </header>
);

export const Chip = ({ children }) => (
  <span className="text-small px-2 py-0.5 rounded bg-fill text-ink">{children}</span>
);

export const Chips = ({ items }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <Chip key={t}>{t}</Chip>
    ))}
  </div>
);

// One row of h-12 cells, the same bar the hero uses for resume / github / linkedin.
export const CellBar = ({ items, className = "", edge = "top" }) => (
  <div
    className={`no-print grid h-12 border-muted ${edge === "top" ? "border-t-2" : "border-b-2"} ${className}`}
    style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
  >
    {items.map((it, i) => {
      const cls = `press-cell flex items-center justify-center text-body font-semibold font-display hover:bg-muted ${
        i < items.length - 1 ? "border-r-2 border-muted" : ""
      }`;
      if (it.to) {
        return (
          <Link key={it.label} to={it.to} className={cls}>
            <span className="press-label">{it.label}</span>
          </Link>
        );
      }
      const external = it.newTab || it.href.startsWith("http");
      return (
        <a
          key={it.label}
          href={it.href}
          download={it.download}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cls}
        >
          <span className="press-label">
            {it.label}
            {external && (
              <span aria-hidden="true" className="nudge nudge-ne">
                ↗
              </span>
            )}
            {it.download && (
              <span aria-hidden="true" className="nudge">
                ↓
              </span>
            )}
          </span>
        </a>
      );
    })}
  </div>
);
