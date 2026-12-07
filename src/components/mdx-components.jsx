import { Gallery } from "./figure";

const breakout = "-mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)]";

// Write-up styles. Same four sizes as the rest of the site: headings are title, everything else body.
export const mdxComponents = {
  Gallery,

  h1: ({ children }) => <h2 className="text-title font-semibold mt-8 mb-3 first:mt-0">{children}</h2>,
  h2: ({ children }) => (
    <h2 className="flex items-center gap-2 text-title font-semibold mt-8 mb-3 first:mt-0">
      <span aria-hidden="true" className="w-2 h-2 shrink-0 bg-ink rounded-[2px] rotate-45" />
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="text-body font-semibold mt-6 mb-2">{children}</h3>,

  p: ({ children }) => (
    <p className="mb-4 text-body text-pretty max-w-[65ch] has-[img]:max-w-none has-[img]:w-full has-[img]:mb-0">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-4 pl-5 flex flex-col gap-2 list-disc marker:text-ink-faint max-w-[65ch]">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 pl-5 flex flex-col gap-2 list-decimal marker:text-ink-muted max-w-[65ch]">{children}</ol>
  ),
  li: ({ children }) => <li className="text-body text-pretty">{children}</li>,

  // Markdown images arrive wrapped in <p>, so this uses block spans instead of <figure>.
  img: ({ src, alt }) => (
    <span className={`block my-6 border-y-2 border-muted ${breakout}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-auto block bg-fill" />
      {alt && (
        <span className="block text-small text-ink-muted px-4 sm:px-6 py-2 border-t-2 border-muted">{alt}</span>
      )}
    </span>
  ),

  a: ({ href, children }) => (
    <a
      href={href}
      className="font-semibold underline underline-offset-4 decoration-ink-faint hover:decoration-ink transition-colors"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  code: ({ children }) => <code className="bg-fill px-1.5 py-0.5 rounded text-small">{children}</code>,
  blockquote: ({ children }) => <blockquote className="pl-4 mb-4 text-ink-muted border-l-2 border-muted">{children}</blockquote>,
  hr: () => <hr className="w-full border-t-2 border-muted my-8" />,
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
};
