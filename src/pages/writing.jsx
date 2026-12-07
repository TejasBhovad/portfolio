import { Link } from "waku";
import { Seo } from "../components/seo";
import { SectionLabel } from "../components/section";

const posts = [
  {
    title: "Docs v3.0: semester in review",
    date: "Jun 2024",
    url: "https://tejasbhovad.github.io/docs/blog/docs-v3",
  },
  {
    title: "Building a searchable docs site with Docusaurus",
    date: "Dec 2023",
    url: "https://tejasbhovad.github.io/docs/blog/docusaurus-search",
  },
  {
    title: "Announcing Docs v2.0",
    date: "Dec 2023",
    url: "https://tejasbhovad.github.io/docs/blog/docs-v2-release",
  },
];

export default async function WritingPage() {
  const description = "Notes and write-ups on things I've built.";
  return (
    <>
      <Seo title="Writing · Tejas Bhovad" description={description} path="/writing" />
      <section className="border-b-2 border-muted p-4 sm:p-6 flex flex-col gap-2">
        <Link to="/" className="w-fit text-sm text-primary/50 hover:text-primary transition-colors animate-fade-in">
          ← home
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight animate-slide-up-1">writing</h1>
        <p className="text-[15px] sm:text-base text-primary/70 animate-slide-up-1">
          {description} The longer stories live in the{" "}
          <Link to="/projects" className="font-medium text-primary underline underline-offset-4 decoration-primary/25 hover:decoration-primary">
            project write-ups
          </Link>
          .
        </p>
      </section>
      <section className="p-4 sm:p-6 flex flex-col gap-3 animate-slide-up-3">
        <SectionLabel>From my docs blog</SectionLabel>
        <ul className="flex flex-col">
          {posts.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 py-2.5 -mx-2 px-2 rounded hover:bg-muted/60 transition-colors"
              >
                <span className="font-medium text-pretty">
                  {post.title} <span aria-hidden="true" className="text-primary/35 group-hover:text-primary">↗</span>
                </span>
                <span className="text-sm text-primary/50 tabular whitespace-nowrap">{post.date}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
