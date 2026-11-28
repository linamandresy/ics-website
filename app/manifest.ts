import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ICS — IT Consulting Services",
    short_name: "ICS",
    description:
      "Canadian technology consulting, powered by engineering talent in Madagascar.",
    start_url: "/en",
    display: "browser",
    background_color: "#F4F6F4",
    theme_color: "#0B0D0C",
    lang: "en-CA",
    icons: [
      {
        src: "/brand/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
