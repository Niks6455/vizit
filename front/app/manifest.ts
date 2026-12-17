import type { MetadataRoute } from "next";
import { person, site } from "@/lib/content";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name} — ${person.role}`,
    short_name: person.firstName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0F0E0C",
    theme_color: "#0F0E0C",
    icons: [{ src: "/favicon.png", sizes: "any", type: "image/png" }],
  };
}
