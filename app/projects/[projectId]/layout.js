import { getProjectById } from "@/lib/getProjectById";

export async function generateMetadata({ params }) {
  const project = await getProjectById(params.projectId);
  const title = project?.title
    ? `${project.title} | Projekt VatroVisuals`
    : "Projekt | VatroVisuals";
  const description =
    project?.shortDescription ||
    "Projekt motion designu i identyfikacji wizualnej wykonany przez VatroVisuals.";

  return {
    title,
    description,
    alternates: {
      canonical: `/projects/${params.projectId}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: `/projects/${params.projectId}`,
      type: "article",
    },
  };
}

export default function ProjectLayout({ children }) {
  return children;
}
