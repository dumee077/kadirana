import * as React from "react";
import Layout from "../components/Layout";
import Seo from "../components/Seo";
import LegacyContent from "../components/LegacyContent";
import ArchiveDialog from "../components/ArchiveDialog";
import { initLegacy } from "../scripts/legacy";

const LegacyPage = () => (
  <Layout legacy dialogs={<ArchiveDialog />} init={initLegacy}>
    <LegacyContent />
  </Layout>
);

export default LegacyPage;

export const Head = () => (
  <Seo
    title="Our Legacy | Kadirana Ceylon Cinnamon Since 1880"
    description="The Rajapakse family’s Ceylon cinnamon heritage: eighteenth-century roots, international exhibitions, the S.D.A.R. Kadirane export brand since 1880 and KCC today."
    keywords="Kadirana history, Rajapakse family, Ceylon cinnamon heritage, S.D.A.R. Kadirane, Kadirana cinnamon, Sri Lanka cinnamon history, KCC legacy"
    pathname="/our-legacy/"
    type="article"
    bodyClassName="legacy-page"
    jsonLd={[
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Kadirana", item: "https://kadirana.com/" },
          { "@type": "ListItem", position: 2, name: "Our Legacy", item: "https://kadirana.com/our-legacy/" },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "A legacy worth carrying forward: the Kadirana Ceylon cinnamon story",
        description:
          "The Rajapakse family’s Ceylon cinnamon heritage, from eighteenth-century Ceylon to the S.D.A.R. Kadirane export brand and KCC today.",
        image: ["https://kadirana.com/og-image.jpg", "https://kadirana.com/assets/archive-1907.webp"],
        mainEntityOfPage: "https://kadirana.com/our-legacy/",
        author: { "@id": "https://kadirana.com/#organization" },
        publisher: { "@id": "https://kadirana.com/#organization" },
        inLanguage: "en",
      },
    ]}
  >
    <link rel="preload" as="image" href="/assets/hero-cinnamon.webp" type="image/webp" />
  </Seo>
);
