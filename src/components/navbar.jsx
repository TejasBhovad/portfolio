"use client";
import { Link, useRouter } from "waku";

const links = [
  { to: "/about", label: "about" },
  { to: "/projects", label: "projects" },
  { to: "/writing", label: "writing" },
  { to: "/resume", label: "resume" },
];

const Navbar = () => {
  const { path } = useRouter();
  const isActive = (to) => path === to || path.startsWith(`${to}/`);

  return (
    <nav
      aria-label="Main"
      className="no-print h-12 w-full border-2 border-b-0 border-muted flex justify-between bg-background"
    >
      <Link
        to="/"
        aria-label="Tejas Bhovad, home"
        className="flex shrink-0 items-center px-2.5 min-[360px]:px-3 sm:px-4 font-semibold h-full hover:bg-muted transition-colors"
      >
        <span className="min-[420px]:hidden" aria-hidden="true">tb</span>
        <span className="hidden min-[420px]:inline sm:hidden" aria-hidden="true">tejas</span>
        <span className="hidden sm:inline" aria-hidden="true">tejas bhovad</span>
      </Link>
      <ul className="flex min-w-0 sm:gap-1 pr-1 sm:pr-2">
        {links.map(({ to, label }) => {
          const active = isActive(to);
          return (
            <li key={to} className="h-full">
              <Link
                to={to}
                aria-current={active ? "page" : undefined}
                className={`flex h-full items-center px-1.5 min-[360px]:px-2 min-[420px]:px-2.5 sm:px-4 text-[15px] sm:text-base font-semibold underline-offset-[6px] decoration-2 hover:underline ${
                  active ? "underline decoration-brand" : ""
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
