"use client";
import { Link, useRouter } from "waku";

const links = [
  { to: "/about", label: "about" },
  { to: "/projects", label: "projects" },
  { to: "/writing", label: "writing" },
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
        className="flex shrink-0 items-center px-3 sm:px-4 text-body font-semibold hover:bg-muted transition-colors"
      >
        <span aria-hidden="true">
          tejas<span className="hidden min-[380px]:inline"> bhovad</span>
        </span>
      </Link>
      <ul className="flex min-w-0 pr-1 sm:pr-2">
        {links.map(({ to, label }) => {
          const active = isActive(to);
          return (
            <li key={to}>
              <Link
                to={to}
                aria-current={active ? "page" : undefined}
                className={`flex h-12 items-center px-2.5 sm:px-4 text-body font-semibold underline-offset-[6px] decoration-2 hover:underline ${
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
