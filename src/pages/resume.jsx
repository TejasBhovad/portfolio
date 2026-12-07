import { Link } from "waku";
import { Seo, PERSON_ID, breadcrumbs } from "../components/seo";
import { Section, PageHeader, CellBar } from "../components/section";
import { Skills } from "../components/skills";
import { getExperience, getProfile } from "../lib/data";

const PDF = "/Tejas_Bhovad_Resume.pdf";

const resumeProjects = [
  {
    title: "mcrender",
    kind: "3D rendering platform",
    slug: "mcrender",
    points: [
      "Built solo: a browser-based 3D renderer for Minecraft player models using Three.js (WebGL), Next.js and Tailwind CSS, mobile-first.",
      "Profiled rendering bottlenecks in DevTools and fixed asset loading and caching rather than the render loop; grew to 100,000+ unique visitors, 50,000+ renders and 40,000+ monthly active users with no marketing spend.",
    ],
  },
  {
    title: "remoteupload",
    kind: "file sharing platform",
    slug: "remoteupload",
    points: [
      "Engineered a responsive cross-device interface in Next.js and shadcn/ui with reusable components consuming REST endpoints, lifting user engagement by 40%.",
      "Built the backend to upload files to S3 and use Redis to map short codes and QR codes to URLs, enabling cross-device access without logging in on a public PC.",
    ],
  },
];

const Row = ({ title, sub, right, rightSub }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
    <div className="flex flex-col min-w-0">
      <span className="text-body font-semibold">{title}</span>
      {sub && <span className="text-body text-ink-muted">{sub}</span>}
    </div>
    <div className="flex flex-row flex-wrap sm:flex-col gap-x-2 sm:items-end text-small text-ink-muted tabular sm:whitespace-nowrap sm:pt-0.5">
      <span>{right}</span>
      {rightSub && (
        <>
          <span className="sm:hidden" aria-hidden="true">·</span>
          <span>{rightSub}</span>
        </>
      )}
    </div>
  </div>
);

const Points = ({ items }) => (
  <ul className="flex flex-col gap-1.5 list-disc pl-5 marker:text-ink-faint">
    {items.map((p) => (
      <li key={p} className="text-body text-ink-muted text-pretty">
        {p}
      </li>
    ))}
  </ul>
);

export default async function ResumePage() {
  const [profile, experience] = await Promise.all([getProfile(), getExperience()]);
  const roles = experience.filter((e) => e.points.length);

  return (
    <>
      <Seo
        title="Resume · Tejas Bhovad"
        description="Resume of Tejas Bhovad, full-stack engineer: Weatherford, Vector Consulting, Vigovia. Built mcrender to 40K+ monthly users. B.Tech CSE, CGPA 9.74."
        path="/resume"
        type="profile"
        jsonLd={[
          { "@type": "ProfilePage", url: "https://tejasbhovad.com/resume", name: "Resume", mainEntity: { "@id": PERSON_ID } },
          breadcrumbs([["Home", "/"], ["Resume", "/resume"]]),
        ]}
      />

      <PageHeader title={profile.name}>
        Full-stack engineer · {profile.location} ·{" "}
        <a
          href={`mailto:${profile.email}`}
          className="text-ink underline underline-offset-4 decoration-ink-faint hover:decoration-ink whitespace-nowrap"
        >
          {profile.email}
        </a>
      </PageHeader>
      <CellBar
        edge="bottom"
        items={[
          { label: "download pdf", href: PDF, download: "Tejas_Bhovad_Resume.pdf" },
          { label: "open pdf", href: PDF, newTab: true },
        ]}
      />

      <div className="animate-slide-up-1">
        <Section label="Education" className="break-inside-avoid-page">
          <Row
            title={profile.education.school}
            sub={`${profile.education.degree} · ${profile.education.grade}`}
            right={profile.education.dates}
            rightSub={profile.education.location}
          />
        </Section>

        <Section label="Experience">
          <div className="flex flex-col gap-6">
            {roles.map((e) => (
              <div key={e.company} className="flex flex-col gap-2 break-inside-avoid-page">
                <Row title={e.company} sub={e.title} right={`${e.startDate} – ${e.endDate}`} rightSub={e.location} />
                <Points items={e.points} />
              </div>
            ))}
          </div>
        </Section>

        <Section label="Projects">
          <div className="flex flex-col gap-6">
            {resumeProjects.map((p) => (
              <div key={p.slug} className="flex flex-col gap-2 break-inside-avoid-page">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-body">
                    <span className="font-semibold">{p.title}</span>{" "}
                    <span className="text-ink-muted">· {p.kind}</span>
                  </span>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="no-print text-small text-ink-muted hover:text-ink whitespace-nowrap transition-colors"
                  >
                    case study <span aria-hidden="true" className="nudge nudge-e">→</span>
                  </Link>
                </div>
                <Points items={p.points} />
              </div>
            ))}
          </div>
        </Section>

        <Section label="Leadership & activities" className="break-inside-avoid-page">
          <Points
            items={[
              "Finalist in the PIWOT Imagine Hackathon (top 2% of 15,000+ participants) and 6th in GDSC Hackaloud among 200+ teams.",
              "Authored a peer-reviewed paper accepted at Springer's BIDA conference.",
            ]}
          />
        </Section>

        <Section label="Technical skills" className="break-inside-avoid-page" last>
          <Skills skills={profile.skills} />
        </Section>
      </div>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
