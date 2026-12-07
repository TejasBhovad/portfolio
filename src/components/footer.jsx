export const Footer = ({ links = [] }) => {
  return (
    <footer className="no-print mt-auto w-full border-t-2 border-muted px-4 sm:px-6 py-3 flex flex-col sm:flex-row gap-2 sm:gap-4 sm:items-center sm:justify-between">
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {links.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target={social.url.startsWith("http") ? "_blank" : undefined}
              rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-sm sm:text-base text-primary/50 font-semibold hover:text-primary hover:underline underline-offset-4"
            >
              {social.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-primary/40">© {new Date().getFullYear()} tejas bhovad</p>
    </footer>
  );
};
