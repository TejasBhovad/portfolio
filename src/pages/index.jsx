import { Link } from "waku";

import Sphere from "../components/sphere";
import LinkContainer from "../components/link-container";
import { Section } from "../components/section";
import { Stats } from "../components/stats";
import { ProjectGrid } from "../components/project-card";
import { CopyEmail } from "../components/copy-email";
import { ExperienceList } from "../components/experience-list";
import { Seo } from "../components/seo";
import { getExperience, getProfile, getProjects } from "../lib/data";

export default async function HomePage() {
  const [profile, experience, projects] = await Promise.all([
    getProfile(),
    getExperience(),
    getProjects(),
  ]);

  const title = "Tejas Bhovad · full-stack engineer";

  return (
    <>
      <Seo title={title} description={profile.bio} />

      {/* Hero */}
      <section className="w-full flex flex-col sm:flex-row border-b-2 border-muted">
        <div className="h-40 sm:h-auto sm:w-56 shrink-0 flex justify-center items-center border-b-2 sm:border-b-0 sm:border-r-2 border-muted animate-fade-in overflow-hidden">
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

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="flex gap-2.5 flex-col p-4 sm:p-5 animate-slide-up-1">
            <p className="flex items-center gap-2 text-xs sm:text-sm text-primary/60">
              <span className="relative flex w-2 h-2" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping-soft" />
                <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
              </span>
              {profile.status} · {profile.location}
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">I'm Tejas Bhovad</h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-primary/80 text-pretty">
              Full-stack engineer who ships products people actually use. I built{" "}
              <LinkContainer
                logo="/images/mcrender-icon.png"
                label="mcrender"
                link="/projects/mcrender"
              />{" "}
              alone and grew it to <strong className="font-semibold text-primary">40K+ monthly users</strong>{" "}
              with zero marketing spend.
            </p>
          </div>

          <div className="w-full grid grid-cols-3 h-12 border-t-2 border-muted animate-fade-in-2">
            <Link
              to="/resume"
              className="flex items-center justify-center font-semibold h-full hover:bg-muted border-r-2 border-muted text-sm sm:text-base transition-colors"
            >
              resume
            </Link>
            <a
              href="https://github.com/TejasBhovad"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center font-semibold h-full hover:bg-muted border-r-2 border-muted text-sm sm:text-base transition-colors"
            >
              github
            </a>
            <a
              href="https://www.linkedin.com/in/tejas-bhovad/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center font-semibold h-full hover:bg-muted text-sm sm:text-base transition-colors"
            >
              linkedin
            </a>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <Stats items={profile.stats} className="border-b-2 border-muted animate-fade-in-2" />

      {/* Experience */}
      <Section label="Experience" className="animate-slide-up-3">
        <ExperienceList experience={experience} />
      </Section>

      {/* Projects */}
      <Section label="What I have been building" className="animate-slide-up-4 border-b-0">
        <ul className="flex flex-col gap-2">
          {projects.map((project) => (
            <li key={project.slug} className="text-[15px] sm:text-base leading-relaxed text-pretty">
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
      <div className="border-y-2 border-muted">
        <ProjectGrid projects={projects} />
      </div>

      {/* Recognition */}
      <Section label="Recognition">
        <ul className="flex flex-col gap-2">
          {profile.recognition.map((r) => (
            <li
              key={r.title}
              className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 text-[15px] sm:text-base"
            >
              <span className="font-medium">{r.title}</span>
              <span className="text-primary/55 sm:text-right">{r.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Contact */}
      <section className="flex flex-col sm:flex-row">
        <div className="flex-1 p-4 sm:p-6 flex flex-col gap-1.5">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">hiring? let's talk.</h2>
          <p className="text-[15px] sm:text-base text-primary/65 text-pretty">
            Open to full-time engineering roles, remote or in Mumbai. Reach me at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="font-semibold text-primary underline underline-offset-4 decoration-primary/25 hover:decoration-primary whitespace-nowrap"
            >
              {profile.email}
            </a>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-1 sm:w-44 h-12 sm:h-auto border-t-2 sm:border-t-0 sm:border-l-2 border-muted">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center justify-center font-semibold hover:bg-muted border-r-2 sm:border-r-0 sm:border-b-2 border-muted transition-colors"
          >
            email me
          </a>
          <CopyEmail
            email={profile.email}
            className="flex items-center justify-center font-semibold hover:bg-muted transition-colors cursor-pointer"
          />
        </div>
      </section>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
