import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/portfolio";

const SITE_URL = "https://sidharthsharma.vercel.app";
const SITE_NAME = "Sidharth Sharma";
const SITE_ALTERNATE_NAME = "Sidharth.dev";
const PHOTO_URL = `${SITE_URL}/profile.webp`;
const DESCRIPTION =
  "Meet Sidharth Sharma, a BCA student building real-world web apps with React and learning the MERN stack.";

// WebSite (site name) + Person structured data. Every value mirrors content already visible on the page.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      // Preferred site name for Google Search, plus an alternate. Keep in sync with og:site_name in __root.tsx.
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sidharth Sharma",
      url: `${SITE_URL}/`,
      image: PHOTO_URL,
      description: DESCRIPTION,
      jobTitle: "Full Stack Developer",
      address: { "@type": "PostalAddress", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      knowsAbout: ["React", "Node.js", "Express", "MongoDB", "Supabase", "Tailwind CSS"],
      sameAs: [
        "https://github.com/urfavsidhu",
        "https://www.linkedin.com/in/sidharth-sharma-043257433",
        "https://www.youtube.com/@ExploitMetrix",
        "https://x.com/Sidhart46362858",
        "https://instagram.com/urfav_sidhuu",
      ],
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sidharth Sharma | Full Stack Developer Portfolio" },
      {
        name: "description",
        content: DESCRIPTION,
      },
      { property: "og:title", content: "Sidharth Sharma | Full Stack Developer Portfolio" },
      {
        property: "og:description",
        content:
          "A portfolio of web projects, skills, and opportunities from Sidharth Sharma, a BCA student and developer.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: PHOTO_URL },
      { property: "og:image:width", content: "720" },
      { property: "og:image:height", content: "960" },
      { property: "og:image:alt", content: "Portrait of Sidharth Sharma" },
      // The preview image is a portrait cut-out, so the compact card fits it better than the wide one.
      { name: "twitter:card", content: "summary" },
      { name: "twitter:image", content: PHOTO_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: Index,
});

function Index() {
  return <PortfolioPage />;
}
