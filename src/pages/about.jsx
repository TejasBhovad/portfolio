import { Link } from "waku";
import { Seo } from "../components/seo";
import { Section } from "../components/section";
import { getProfile } from "../lib/data";

export default async function AboutPage() {
  const profile = await getProfile();

  return (
    <>
      <Seo title="About · Tejas Bhovad" description={profile.about[0]} path="/about" />

      <section className="border-b-2 border-muted p-4 sm:p-6 flex flex-col gap-2">
        <Link to="/" className="w-fit text-sm text-primary/50 hover:text-primary transition-colors animate-fade-in">
          ← home
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight animate-slide-up-1">about</h1>
      </section>

      <section className="p-4 sm:p-6 flex flex-col gap-4 border-b-2 border-muted animate-slide-up-1">
        {profile.about.map((para) => (
          <p key={para} className="text-[15px] sm:text-lg leading-relaxed text-primary/80 max-w-[62ch] text-pretty">
            {para}
          </p>
        ))}
      </section>

      <Section label="Education" className="animate-slide-up-3">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
          <div className="flex flex-col">
            <span className="font-semibold">{profile.education.school}</span>
            <span className="text-[15px] text-primary/70">
              {profile.education.degree} · {profile.education.grade}
            </span>
          </div>
          <span className="text-sm sm:text-base text-primary/50 tabular whitespace-nowrap">
            {profile.education.dates}
          </span>
        </div>
      </Section>

      <Section label="Skills" className="animate-slide-up-3">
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
      </Section>

      <Section label="Recognition" className="animate-slide-up-4">
        <ul className="flex flex-col gap-2">
          {profile.recognition.map((r) => (
            <li key={r.title} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 text-[15px] sm:text-base">
              <span className="font-medium">{r.title}</span>
              <span className="text-primary/55 sm:text-right">{r.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Elsewhere" className="animate-slide-up-4 border-b-0">
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1">
          {profile.links.map((l) => (
            <li key={l.name}>
              <a
                href={l.url}
                target={l.url.startsWith("http") ? "_blank" : undefined}
                rel={l.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-semibold hover:underline underline-offset-4"
              >
                {l.name} {l.url.startsWith("http") && <span aria-hidden="true" className="text-primary/35">↗</span>}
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
