import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sidharth Sharma | Full Stack Developer Portfolio" },
      {
        name: "description",
        content:
          "Meet Sidharth Sharma, a BCA student building real-world web apps with React and learning the MERN stack.",
      },
      { property: "og:title", content: "Sidharth Sharma | Full Stack Developer Portfolio" },
      {
        property: "og:description",
        content:
          "A portfolio of web projects, skills, and opportunities from Sidharth Sharma, a BCA student and developer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <PortfolioPage />;
}
