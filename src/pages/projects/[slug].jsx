import ProjectLayout from "../../components/project-layout";
import { mdxComponents } from "../../components/mdx-components";
import { Seo } from "../../components/seo";
import { getProjects } from "../../lib/data";

import McRenderContent, { metadata as mcRenderMetadata } from "../../../private/projects/mcrender.mdx";
import SnagrContent, { metadata as snagrMetadata } from "../../../private/projects/snagr.mdx";
import RemoteUploadContent, {
  metadata as remoteUploadMetadata,
} from "../../../private/projects/remoteupload.mdx";
import UnboxdContent, { metadata as unboxdMetadata } from "../../../private/projects/unboxd.mdx";

const projectMap = {
  mcrender: { Content: McRenderContent, metadata: mcRenderMetadata },
  snagr: { Content: SnagrContent, metadata: snagrMetadata },
  remoteupload: { Content: RemoteUploadContent, metadata: remoteUploadMetadata },
  unboxd: { Content: UnboxdContent, metadata: unboxdMetadata },
};

export default async function ProjectPage({ slug }) {
  const project = projectMap[slug];
  const projects = await getProjects();

  if (!project) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 p-10 text-center">
        <title>Not found · Tejas Bhovad</title>
        <h1 className="text-display font-semibold">project not found</h1>
        <a href="/projects" className="font-semibold underline underline-offset-4">
          ← all projects
        </a>
      </div>
    );
  }

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const { Content, metadata } = project;
  const title = `${metadata.title} · Tejas Bhovad`;
  const image = metadata.coverImage ? metadata.coverImage.src : "/og.png";

  return (
    <>
      <Seo
        title={title}
        description={metadata.description}
        path={`/projects/${slug}`}
        image={image}
        type="article"
      />
      <ProjectLayout
        metadata={metadata}
        prev={prev}
        next={next}
      >
        <Content components={mdxComponents} />
      </ProjectLayout>
    </>
  );
}

export const getConfig = async () => {
  const projects = await getProjects();

  return {
    render: "static",
    staticPaths: projects.map((project) => project.slug),
  };
};
