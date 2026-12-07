export const Footer = ({ links = [] }) => (
  <footer className="no-print mt-auto w-full border-t-2 border-muted px-4 sm:px-6 py-3">
    <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1">
      {links.map((social) => {
        const external = social.url.startsWith("http");
        return (
          <li key={social.name}>
            <a
              href={social.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="text-body font-semibold font-display text-ink-muted hover:text-ink transition-colors"
            >
              <span className="draw-line">{social.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  </footer>
);
