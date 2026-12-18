import { createFileRoute } from "@tanstack/react-router";

import Portfolio from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aayushi Malik | AI & ML Student | Full Stack Developer" },
      {
        name: "description",
        content:
          "Explore the portfolio of Aayushi Malik, an AI & ML student, web developer, freelancer and technology enthusiast.",
      },
      { property: "og:title", content: "Aayushi Malik | AI & ML Student | Full Stack Developer" },
      {
        property: "og:description",
        content:
          "Explore the portfolio of Aayushi Malik, an AI & ML student, web developer, freelancer and technology enthusiast.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});