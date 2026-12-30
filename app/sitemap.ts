import type { MetadataRoute } from "next";

const paths = ["", "/lineup", "/program", "/about", "/bands", "/partners", "/tickets"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => [
    { url: `https://www.antikotel.cz/cs${path}` },
    { url: `https://www.antikotel.cz/en${path}` },
  ]);
}