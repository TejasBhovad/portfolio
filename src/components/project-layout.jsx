import { Link } from "waku";
import { PageHeader, Chips, CellBar } from "./section";
import { Figure } from "./figure";

export default function ProjectLayout({ children, metadata, prev, next }) {
  return (
    <>
      <PageHeader back={{ to: "/projects", label: "projects" }} title={metadata.title}>
        <p>{metadata.description}</p>
        <p className="mt-3 text-small">
          {metadata.role} · {metadata.year}
        </p>
        <div className="mt-3">
          <Chips items={metadata.tech} />
        </div>
      </PageHeader>

      {metadata.url && (
        <CellBar
          edge="bottom"
          items={[{ label: `visit ${metadata.url.replace(/^https?:\/\//, "")}`, href: metadata.url }]}
        />
      )}

      <article className="flex-1 w-full animate-slide-up-1">
        {metadata.coverImage && (
          <Figure {...metadata.coverImage} eager className="border-b-2 border-muted" />
        )}
        <div className="p-4 sm:p-6 flex flex-col items-start w-full">{children}</div>
      </article>

      <nav aria-label="More projects" className="grid grid-cols-2 border-t-2 border-muted">
        {prev ? (
          <Link
            to={`/projects/${prev.slug}`}
            className="flex flex-col gap-0.5 p-4 sm:p-6 border-r-2 border-muted hover:bg-fill active:bg-line transition-colors duration-300"
          >
            <span className="text-small text-ink-muted"><span aria-hidden="true" className="nudge nudge-w">←</span> previous</span>
            <span className="font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span className="border-r-2 border-muted" />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="flex flex-col items-end gap-0.5 p-4 sm:p-6 text-right hover:bg-fill active:bg-line transition-colors duration-300"
          >
            <span className="text-small text-ink-muted">next <span aria-hidden="true" className="nudge nudge-e">→</span></span>
            <span className="font-semibold">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  );
}
