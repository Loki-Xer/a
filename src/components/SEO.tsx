import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  name?: string;
  type?: string;
  image?: string;
  url?: string;
  keywords?: string[];
  author?: string;
  locale?: string;
  siteName?: string;
  twitterCard?: "summary" | "summary_large_image" | "app" | "player";
  twitterSite?: string;
  twitterCreator?: string;
  ogType?:
    | "website"
    | "article"
    | "profile"
    | "book"
    | "music"
    | "video"
    | "product";
}

const DEFAULT_SEO = {
  title: "EduTrack - School Management System",
  description:
    "A comprehensive school management system for tracking attendance, managing departments, classes, teachers, and students. Features include real-time attendance tracking, timetables, and detailed reports.",
  name: "EduTrack",
  type: "website",
  keywords: [
    "school management",
    "education",
    "attendance",
    "student management",
    "teacher management",
    "timetable",
  ],
  author: "EduTrack Team",
  locale: "en_US",
  siteName: "EduTrack",
  twitterCard: "summary_large_image" as const,
  twitterSite: "@edutrack",
  twitterCreator: "@edutrack",
  ogType: "website" as const,
};

export function SEO({
  title,
  description = DEFAULT_SEO.description,
  image = "/og-image.png",
  url,
  keywords = DEFAULT_SEO.keywords,
  author = DEFAULT_SEO.author,
  locale = DEFAULT_SEO.locale,
  siteName = DEFAULT_SEO.siteName,
  twitterCard = DEFAULT_SEO.twitterCard,
  twitterSite = DEFAULT_SEO.twitterSite,
  twitterCreator = DEFAULT_SEO.twitterCreator,
  ogType = DEFAULT_SEO.ogType,
}: SEOProps) {
  const pageTitle = title
    ? `${title} | ${DEFAULT_SEO.title}`
    : DEFAULT_SEO.title;
  const currentUrl =
    url || (typeof window !== "undefined" ? window.location.href : "");
  const imageUrl = image?.startsWith("http")
    ? image
    : typeof window !== "undefined"
      ? `${window.location.origin}${image}`
      : image;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(", ")} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={currentUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content={locale} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:url" content={currentUrl} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {twitterSite && <meta name="twitter:site" content={twitterSite} />}
      {twitterCreator && (
        <meta name="twitter:creator" content={twitterCreator} />
      )}

      {/* Additional SEO Tags */}
      <meta name="theme-color" content="#0ea5e9" />
      <meta name="msapplication-TileColor" content="#0ea5e9" />

      {/* Structured Data - Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: siteName,
          url: currentUrl,
          logo: imageUrl,
          description: description,
          sameAs: [`https://twitter.com/${twitterSite?.replace("@", "")}`],
        })}
      </script>

      {/* Structured Data - WebSite */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteName,
          url: currentUrl,
          potentialAction: {
            "@type": "SearchAction",
            target: {
              "@type": "EntryPoint",
              urlTemplate: `${currentUrl}?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
          },
        })}
      </script>
    </Helmet>
  );
}

export default SEO;
