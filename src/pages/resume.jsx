import { Link } from "waku";
import { Seo } from "../components/seo";
import { SectionLabel } from "../components/section";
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

const Block = ({ label, children }) => (
  <section className="p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 border-b-2 border-muted break-inside-avoid-page">
    <SectionLabel>{label}</SectionLabel>
    {children}
  </section>
);

const Row = ({ title, sub, right, rightSub }) => (
  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
    <div className="flex flex-col min-w-0">
      <span className="font-semibold">{title}</span>
      {sub && <span className="text-[15px] text-primary/65">{sub}</span>}
    </div>
    <div className="flex flex-row sm:flex-col gap-2 sm:gap-0 sm:items-end text-sm sm:text-[15px] text-primary/50 tabular whitespace-nowrap">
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
  <ul className="flex flex-col gap-1.5 list-disc pl-5 marker:text-primary/30">
    {items.map((p) => (
      <li key={p} className="text-sm sm:text-[15px] text-primary/80 leading-relaxed text-pretty">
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
        description="Full-stack engineer. Weatherford, Vector Consulting, Vigovia. Built mcrender to 40K+ monthly users. B.Tech CSE, CGPA 9.74."
        path="/resume"
      />

      <header className="border-b-2 border-muted">
        <div className="p-4 sm:p-6 flex flex-col gap-1.5 animate-fade-in">
          <Link to="/" className="no-print w-fit text-sm text-primary/50 hover:text-primary transition-colors">
            ← home
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{profile.name}</h1>
          <p className="text-[15px] sm:text-base text-primary/70">
            Full-stack engineer · {profile.location} ·{" "}
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4 decoration-primary/25 hover:decoration-primary whitespace-nowrap">
              {profile.email}
            </a>
          </p>
        </div>
        <div className="no-print grid grid-cols-2 border-t-2 border-muted h-12">
          <a
            href={PDF}
            download="Tejas_Bhovad_Resume.pdf"
            className="flex items-center justify-center gap-1.5 font-semibold hover:bg-muted border-r-2 border-muted transition-colors"
          >
            download pdf <span aria-hidden="true">↓</span>
          </a>
          <a
            href={PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 font-semibold hover:bg-muted transition-colors"
          >
            open pdf <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <div className="animate-slide-up-1">
        <Block label="Education">
          <Row
            title={profile.education.school}
            sub={`${profile.education.degree} · ${profile.education.grade}`}
            right={profile.education.dates}
            rightSub={profile.education.location}
          />
        </Block>

        <Block label="Experience">
          <div className="flex flex-col gap-5">
            {roles.map((e) => (
              <div key={e.company} className="flex flex-col gap-2">
                <Row title={e.company} sub={e.title} right={`${e.startDate} – ${e.endDate}`} rightSub={e.location} />
                <Points items={e.points} />
              </div>
            ))}
          </div>
        </Block>

        <Block label="Projects">
          <div className="flex flex-col gap-5">
            {resumeProjects.map((p) => (
              <div key={p.slug} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-4">
                  <span>
                    <span className="font-semibold">{p.title}</span>{" "}
                    <span className="text-primary/55">· {p.kind}</span>
                  </span>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="no-print text-sm font-semibold text-primary/50 hover:text-primary whitespace-nowrap"
                  >
                    case study →
                  </Link>
                </div>
                <Points items={p.points} />
              </div>
            ))}
          </div>
        </Block>

        <Block label="Leadership & activities">
          <Points
            items={[
              "Finalist in the PIWOT Imagine Hackathon (top 2% of 15,000+ participants) and 6th in GDSC Hackaloud among 200+ teams.",
              "Authored a peer-reviewed paper accepted at Springer's BIDA conference.",
            ]}
          />
        </Block>

        <section className="p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
          <SectionLabel>Technical skills</SectionLabel>
          <dl className="flex flex-col gap-3">
            {profile.skills.map((g) => (
              <div key={g.group} className="flex flex-col sm:flex-row gap-1.5 sm:gap-4">
                <dt className="sm:w-28 shrink-0 text-sm sm:text-[15px] text-primary/50 pt-0.5">{g.group}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <span key={s} className="text-sm px-2 py-0.5 rounded bg-muted">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
