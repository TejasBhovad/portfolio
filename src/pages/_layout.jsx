import "../styles.css";
import Navbar from "../components/navbar";
import { Footer } from "../components/footer";
import { TriCol } from "../components/tricol";
import { getProfile, SITE_URL } from "../lib/data";

export default async function RootLayout({ children }) {
  const profile = await getProfile();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    jobTitle: "Full-stack software engineer",
    address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
    alumniOf: profile.education.school,
    sameAs: profile.links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground antialiased">
      <link rel="icon" type="image/png" href="/images/favicon.png" />
      <link rel="apple-touch-icon" href="/images/favicon.png" />
      <meta property="og:site_name" content="Tejas Bhovad" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@tejas_bhovad" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:px-3 focus:py-2 focus:border-2 focus:border-muted font-semibold"
      >
        skip to content
      </a>

      <div className="no-print">
        <TriCol />
      </div>

      <div className="flex-1 w-full flex">
        <div className="flex-1 min-w-3 no-print" aria-hidden="true" />
        <main className="w-full max-w-3xl flex flex-col min-w-0">
          <Navbar />
          <div
            id="content"
            className="flex-1 flex flex-col bg-background border-2 border-muted print-plain"
          >
            {children}
            <Footer links={profile.links} />
          </div>
        </main>
        <div className="flex-1 min-w-3 no-print" aria-hidden="true" />
      </div>

      <div className="no-print">
        <TriCol edge="bottom" />
      </div>
    </div>
  );
}

export const getConfig = async () => {
  return {
    render: "static",
  };
};
