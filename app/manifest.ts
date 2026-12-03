import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Centinela Digital",
    short_name: "Centinela",
    description: "Reportes confidenciales, seguimiento y orientación.",
    lang: "es-MX",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f8fcfd",
    theme_color: "#ffffff",
    icons: [192, 512].map((size) => ({
      src: `/brand/app-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
      purpose: "any",
    })),
  };
}
