export const metadata = {
  title: "Projekty motion design i identyfikacji wizualnej | VatroVisuals",
  description:
    "Zobacz projekty motion designu, 3D, brandingu i animacji wykonane przez Piotra Donieka — VatroVisuals.",
  alternates: {
    canonical: "/projects",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Projekty VatroVisuals",
    description:
      "Motion design, animacja 3D, identyfikacja wizualna i projekty graficzne.",
    url: "/projects",
    type: "website",
  },
};

export default function ProjectsLayout({ children }) {
  return children;
}
