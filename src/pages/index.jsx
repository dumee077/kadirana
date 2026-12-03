import * as React from "react";
import Layout from "../components/Layout";
import Seo from "../components/Seo";
import HomeContent from "../components/HomeContent";
import ProductDialog from "../components/ProductDialog";

const IndexPage = () => (
  <Layout dialogs={<ProductDialog />}>
    <HomeContent />
  </Layout>
);

export default IndexPage;

const products = [
  ["Whole Quills", "Rolled true Ceylon cinnamon quills for tea, warm drinks, curries and fragrant rice.", "/assets/hero-cinnamon.webp"],
  ["Ground Cinnamon", "Finely ground true Ceylon cinnamon for baking, porridge, yoghurt and desserts.", "/assets/cinnamon-powder.webp"],
  ["Cinnamon Cuts", "Cut Ceylon cinnamon quills for infusions, simmered dishes and culinary blends.", "/assets/cinnamon-cuts.webp"],
];

export const Head = () => (
  <Seo
    title="Kadirana | Premium True Ceylon Cinnamon Since 1880"
    description="Premium true Ceylon cinnamon from Sri Lanka since 1880. Whole quills, ground cinnamon and cinnamon cuts from KCC, rooted in an eighteenth-century family legacy."
    keywords="Ceylon cinnamon, true cinnamon, Cinnamomum verum, Sri Lanka cinnamon, cinnamon quills, ground Ceylon cinnamon, cinnamon cuts, Kadirana, KCC, Kadirana since 1880, premium cinnamon, cinnamon supplier"
    pathname="/"
    jsonLd={[
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "The Kadirana Collection",
        itemListElement: products.map(([name, description, image], i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: `Kadirana ${name}`,
            description,
            image: `https://kadirana.com${image}`,
            brand: { "@type": "Brand", name: "Kadirana" },
            category: "Ceylon cinnamon",
          },
        })),
      },
    ]}
  >
    <link rel="preload" as="image" href="/assets/hero-cinnamon.webp" type="image/webp" />
  </Seo>
);
