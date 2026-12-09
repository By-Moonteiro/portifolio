import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects/ecommerce", "/projects/bookshelf"] as const;

  return (["pt", "en"] as const).flatMap((locale) =>
    paths.map((path) => ({
      url: new URL(getPathname({ locale, href: path }), SITE_URL).toString(),
      alternates: {
        languages: {
          pt: new URL(getPathname({ locale: "pt", href: path }), SITE_URL).toString(),
          en: new URL(getPathname({ locale: "en", href: path }), SITE_URL).toString(),
        },
      },
    })),
  );
}
