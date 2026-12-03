import * as React from "react";
import { Link } from "gatsby";

const Footer = ({ legacy = false }) => {
  const prefix = legacy ? "/" : "";
  return (
    <footer className={`footer section-pad${legacy ? " legacy-footer" : ""}`}>
      <div className="footer-top">
        <Link className="brand" to="/" aria-label="Kadirana home">
          <span className="brand-name">KADIRANA</span>
          <span className="brand-descriptor">CEYLON CINNAMON</span>
          <span className="brand-since">SINCE 1880</span>
        </Link>
        <p>
          True Ceylon cinnamon.
          <br />
          An extraordinary legacy.
        </p>
        <nav aria-label="Footer navigation">
          <a href={`${prefix}#collection`}>The collection</a>
          <a href={`${prefix}#ceylon`}>True Cinnamon</a>
          <Link to="/our-legacy/">Our Legacy</Link>
          <a href="mailto:info@kadirane.com">Get in touch</a>
        </nav>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        KADIRANA
      </div>
      <div className="footer-bottom">
        <p>
          © <span id="year">{new Date().getFullYear()}</span> Kadirana Ceylon Cinnamon. Since 1880.
        </p>
        <p>AN EIGHTEENTH-CENTURY LEGACY, RENEWED.</p>
        <div>
          <button data-dialog="privacy-dialog">Privacy</button>
          <button data-dialog="credits-dialog">Sources &amp; credits</button>
          <button id="motion-toggle" aria-pressed="false">
            Pause motion
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
