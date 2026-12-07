import { Gallery } from "./figure";
import { Loop } from "./loop";
import { Stats } from "./stats";

// Styled elements for project write-ups. Images, galleries and loops break out to the column edges.
export const mdxComponents = {
  Gallery,
  Loop,
  Stats: (props) => (
    <div className="-mx-4 sm:-mx-6 -mt-4 sm:-mt-6 mb-6 sm:mb-8 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] border-b-2 border-muted">
      <Stats {...props} />
    </div>
  ),

  h1: ({ children }) => (
    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4 mt-8 first:mt-0">{children}</h2>
  ),
  h2: ({ children }) => (
    <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-semibold tracking-tight mb-3 mt-8 first:mt-0">
      <span aria-hidden="true" className="w-2 h-2 bg-primary rounded-[2px] rotate-45 shrink-0" />
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="text-lg sm:text-xl font-semibold mb-2 mt-6">{children}</h3>,

  p: ({ children }) => (
    <p className="mb-4 leading-relaxed text-[15px] sm:text-base text-primary/80 max-w-[65ch] text-pretty has-[img]:max-w-none has-[img]:w-full has-[img]:mb-0">
      {children}
    </p>
  ),

  ul: ({ children }) => (
    <ul className="mb-4 pl-5 space-y-2 list-disc marker:text-primary/30 max-w-[65ch]">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 pl-5 space-y-2 list-decimal marker:text-primary/40 max-w-[65ch]">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="leading-relaxed text-[15px] sm:text-base text-primary/80 text-pretty">{children}</li>
  ),

  // Markdown images arrive wrapped in <p>, so this uses block spans instead of <figure>.
  img: ({ src, alt }) => (
    <span className="block my-6 sm:my-8 -mx-4 sm:-mx-6 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] max-w-none border-y-2 border-muted">
      <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-auto block bg-muted" />
      {alt && (
        <span className="block text-xs sm:text-sm text-primary/55 px-4 sm:px-6 py-2 border-t-2 border-muted">
          {alt}
        </span>
      )}
    </span>
  ),

  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium text-primary underline underline-offset-4 decoration-primary/25 hover:decoration-primary transition-colors"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),

  code: ({ children, className }) => {
    if (!className) {
      return <code className="bg-muted px-1.5 py-0.5 rounded text-[0.85em]">{children}</code>;
    }
    return (
      <code className="block bg-muted p-4 rounded overflow-x-auto text-sm mb-4">{children}</code>
    );
  },
  pre: ({ children }) => <pre className="mb-4 w-full">{children}</pre>,

  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-primary/30 pl-4 py-1 mb-4 text-primary/70">{children}</blockquote>
  ),
  hr: () => <hr className="w-full border-t-2 border-muted my-8" />,
  strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
};
