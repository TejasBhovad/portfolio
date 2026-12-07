import { Link } from "waku";
import { PageHeader } from "../../components/section";
import { Seo, PERSON_ID, breadcrumbs } from "../../components/seo";
import { getProjects, SITE_URL } from "../../lib/data";

export default async function ProjectsPage() {
  const projects = await getProjects();
  const description = "Things I've built and shipped.";

  return (
    <>
      <Seo
        title="Projects · Tejas Bhovad"
        description="Projects by Tejas Bhovad: mcrender, a Minecraft thumbnail maker with 40K+ monthly users; snagr, revenue recovery for Polar stores; plus remoteupload and unboxd."
        path="/projects"
        jsonLd={[
          {
            "@type": "CollectionPage",
            url: `${SITE_URL}/projects`,
            name: "Projects",
            author: { "@id": PERSON_ID },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: projects.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${SITE_URL}/projects/${p.slug}`,
                name: p.title,
              })),
            },
          },
          breadcrumbs([["Home", "/"], ["Projects", "/projects"]]),
        ]}
      />
      <PageHeader title="projects">{description}</PageHeader>

      <ul className="flex flex-col animate-slide-up-1">
        {projects.map((project) => (
          <li key={project.slug} className="reveal border-b-2 border-muted last:border-b-0">
            <Link
              to={`/projects/${project.slug}`}
              className="group grid sm:grid-cols-[16rem_1fr] hover:bg-fill active:bg-line transition-colors duration-300"
            >
              <div className="aspect-[40/21] overflow-hidden border-b-2 sm:border-b-0 sm:border-r-2 border-muted bg-fill grid place-items-center">
                {project.cover ? (
                  <img
                    src={project.cover.src}
                    width={project.cover.width}
                    height={project.cover.height}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="zoom-img w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={`/images/${project.logo}`}
                    width={56}
                    height={56}
                    alt=""
                    className="zoom-img w-14 h-14 rounded-xl outline outline-1 -outline-offset-1 outline-black/10"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center gap-1 p-4 sm:p-6">
                <h2 className="text-title font-semibold">
                  <span className="draw-line">{project.title}</span>{" "}
                  <span aria-hidden="true" className="nudge nudge-e text-ink-faint group-hover:text-ink">→</span>
                </h2>
                <p className="text-body text-ink-muted text-pretty">{project.summary}</p>
                <p className="text-small text-ink-muted">{project.year}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
