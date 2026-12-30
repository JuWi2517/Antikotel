import type { NextConfig } from "next";

const oldPages = {
  line_up: "/cs/lineup",
  o_festivalu: "/cs/about",
  pro_kapely: "/cs/bands",
  galerie: "/cs/about",
  kontakty: "/cs/about",
  lounsky_kapelog: "https://www.lounsky-kapelog.cz/",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["192.168.*.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  
  redirects: async () => [
  ...Object.entries(oldPages).map(([page, destination]) => ({
    source: "/:index(index.php)?",
    has: [{ type: "query" as const, key: "s", value: page }],
    destination,
    permanent: true,
  })),
  { source: "/:index(index.php)?", destination: "/cs", permanent: true },
],
};


export default nextConfig;
