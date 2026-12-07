import "../styles.css";
import Navbar from "../components/navbar";
import { Footer } from "../components/footer";
import { TriCol } from "../components/tricol";
import { getProfile, SITE_URL } from "../lib/data";
import { PERSON_ID, WEBSITE_ID } from "../components/seo";

export default async function RootLayout({ children }) {
  const profile = await getProfile();

  // Site-wide identity, referenced by @id from page-level JSON-LD.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: profile.name,
        url: SITE_URL,
        image: `${SITE_URL}/icon-512.png`,
        email: `mailto:${profile.email}`,
        jobTitle: "Full-stack software engineer",
        description: profile.bio,
        address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
        alumniOf: { "@type": "CollegeOrUniversity", name: profile.education.school },
        knowsAbout: profile.skills.flatMap((g) => g.items),
        sameAs: profile.links.filter((l) => l.url.startsWith("http")).map((l) => l.url),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: "Tejas Bhovad",
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground antialiased">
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
