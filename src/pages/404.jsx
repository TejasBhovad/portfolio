import { Link } from "waku";
import { Seo } from "../components/seo";
import { PageHeader, CellBar } from "../components/section";

export default async function NotFoundPage() {
  return (
    <>
      <Seo title="Not found · Tejas Bhovad" description="This page does not exist." path="/404" noindex />
      <PageHeader title="page not found">
        Nothing lives at this address. Try the{" "}
        <Link to="/projects" className="text-ink underline underline-offset-4 decoration-ink-faint hover:decoration-ink">
          projects
        </Link>{" "}
        or head home.
      </PageHeader>
      <div className="flex-1" />
      <CellBar
        items={[
          { label: "home", to: "/" },
          { label: "projects", to: "/projects" },
          { label: "resume", to: "/resume" },
        ]}
      />
    </>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
