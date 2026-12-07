import Sphere from "../components/sphere";
import LinkContainer from "../components/link-container";
import { Section, CellBar } from "../components/section";
import { ExperienceList } from "../components/experience-list";
import { Seo, PERSON_ID, WEBSITE_ID } from "../components/seo";
import { getExperience, getProfile, getProjects, SITE_URL } from "../lib/data";

export default async function HomePage() {
  const [profile, experience, projects] = await Promise.all([
    getProfile(),
    getExperience(),
    getProjects(),
  ]);

  return (
    <>
      <Seo
        title="Tejas Bhovad · Full-stack engineer"
        description="Tejas Bhovad is a full-stack engineer in Mumbai. He built mcrender to 40K+ monthly users and has shipped production work at Weatherford, Vector and Vigovia."
        type="profile"
        jsonLd={{
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#profile`,
          url: `${SITE_URL}/`,
          name: "Tejas Bhovad · Full-stack engineer",
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: { "@id": PERSON_ID },
        }}
      />

      {/* Hero */}
      <section className="w-full flex flex-col sm:flex-row border-b-2 border-muted">
        <div className="h-40 sm:h-auto sm:w-56 shrink-0 flex justify-center items-center border-b-2 sm:border-b-0 sm:border-r-2 border-muted overflow-hidden animate-fade-in">
          <div className="block sm:hidden w-full">
            <Sphere
              width="100%"
              height={160}
              size={2.8}
              shape="swirl"
              type="4x4"
              speed={0.92}
              scale={3.12}
              rotation={136}
              offsetX={0.1}
              offsetY={-1}
            />
          </div>
          <div className="hidden sm:block">
            <Sphere width={220} height={220} size={1.75} />
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1 flex flex-col gap-2 p-4 sm:p-6 animate-slide-up-1">
            <h1 className="text-display font-semibold">I'm Tejas Bhovad</h1>
            <p className="text-body text-ink-muted">{profile.location}</p>
            <p className="text-body text-pretty">
              Full-stack engineer who builds products people use. I made{" "}
              <LinkContainer logo="/images/mcrender-icon.png" label="mcrender" link="/projects/mcrender" /> on my
              own and grew it to 40K+ monthly users.
            </p>
          </div>

          <CellBar
            className="animate-fade-in-2"
            items={[
              { label: "resume", to: "/resume" },
              { label: "github", href: "https://github.com/TejasBhovad" },
              { label: "linkedin", href: "https://www.linkedin.com/in/tejas-bhovad/" },
            ]}
          />
        </div>
      </section>

      <Section label="Experience" className="animate-slide-up-3">
        <ExperienceList experience={experience} />
      </Section>

      <Section label="What I have been building" className="animate-slide-up-4 flex-1" last>
        <ul className="flex flex-col gap-3">
          {projects.map((project) => (
            <li key={project.slug} className="text-body text-pretty">
              {project.verb}{" "}
              <LinkContainer
                logo={`/images/${project.logo}`}
                label={project.title}
                link={`/projects/${project.slug}`}
              />
              , {project.blurb}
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
