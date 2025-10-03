import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    {
      url: "https://aispg.owlmate.my.id/",
      lastModified: new Date(),
    },
  ];
}
