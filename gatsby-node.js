/**
 * Writes /sitemap.xml after every build from the pages Gatsby created.
 */
const fs = require("fs");
const path = require("path");

const pageMeta = {
  "/": { changefreq: "weekly", priority: "1.0", images: ["/og-image.jpg", "/assets/hero-cinnamon.webp", "/assets/cinnamon-powder.webp", "/assets/cinnamon-cuts.webp", "/assets/ritual-tea.webp", "/assets/sri-lanka-cinnamon-grove.jpg"] },
  "/our-legacy/": { changefreq: "monthly", priority: "0.8", images: ["/assets/archive-1886.webp", "/assets/archive-1907.webp"] },
};

exports.onPostBuild = async ({ graphql, reporter }) => {
  const { data } = await graphql(`
    {
      site { siteMetadata { siteUrl } }
      allSitePage { nodes { path } }
    }
  `);
  const siteUrl = data.site.siteMetadata.siteUrl.replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);
  const pages = data.allSitePage.nodes
    .map((n) => n.path)
    .filter((p) => !/404/.test(p))
    .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

  const urls = pages
    .map((p) => {
      const meta = pageMeta[p] || { changefreq: "monthly", priority: "0.5", images: [] };
      const images = meta.images
        .map((img) => `\n    <image:image><image:loc>${siteUrl}${img}</image:loc></image:image>`)
        .join("");
      return `  <url>\n    <loc>${siteUrl}${p}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${meta.changefreq}</changefreq>\n    <priority>${meta.priority}</priority>${images}\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(__dirname, "public", "sitemap.xml"), xml);
  reporter.info(`sitemap.xml written with ${pages.length} URLs`);
};
