import * as React from "react";
import { useStaticQuery, graphql } from "gatsby";

/**
 * SEO tags for Gatsby's Head API: title, description, canonical URL,
 * Open Graph, Twitter cards, favicons and JSON-LD structured data.
 */
const Seo = ({
  title,
  description,
  pathname = "/",
  image,
  imageAlt,
  type = "website",
  noindex = false,
  keywords,
  bodyClassName,
  jsonLd = [],
  children,
}) => {
  const { site } = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          siteUrl
          image
          imageAlt
          email
          locale
        }
      }
    }
  `);
  const meta = site.siteMetadata;
  const url = `${meta.siteUrl}${pathname}`;
  const pageTitle = title || meta.title;
  const pageDescription = description || meta.description;
  const ogImage = `${meta.siteUrl}${image || meta.image}`;
  const ogImageAlt = imageAlt || meta.imageAlt;

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${meta.siteUrl}/#organization`,
    name: "Kadirana Ceylon Cinnamon",
    alternateName: ["KCC", "Kadirana"],
    url: `${meta.siteUrl}/`,
    logo: `${meta.siteUrl}/android-chrome-512x512.png`,
    image: ogImage,
    email: meta.email,
    description: meta.description,
    slogan: "True Ceylon cinnamon since 1880",
    areaServed: "Worldwide",
    contactPoint: {
      "@type": "ContactPoint",
      email: meta.email,
      contactType: "sales",
      availableLanguage: ["English"],
    },
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${meta.siteUrl}/#website`,
    url: `${meta.siteUrl}/`,
    name: meta.title,
    inLanguage: "en",
    publisher: { "@id": `${meta.siteUrl}/#organization` },
  };

  return (
    <>
      <html lang="en" />
      {bodyClassName && <body className={bodyClassName} />}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={
          noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"
        }
      />
      <meta name="author" content="Kadirana Ceylon Cinnamon" />
      <meta name="theme-color" content="#39251c" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:site_name" content={meta.title} />
      <meta property="og:locale" content={meta.locale} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:secure_url" content={ogImage} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Favicons */}
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
      <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="apple-mobile-web-app-title" content="Kadirana" />
      <meta name="application-name" content="Kadirana" />
      <meta name="format-detection" content="telephone=no" />

      {!noindex &&
        [organization, website, ...jsonLd].map((data, i) => (
          <script key={i} type="application/ld+json">
            {JSON.stringify(data)}
          </script>
        ))}
      {children}
    </>
  );
};

export default Seo;
