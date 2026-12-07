import { Seo, PERSON_ID, breadcrumbs } from "../components/seo";
import { Section, PageHeader } from "../components/section";
import { Skills } from "../components/skills";
import { getProfile } from "../lib/data";

export default async function AboutPage() {
  const profile = await getProfile();

  return (
    <>
      <Seo
        title="About · Tejas Bhovad"
        description="Tejas Bhovad is a full-stack engineer from Mumbai who owns products end to end: design, frontend, backend, payments and analytics. B.Tech CSE, CGPA 9.74."
        path="/about"
        type="profile"
        jsonLd={[
          { "@type": "AboutPage", url: "https://tejasbhovad.com/about", mainEntity: { "@id": PERSON_ID } },
          breadcrumbs([["Home", "/"], ["About", "/about"]]),
        ]}
      />

      <PageHeader title="about" />

      <Section className="animate-slide-up-1">
        {profile.about.map((para) => (
          <p key={para} className="text-body max-w-[62ch] text-pretty">
            {para}
          </p>
        ))}
      </Section>

      <Section label="Education" className="animate-slide-up-1">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
          <div className="flex flex-col">
            <span className="text-body font-semibold">{profile.education.school}</span>
            <span className="text-body text-ink-muted">
              {profile.education.degree} · {profile.education.grade}
            </span>
          </div>
          <span className="text-small text-ink-muted tabular whitespace-nowrap sm:pt-0.5">
            {profile.education.dates}
          </span>
        </div>
      </Section>

      <Section label="Skills" className="animate-slide-up-3">
        <Skills skills={profile.skills} />
      </Section>

      <Section label="Recognition" className="animate-slide-up-3">
        <ul className="flex flex-col gap-3">
          {profile.recognition.map((r) => (
            <li key={r.title} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
              <span className="text-body font-semibold">{r.title}</span>
              <span className="text-body text-ink-muted sm:text-right">{r.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Elsewhere" className="animate-slide-up-4" last>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2">
          {profile.links.map((l) => {
            const external = l.url.startsWith("http");
            return (
              <li key={l.name}>
                <a
                  href={l.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="text-body font-semibold"
                >
                  <span className="draw-line">{l.name}</span> {external && <span aria-hidden="true" className="nudge nudge-ne text-ink-faint">↗</span>}
                </a>
              </li>
            );
          })}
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
