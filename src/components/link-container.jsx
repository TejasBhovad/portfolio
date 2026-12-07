import { Link } from "waku";

// Inline logo chip that sits inside a sentence (the original style, now wrapping cleanly).
const LinkContainer = ({ logo, label, link }) => {
  const isInternal = link?.startsWith("/");
  const className =
    "group press inline-flex items-center gap-1 align-[-0.2em] px-1.5 py-px rounded bg-fill hover:bg-muted font-semibold whitespace-nowrap";

  const content = (
    <>
      <img
        src={logo}
        alt=""
        width={16}
        height={16}
        className="w-4 h-4 shrink-0 rounded-[3px] object-cover outline outline-1 -outline-offset-1 outline-black/5 transition-transform duration-300 ease-[var(--ease-out)] group-hover:-rotate-8 group-hover:scale-110"
      />
      {label}
    </>
  );

  return isInternal ? (
    <Link to={link} className={className}>
      {content}
    </Link>
  ) : (
    <a className={className} href={link} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
};

export default LinkContainer;
