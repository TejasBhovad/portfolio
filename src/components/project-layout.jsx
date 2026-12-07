import { Link } from "waku";

const CellLink = ({ href, children, className = "" }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center justify-center gap-1 font-semibold h-12 hover:bg-muted transition-colors ${className}`}
  >
    {children}
  </a>
);

export default function ProjectLayout({ children, metadata, logo, prev, next }) {
  return (
    <>
      <header className="w-full border-b-2 border-muted">
        <div className="p-4 sm:p-6 flex flex-col gap-2 animate-fade-in">
          <Link to="/projects" className="w-fit text-sm text-primary/50 hover:text-primary transition-colors">
            ← projects
          </Link>
          <h1 className="flex items-center gap-2.5 text-3xl sm:text-4xl font-bold tracking-tight">
            {logo && (
              <img
                src={logo}
                width={32}
                height={32}
                alt=""
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-md outline outline-1 -outline-offset-1 outline-black/10"
              />
            )}
            {metadata.title}
          </h1>
          <p className="text-[15px] sm:text-lg text-primary/70 leading-relaxed text-pretty max-w-[60ch]">
            {metadata.description}
          </p>
          <dl className="mt-2 grid grid-cols-2 sm:flex sm:flex-wrap gap-x-8 gap-y-2 text-sm">
            <div>
              <dt className="text-primary/45">role</dt>
              <dd className="font-medium">{metadata.role}</dd>
            </div>
            <div>
              <dt className="text-primary/45">when</dt>
              <dd className="font-medium tabular">{metadata.year}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-primary/45">stack</dt>
              <dd className="flex flex-wrap gap-1.5 mt-1">
                {metadata.tech.map((t) => (
                  <span key={t} className="text-xs sm:text-sm px-2 py-0.5 bg-muted rounded">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        {metadata.url && (
          <div className="grid grid-cols-1 border-t-2 border-muted">
            <CellLink href={metadata.url}>
              visit {metadata.url.replace(/^https?:\/\//, "")} <span aria-hidden="true">↗</span>
            </CellLink>
          </div>
        )}
      </header>

      <article className="flex-1 w-full animate-slide-up-1">
        {metadata.coverImage && (
          <div className="w-full border-b-2 border-muted">
            <img
              src={metadata.coverImage.src}
              width={metadata.coverImage.width}
              height={metadata.coverImage.height}
              alt={metadata.coverImage.alt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto block bg-muted"
            />
          </div>
        )}
        <div className="p-4 sm:p-6 flex flex-col items-start w-full">{children}</div>
      </article>

      <nav aria-label="More projects" className="grid grid-cols-2 border-t-2 border-muted">
        {prev ? (
          <Link
            to={`/projects/${prev.slug}`}
            className="flex flex-col gap-0.5 p-4 sm:p-5 border-r-2 border-muted hover:bg-muted/50 transition-colors"
          >
            <span className="text-xs text-primary/45">← previous</span>
            <span className="font-semibold">{prev.title}</span>
          </Link>
        ) : (
          <span className="border-r-2 border-muted" />
        )}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="flex flex-col items-end gap-0.5 p-4 sm:p-5 hover:bg-muted/50 transition-colors text-right"
          >
            <span className="text-xs text-primary/45">next →</span>
            <span className="font-semibold">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </>
  );
}


