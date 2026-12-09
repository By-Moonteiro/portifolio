import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Syne } from "next/font/google";
import "@/app/globals.css";
import StarField from "@/components/layout/StarField";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getPathname, routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const typedLocale = locale as (typeof routing.locales)[number];
  const homePath = getPathname({ locale: typedLocale, href: "/" });

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `Moonteiro | ${t("role")}`,
      template: "%s | Moonteiro",
    },
    description: t("description"),
    alternates: {
      canonical: homePath,
      languages: {
        pt: getPathname({ locale: "pt", href: "/" }),
        en: getPathname({ locale: "en", href: "/" }),
        "x-default": getPathname({ locale: "pt", href: "/" }),
      },
    },
    openGraph: {
      type: "website",
      url: homePath,
      siteName: "Moonteiro",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      title: `Moonteiro | ${t("role")}`,
      description: t("description"),
      images: [{ url: "/preview/cover.png", width: 1878, height: 909 }],
    },
    twitter: { card: "summary_large_image" },
    verification: { google: "WWalqW_HEzZYOkyQQpoTmjfwLTYXKmKC5iLHSD2FJMA" },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "pt" | "en")) {
    notFound();
  }
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${geistMono.variable}  h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                  name: "Moonteiro",
                  alternateName: [
                    "Wagner Moonteiro",
                    "Wagner L. Monteiro",
                    "Wagner Monteiro",
                  ],
                  jobTitle: "Backend & Full Stack Developer",
                  url: SITE_URL,
                  sameAs: [
                    "https://github.com/By-Moonteiro",
                    "https://www.linkedin.com/in/moonteiro/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: "Moonteiro",
                  url: `${SITE_URL}/`,
                  publisher: {
                    "@id": `${SITE_URL}/#person`,
                  },
                },
              ],
            }),
          }}
        />

        <NextIntlClientProvider messages={messages}>
          <StarField />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
