import { Link } from "waku";
import { Seo, breadcrumbs } from "../components/seo";
import { Section, PageHeader } from "../components/section";

const posts = [
  { title: "Docs v3.0: semester in review", date: "Jun 2024", url: "https://tejasbhovad.github.io/docs/blog/docs-v3" },
  {
    title: "Building a searchable docs site with Docusaurus",
    date: "Dec 2023",
    url: "https://tejasbhovad.github.io/docs/blog/docusaurus-search",
  },
  { title: "Announcing Docs v2.0", date: "Dec 2023", url: "https://tejasbhovad.github.io/docs/blog/docs-v2-release" },
];

export default async function WritingPage() {
  const description = "Notes and write-ups on things I've built.";
  return (
    <>
      <Seo
        title="Writing · Tejas Bhovad"
        description="Writing by Tejas Bhovad, full-stack engineer: notes on building and shipping docs sites, and links to the longer project write-ups."
        path="/writing"
        jsonLd={breadcrumbs([["Home", "/"], ["Writing", "/writing"]])}
      />
      <PageHeader title="writing">
        {description} The longer stories live in the{" "}
        <Link to="/projects" className="text-ink underline underline-offset-4 decoration-ink-faint hover:decoration-ink">
          project write-ups
        </Link>
        .
      </PageHeader>
      <Section label="From my docs blog" className="animate-slide-up-1" last>
        <ul className="flex flex-col -mx-2">
          {posts.map((post) => (
            <li key={post.url}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4 py-2.5 px-2 rounded hover:bg-fill active:bg-line transition-colors duration-300"
              >
                <span className="text-body font-semibold text-pretty">
                  {post.title}{" "}
                  <span aria-hidden="true" className="nudge nudge-ne text-ink-faint group-hover:text-ink">
                    ↗
                  </span>
                </span>
                <span className="text-small text-ink-muted tabular whitespace-nowrap">{post.date}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
