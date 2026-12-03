import * as React from "react";
import { Link } from "gatsby";
import Layout from "../components/Layout";
import Seo from "../components/Seo";

const NotFoundPage = () => (
  <Layout legacy>
    <main id="main">
      <section className="introduction section-pad" aria-labelledby="nf-title" style={{ minHeight: "55vh" }}>
        <p className="eyebrow">PAGE NOT FOUND</p>
        <div className="intro-grid">
          <h2 id="nf-title">
            This page has
            <br />
            <em>drifted away.</em>
          </h2>
          <div className="intro-copy">
            <p>The page you are looking for does not exist or has moved.</p>
            <Link to="/" className="text-link">
              Return to Kadirana
            </Link>
          </div>
        </div>
      </section>
    </main>
  </Layout>
);

export default NotFoundPage;

export const Head = () => (
  <Seo
    title="Page not found | Kadirana Ceylon Cinnamon"
    description="The page you are looking for could not be found. Return to Kadirana Ceylon Cinnamon."
    pathname="/404/"
    noindex
  />
);
