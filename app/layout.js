import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  metadataBase: new URL("https://vatro-visuals.vercel.app"),
  title: "Piotr Doniek | Motion Designer i Grafik - VatroVisuals",
  description:
    "Portfolio Piotra Donieka: motion design, animacje 3D, identyfikacja wizualna i grafika. Zobacz wybrane projekty VatroVisuals.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "Piotr Doniek",
    "VatroVisuals",
    "motion design",
    "motion designer",
    "animacja 3D",
    "identyfikacja wizualna",
    "grafika komputerowa",
  ],
  authors: [{ name: "Piotr Doniek", url: "https://vatro-visuals.vercel.app/" }],
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "VatroVisuals",
    title: "Piotr Doniek | Motion Designer i Grafik - VatroVisuals",
    description:
      "Portfolio Piotra Donieka: motion design, animacje 3D, identyfikacja wizualna i grafika.",
  },
  twitter: {
    card: "summary",
    title: "Piotr Doniek | Motion Designer i Grafik - VatroVisuals",
    description:
      "Portfolio Piotra Donieka: motion design, animacje 3D, identyfikacja wizualna i grafika.",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/vatro_visuals_website_icon.png?v=4",
  },
  verification: {
    google: "LsbL9cyV3LVsVU9It50Ln-X0OrVnTOw_e6MCoM4mAkw",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-font`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Piotr Doniek",
              alternateName: "VatroVisuals",
              url: "https://vatro-visuals.vercel.app/",
              jobTitle: "Motion Designer i Grafik",
              description:
                "Motion design, animacje 3D, identyfikacja wizualna i grafika.",
              sameAs: ["https://www.instagram.com/vatro_visuals/"],
            }),
          }}
        />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
