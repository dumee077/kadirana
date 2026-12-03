import * as React from "react";
import { Link } from "gatsby";

const HomeContent = () => (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div
          className="hero-image"
          role="img"
          aria-label="Ceylon cinnamon quills and green leaves in warm sunlight"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-enter">THE ART OF TRUE CEYLON CINNAMON
            <span className="hero-since">
              <span className="hero-since-dot"> · </span>SINCE 1880
            </span>
          </p>
          <h1 id="hero-title" className="hero-enter">
            True cinnamon.
            <br />
            <em>Beyond ordinary.</em>
          </h1>
          <p className="hero-description hero-enter">
            An eighteenth-century family cinnamon legacy,
            <br className="desktop-only" /> renewed for the world’s most discerning tables.
          </p>
          <a href="#collection" className="button button-cream hero-enter">
            Explore the collection
          </a>
        </div>
        <div className="hero-bottom">
          <span>CEYLON CINNAMON. EXTRAORDINARY BY NATURE.</span>
          <span className="scroll-cue">
            <span />
            SCROLL TO DISCOVER
          </span>
        </div>
        <div className="hero-seal" aria-label="KCC, Kadirana Ceylon Cinnamon">
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              <path id="seal-circle" d="M 80,80 m -61,0 a 61,61 0 1,1 122,0 a 61,61 0 1,1 -122,0" />
            </defs>
            <circle cx="80" cy="80" r="77" />
            <circle cx="80" cy="80" r="48" />
            <text>
              <textPath href="#seal-circle" textLength="378">
                KADIRANA CEYLON CINNAMON · SINCE 1880 ·{" "}
              </textPath>
            </text>
          </svg>
          <span>KCC</span>
        </div>
      </section>
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>TRUE CEYLON CINNAMON</span>
          <i>✳︎</i>
          <span>SINCE 1880</span>
          <i>✳︎</i>
          <span>AN EIGHTEENTH-CENTURY FAMILY LEGACY</span>
          <i>✳︎</i>
          <span>THE PURSUIT OF THE EXCEPTIONAL</span>
          <i>✳︎</i>
          <span>TRUE CEYLON CINNAMON</span>
          <i>✳︎</i>
          <span>SINCE 1880</span>
          <i>✳︎</i>
          <span>AN EIGHTEENTH-CENTURY FAMILY LEGACY</span>
          <i>✳︎</i>
          <span>THE PURSUIT OF THE EXCEPTIONAL</span>
          <i>✳︎</i>
        </div>
      </div>
      <section className="introduction section-pad" aria-labelledby="intro-title">
        <p className="eyebrow reveal">THE KADIRANA POINT OF VIEW</p>
        <div className="intro-grid">
          <h2 id="intro-title" className="reveal">
            The highest expression
            <br />
            of <em>Ceylon.</em>
          </h2>
          <div className="intro-copy reveal">
            <p>
              KCC exists for one purpose: to bring true Ceylon cinnamon to its highest expression.
            </p>
            <p>
              Our ambition is to establish Kadirana as the world’s most premium cinnamon house,
              defined by origin, craft and a family legacy carried forward.
            </p>
            <a href="#ceylon" className="text-link">
              Get to know Ceylon cinnamon
            </a>
          </div>
        </div>
      </section>
      <section
        className="collection section-pad"
        id="collection"
        aria-labelledby="collection-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow reveal">THE KADIRANA COLLECTION</p>
            <h2 id="collection-title" className="reveal">
              A study in <em>distinction.</em>
            </h2>
          </div>
          <p className="section-note reveal">
            Three considered expressions.
            <br />
            One remarkable origin.
          </p>
        </div>
        <div className="collection-toolbar">
          <div className="filter-group" role="group" aria-label="Filter cinnamon by use">
            <button className="filter active" data-filter="all" aria-pressed="true">
              All forms
            </button>
            <button className="filter" data-filter="infuse" aria-pressed="false">
              For infusing
            </button>
            <button className="filter" data-filter="bake" aria-pressed="false">
              For baking
            </button>
          </div>
          <span id="product-count" aria-live="polite">
            3 forms to explore
          </span>
        </div>
        <div className="product-grid">
          <article className="product-card reveal" data-category="infuse">
            <button
              className="product-image product-quills"
              data-product="quills"
              aria-label="Discover Whole Quills"
            >
              <img
                src="/assets/hero-cinnamon.webp"
                alt="Delicate golden Ceylon cinnamon quills"
                loading="lazy"
              />
              <span className="product-tag">THE SIGNATURE EXPRESSION</span>
              <span className="image-action">Discover</span>
            </button>
            <div className="product-meta">
              <div>
                <h3>Whole Quills</h3>
                <p>Delicate layers. Distinctive character.</p>
              </div>
              <button
                className="product-plus"
                data-product="quills"
                aria-label="View Whole Quills details"
              >
                +
              </button>
            </div>
            <p className="product-use">INFUSE · SIMMER · SLOW COOK</p>
          </article>
          <article className="product-card reveal" data-category="bake">
            <button
              className="product-image"
              data-product="ground"
              aria-label="Discover Ground Cinnamon"
            >
              <img
                src="/assets/cinnamon-powder.webp"
                alt="Finely ground cinnamon in a ceramic bowl"
                loading="lazy"
              />
              <span className="product-tag">THE CULINARY EXPRESSION</span>
              <span className="image-action">Discover</span>
            </button>
            <div className="product-meta">
              <div>
                <h3>Ground Cinnamon</h3>
                <p>A refined form for the culinary arts.</p>
              </div>
              <button
                className="product-plus"
                data-product="ground"
                aria-label="View Ground Cinnamon details"
              >
                +
              </button>
            </div>
            <p className="product-use">BAKE · BLEND · SPRINKLE</p>
          </article>
          <article className="product-card reveal" data-category="infuse">
            <button
              className="product-image"
              data-product="cuts"
              aria-label="Discover Cinnamon Cuts"
            >
              <img
                src="/assets/cinnamon-cuts.webp"
                alt="Short pieces of layered Ceylon cinnamon quills"
                loading="lazy"
              />
              <span className="product-tag">THE INFUSION EXPRESSION</span>
              <span className="image-action">Discover</span>
            </button>
            <div className="product-meta">
              <div>
                <h3>Cinnamon Cuts</h3>
                <p>A considered form for fragrant infusions.</p>
              </div>
              <button
                className="product-plus"
                data-product="cuts"
                aria-label="View Cinnamon Cuts details"
              >
                +
              </button>
            </div>
            <p className="product-use">STEEP · BREW · CREATE</p>
          </article>
        </div>
        <p className="availability-note">
          Explore the collection with us.{" "}
          <button className="text-link" data-enquire="Product availability">
            Ask about grades, pack sizes and availability.
          </button>
        </p>
      </section>
      <section className="origin" id="ceylon" aria-labelledby="origin-title">
        <div className="origin-photo">
          <img
            src="/assets/sri-lanka-cinnamon-grove.jpg"
            alt="Ceylon cinnamon trees growing in Sri Lanka’s Southern Province"
            loading="lazy"
          />
          <div className="origin-photo-shade" />
          <div className="origin-location">
            <span className="eyebrow">THE HOME OF TRUE CINNAMON</span>
            <span className="origin-word">Ceylon.</span>
            <span>SRI LANKA · INDIAN OCEAN</span>
          </div>
          <a
            className="photo-credit"
            href="https://commons.wikimedia.org/wiki/File:Sri_Lanka-Cinnamomum_verum_(1).jpg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Photograph: Ji-Elle / Wikimedia Commons
          </a>
        </div>
        <div className="origin-content">
          <p className="eyebrow reveal">TRUE CINNAMON. DISTINCTLY CEYLON.</p>
          <h2 id="origin-title" className="reveal">
            One island.
            <br />A remarkable <em>spice.</em>
          </h2>
          <p className="origin-intro reveal">
            Ceylon cinnamon is <i>Cinnamomum verum</i>, a species native to Sri Lanka. Its gentle
            sweetness and delicate aroma open up a different world of flavour.
          </p>
          <div className="tab-list" role="tablist" aria-label="Discover Ceylon cinnamon">
            <button
              id="origin-tab-tree"
              role="tab"
              aria-selected="true"
              aria-controls="origin-panel"
              data-origin="tree"
            >
              The tree
            </button>
            <button
              id="origin-tab-craft"
              role="tab"
              aria-selected="false"
              aria-controls="origin-panel"
              tabIndex="-1"
              data-origin="craft"
            >
              The craft
            </button>
            <button
              id="origin-tab-character"
              role="tab"
              aria-selected="false"
              aria-controls="origin-panel"
              tabIndex="-1"
              data-origin="character"
            >
              The character
            </button>
          </div>
          <div
            id="origin-panel"
            className="origin-panel"
            role="tabpanel"
            aria-labelledby="origin-tab-tree"
            tabIndex="0"
          >
            <h3>Extraordinary, from the inside.</h3>
            <p>
              It begins with the fragrant inner bark of the cinnamon tree. From tropical green
              leaves to golden quills, nature gives this spice its unmistakable identity.
            </p>
          </div>
          <a className="text-link text-link-light" href="#rituals">
            Explore the art of cinnamon
          </a>
        </div>
      </section>
      <section className="rituals section-pad" id="rituals" aria-labelledby="rituals-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow reveal">THE ART OF CINNAMON</p>
            <h2 id="rituals-title" className="reveal">
              A ritual, <em>made exceptional.</em>
            </h2>
          </div>
          <p className="section-note reveal">
            In the cup. At the table.
            <br />
            In the details that make a moment.
          </p>
        </div>
        <div className="ritual-grid">
          <div className="ritual-photo">
            <img
              id="ritual-image"
              src="/assets/ritual-tea.webp"
              alt="A glass of amber cinnamon tea in warm afternoon light"
              loading="lazy"
            />
            <span className="ritual-photo-caption" id="ritual-caption">
              A SLOWER KIND OF MORNING.
            </span>
          </div>
          <div className="ritual-editorial">
            <div
              className="ritual-options"
              role="tablist"
              aria-label="Cinnamon serving inspiration"
            >
              <button
                id="ritual-tab-morning"
                className="active"
                role="tab"
                aria-selected="true"
                aria-controls="ritual-panel"
                data-ritual="morning"
              >
                The morning ritual
              </button>
              <button
                id="ritual-tab-kitchen"
                role="tab"
                aria-selected="false"
                aria-controls="ritual-panel"
                tabIndex="-1"
                data-ritual="kitchen"
              >
                The slow kitchen
              </button>
              <button
                id="ritual-tab-sweet"
                role="tab"
                aria-selected="false"
                aria-controls="ritual-panel"
                tabIndex="-1"
                data-ritual="sweet"
              >
                Something sweet
              </button>
            </div>
            <div
              className="ritual-story"
              id="ritual-panel"
              role="tabpanel"
              aria-labelledby="ritual-tab-morning"
              tabIndex="0"
            >
              <p className="eyebrow" id="ritual-kicker">
                STEEP. SIP. TAKE YOUR TIME.
              </p>
              <h3 id="ritual-heading">A softer start.</h3>
              <p id="ritual-copy">
                Let a cinnamon quill steep in your favourite tea, or gently warm it with milk. A
                fragrant pause before the day begins.
              </p>
              <p className="ritual-pairing" id="ritual-pairing">
                YOUR COMPANION: WHOLE QUILLS
              </p>
              <button className="text-link" id="ritual-discover" data-product="quills">
                Explore whole quills
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="heritage section-pad" id="story" aria-labelledby="story-title">
        <div className="heritage-mark" aria-hidden="true">
          <span>KCC</span>
          <span>
            KADIRANA
            <br />
            CEYLON CINNAMON
            <br />
            SINCE 1880
          </span>
          <svg viewBox="0 0 200 80">
            <path d="M15 60C45 20 95 75 165 15M72 50C50 17 30 28 32 43C38 58 58 55 72 50ZM112 39C98 5 74 9 77 26C83 42 98 43 112 39ZM135 30C153 53 180 45 174 33C168 22 149 25 135 30" />
          </svg>
        </div>
        <div className="heritage-copy">
          <p className="eyebrow reveal">A FAMILY LEGACY SINCE THE EIGHTEENTH CENTURY</p>
          <h2 id="story-title" className="reveal">
            The same legacy.
            <br />A new <em>world.</em>
          </h2>
          <p className="reveal">
            The Rajapakse family’s relationship with Ceylon cinnamon reaches back to the island’s
            cinnamon administration in the Dutch period. By the nineteenth century, that connection
            was part of an international cinnamon story, with the S.D.A.R. Kadirane export brand
            documented in 1907.
          </p>
          <p className="reveal">
            Today, the family business is being renewed in partnership with the family’s last living
            descendant. KCC carries that legacy into the modern world, with an uncompromising vision
            for the future of true Ceylon cinnamon.
          </p>
          <Link className="text-link reveal" to="/our-legacy/">
            Discover our living legacy
          </Link>
        </div>
      </section>
      <section className="trade section-pad" id="trade" aria-labelledby="trade-title">
        <div className="trade-header">
          <p className="eyebrow reveal">FOR THOSE WHO RECOGNISE THE EXCEPTIONAL</p>
          <span className="trade-label">SPECIALIST RETAIL · FINE DINING · GLOBAL PARTNERSHIPS</span>
        </div>
        <div className="trade-grid">
          <h2 id="trade-title" className="reveal">
            A shared appreciation
            <br />
            for the <em>extraordinary.</em>
          </h2>
          <div className="trade-copy reveal">
            <p>
              From specialist retailers and fine-dining kitchens to international distribution
              partners. KCC welcomes conversations built around provenance, presentation and
              enduring value.
            </p>
            <button className="button button-cream" data-enquire="Trade partnership">
              Discuss a partnership
            </button>
            <a className="trade-email" href="mailto:info@kadirane.com">
              info@kadirane.com
            </a>
          </div>
        </div>
      </section>
    </main>
);

export default HomeContent;
