import { Link } from "waku";

// Inline logo chip that flows inside a sentence.
const LinkContainer = ({ logo, label, link }) => {
  const isInternal = link?.startsWith("/");

  const content = (
    <>
      <span className="inline-block w-4 h-4 shrink-0 overflow-hidden rounded-[3px] bg-muted outline outline-1 -outline-offset-1 outline-black/5">
        <img src={logo} alt="" width={16} height={16} className="w-full h-full object-cover" />
      </span>
      <span className="font-semibold">{label}</span>
    </>
  );

  const className =
    "inline-flex items-center gap-1 align-[-0.2em] ml-0.5 px-1.5 py-0.5 rounded bg-muted/60 hover:bg-muted transition-colors whitespace-nowrap";

  if (isInternal) {
    return (
      <Link to={link} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a className={className} href={link} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
};

export default LinkContainer;
