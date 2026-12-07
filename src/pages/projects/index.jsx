import { Link } from "waku";
import { ProjectGrid } from "../../components/project-card";
import { Seo } from "../../components/seo";
import { getProjects } from "../../lib/data";

export default async function ProjectsPage() {
  const projects = await getProjects();
  const description = "Products I've designed, built and shipped, from a 40K-user 3D renderer to revenue recovery for Polar stores.";

  return (
    <>
      <Seo title="Projects · Tejas Bhovad" description={description} path="/projects" />

      <section className="w-full border-b-2 border-muted p-4 sm:p-6 flex flex-col gap-2">
        <Link
          to="/"
          className="w-fit text-sm text-primary/50 hover:text-primary transition-colors animate-fade-in"
        >
          ← home
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight animate-slide-up-1">projects</h1>
        <p className="text-[15px] sm:text-base text-primary/70 text-pretty animate-slide-up-1">{description}</p>
      </section>

      <div className="animate-slide-up-3">
        <ProjectGrid projects={projects} eagerFirst />
      </div>
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
