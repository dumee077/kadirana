import * as React from "react";
import { Link } from "gatsby";

const sections = [
  ["collection", "The collection"],
  ["ceylon", "True Cinnamon"],
  ["rituals", "Rituals"],
];

const NavLinks = ({ legacy }) => (
  <>
    {sections.map(([id, label]) => (
      <a key={id} href={legacy ? `/#${id}` : `#${id}`}>
        {label}
      </a>
    ))}
    <Link to="/our-legacy/" aria-current={legacy ? "page" : undefined}>
      Our Legacy
    </Link>
  </>
);

const Header = ({ legacy = false }) => (
  <>
    <div className="announcement">
      <span>TRUE CEYLON CINNAMON SINCE 1880.</span>
      <span>AN 18TH-CENTURY LEGACY, RENEWED.</span>
    </div>
    <header className="header" id="header">
      <Link to="/" className="brand" aria-label="Kadirana home">
        <span className="brand-name">KADIRANA</span>
        <span className="brand-descriptor">CEYLON CINNAMON</span>
        <span className="brand-since">SINCE 1880</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <NavLinks legacy={legacy} />
      </nav>
      <div className="header-actions">
        <button className="button button-dark header-enquiry" data-enquire="Trade partnership">
          Trade enquiries
        </button>
        <button
          className="menu-toggle"
          aria-controls="mobile-menu"
          aria-expanded="false"
          aria-label="Open navigation"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
    <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" hidden>
      <NavLinks legacy={legacy} />
      <button data-enquire="Trade partnership" className="button button-dark">
        Trade enquiries
      </button>
    </nav>
  </>
);

export default Header;
