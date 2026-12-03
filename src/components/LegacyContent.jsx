import * as React from "react";

const LegacyContent = () => (
    <main id="main" className="legacy-main">
      <section className="legacy-hero" aria-labelledby="legacy-title">
        <div className="legacy-hero-image" aria-hidden="true" />
        <div className="legacy-hero-overlay" />
        <div className="legacy-hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href="/">Kadirana</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Legacy</span>
          </nav>
          <p className="eyebrow hero-enter">
            A FAMILY CINNAMON HERITAGE SINCE THE EIGHTEENTH CENTURY
          </p>
          <h1 id="legacy-title" className="hero-enter">
            A legacy worth
            <br />
            <em>carrying forward.</em>
          </h1>
          <p className="legacy-hero-intro hero-enter">
            The Rajapakse family’s cinnamon story.
            <br /> From eighteenth-century Ceylon to the world of KCC.
          </p>
          <a href="#roots" className="button button-cream hero-enter">
            Discover our history
          </a>
        </div>
        <div className="legacy-hero-foot">
          <span>CEYLON · KADIRANA · THE RAJAPAKSE FAMILY</span>
          <span>KADIRANA CINNAMON SINCE 1880.</span>
        </div>
      </section>
      <nav className="chapter-nav" aria-label="Legacy chapters">
        <span className="chapter-nav-label">OUR STORY</span>
        <div className="chapter-links">
          <a href="#roots">The roots</a>
          <a href="#name">The name</a>
          <a href="#world">The world</a>
          <a href="#family">The family</a>
          <a href="#brand">The brand</a>
          <a href="#contribution">The contribution</a>
          <a href="#renewal">The renewal</a>
        </div>
        <div className="reading-track" aria-hidden="true">
          <span id="reading-progress" />
        </div>
      </nav>
      <section className="legacy-opening legacy-pad">
        <p className="eyebrow reveal">THE SAME LEGACY. A NEW WORLD.</p>
        <div className="legacy-opening-grid">
          <h2 className="reveal">
            An inheritance
            <br />
            of <em>purpose.</em>
          </h2>
          <div className="legacy-prose reveal">
            <p className="lead">
              Kadirana is the renewal of a family cinnamon enterprise, carrying an old connection to
              Ceylon’s extraordinary spice into a new era.
            </p>
            <p>
              The story moves through generations: from service in the island’s cinnamon
              administration to estate cultivation, international exhibitions and a named export
              brand. It also reaches into education, public life and the arts. These are the
              foundations of the identity KCC carries today.
            </p>
            <p>
              Our present chapter is being developed in partnership with the family’s last living
              descendant, as shared by Kadirana’s founder. The ambition is clear: to establish
              Kadirana Ceylon Cinnamon as the world’s most premium cinnamon house, with a living
              family legacy at its heart.
            </p>
          </div>
        </div>
      </section>
      <section
        id="roots"
        className="legacy-chapter legacy-pad chapter-light"
        aria-labelledby="roots-title"
      >
        <div className="chapter-heading reveal">
          <p className="eyebrow">LATE EIGHTEENTH CENTURY</p>
          <h2 id="roots-title">
            Before a brand,
            <br />a connection to <em>cinnamon.</em>
          </h2>
        </div>
        <div className="chapter-body">
          <div className="era-note reveal">
            <span>
              Late
              <br />
              <em>1700s</em>
            </span>
            <p>The family’s roots in Ceylon’s cinnamon world.</p>
          </div>
          <div className="legacy-prose reveal">
            <p>
              The earliest foundation of this story belongs to the Rajapakse family’s place in
              Ceylon’s cinnamon administration. Historian D. A. Kotelawela records that Adrian de
              Abrew Rajapakse and his father had been longstanding servants of the Dutch{" "}
              <i>Mahabadda</i>, the institution concerned with the cinnamon economy.
            </p>
            <p>
              The family’s connection continued through the transition to British rule. The same
              historical study describes the Rajapakses being appointed chief headmen within the
              cinnamon administration under the new government. Their role belonged to a period when
              cinnamon was closely bound to the island’s political and commercial life.
            </p>
            <p>
              That is the basis of Kadirana’s eighteenth-century family heritage. It establishes an
              early relationship with the spice and the knowledge, institutions and communities
              surrounding it. The later exhibition and export records show how the family’s
              commercial story developed in the nineteenth and early twentieth centuries.
            </p>
            <a className="record-link" href="#source-roots">
              Historical source: Kotelawela’s archival study
            </a>
          </div>
        </div>
      </section>
      <section id="name" className="legacy-place" aria-labelledby="name-title">
        <div className="legacy-place-photo">
          <img
            src="/assets/sri-lanka-cinnamon-grove.jpg"
            alt="Ceylon cinnamon trees in Sri Lanka’s Southern Province"
            loading="lazy"
            width="1280"
            height="960"
          />
          <div className="legacy-place-shade" />
          <span className="place-word">Ceylon.</span>
          <p className="place-credit">
            <a
              href="https://commons.wikimedia.org/wiki/File:Sri_Lanka-Cinnamomum_verum_(1).jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ji-Elle / Wikimedia Commons
            </a>{" "}
            ·{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY-SA 3.0
            </a>
          </p>
        </div>
        <div className="legacy-place-copy">
          <p className="eyebrow reveal">A NAME WITH A SENSE OF PLACE</p>
          <h2 id="name-title" className="reveal">
            The meaning
            <br />
            of <em>Kadirana.</em>
          </h2>
          <div className="legacy-prose reveal">
            <p>
              Kadirana (written Kadirane in some historical records) is a place and estate name
              associated with the Negombo–Katunayake area of Sri Lanka. Its connection with cinnamon
              extends beyond the name of an individual producer.
            </p>
            <p>
              Accounts of the early British period place Kadirana within the history of the island’s
              cinnamon gardens. By 1886, the name appears beside S. D. A. Rajapakse’s cinnamon in
              the official handbook of London’s Colonial and Indian Exhibition.
            </p>
            <p>
              For KCC, Kadirana expresses that relationship between place, family and spice. The
              name carries a documented association with cinnamon into a contemporary global
              identity. Its significance is rooted in geography and history; a literal linguistic
              translation has not been established by the sources reviewed.
            </p>
            <a className="record-link" href="#source-place">
              Historical sources: place and exhibition records
            </a>
          </div>
        </div>
      </section>
      <section id="world" className="legacy-chapter legacy-pad" aria-labelledby="world-title">
        <div className="chapter-heading reveal">
          <p className="eyebrow">1880–1896 · A WIDER HORIZON</p>
          <h2 id="world-title">
            Ceylon cinnamon,
            <br />
            introduced to <em>the world.</em>
          </h2>
        </div>
        <div className="legacy-two-columns">
          <div className="legacy-prose reveal">
            <h3>Sampson and the international exhibitions</h3>
            <p>
              By 1880, the family’s cinnamon was being presented on an international stage. The
              official catalogue of Ceylon exhibits at the Melbourne International Exhibition lists
              Sampson Rajapakse with five bales of cinnamon, each weighing 100 pounds, including
              superfine grades.
            </p>
            <p>
              Six years later, the Ceylon Court handbook for London’s Colonial and Indian Exhibition
              lists S. D. A. Rajapakse’s five bales from Kadirana. The entry brings the family name,
              the spice and the place together in a contemporary commercial record.
            </p>
            <p>
              These catalogues document the family’s participation in international exhibitions.
              They are part of the historical foundation for Kadirana’s global outlook today.
            </p>
            <a className="record-link" href="#source-exhibitions">
              Historical sources: the 1880 and 1886 catalogues
            </a>
          </div>
          <div className="legacy-prose reveal">
            <h3>A voice from the trading world</h3>
            <p>
              A letter written by John Rajapakse on 26 June 1896, and published that August in{" "}
              <i>The Tropical Agriculturist</i>, offers a closer view of the business. Writing from
              Magdalene House, he discusses cinnamon sold under two marks, produce from Horahena and
              dealings with James Cook &amp; Co., identified as brokers.
            </p>
            <p>
              The letter adds a commercial voice to the exhibition entries: a producer discussing
              his cinnamon, its sale and the people involved in bringing it to market. It is
              evidence of the practical business behind the family’s public reputation.
            </p>
            <p>
              Read together, the catalogues and correspondence show a cinnamon story that was
              already reaching beyond the island well before the recorded S.D.A.R. Kadirane brand of
              1907.
            </p>
            <a className="record-link" href="#source-letter">
              Historical source: John Rajapakse’s 1896 letter
            </a>
          </div>
        </div>
        <div className="archive-feature reveal">
          <button
            className="archive-document"
            data-dialog="archive-dialog"
            data-archive="1886"
            aria-label="Enlarge the 1886 Kadirana exhibition record"
          >
            <img
              src="/assets/archive-1886.webp"
              alt="Original 1886 catalogue page listing S. D. A. Rajapakse’s Kadirana cinnamon exhibit"
              loading="lazy"
            />
            <span className="archive-enlarge">View the original page</span>
          </button>
          <div className="archive-feature-copy">
            <p className="eyebrow">FROM THE ARCHIVE · LONDON, 1886</p>
            <h3>
              The name,
              <br />
              <em>in the record.</em>
            </h3>
            <p>
              On printed page 26 of the Ceylon Court handbook, S. D. A. Rajapakse’s cinnamon is
              identified with Kadirana. A small catalogue entry preserves a lasting connection.
            </p>
            <a
              className="text-link"
              href="https://noolaham.net/project/974/97376/97376.pdf#page=52"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the exhibition catalogue
            </a>
          </div>
        </div>
      </section>
      <section
        id="family"
        className="legacy-chapter legacy-pad family-chapter"
        aria-labelledby="family-title"
      >
        <div className="chapter-heading reveal">
          <p className="eyebrow">1898 · TWO BRANCHES, A SHARED STORY</p>
          <h2 id="family-title">
            The people
            <br />
            behind <em>the name.</em>
          </h2>
        </div>
        <div className="family-intro legacy-prose reveal">
          <p>
            The family’s story brings together two branches, associated with Balapitiya and Welitara
            on one side, and Negombo on the other. Understanding that connection gives the
            commercial history a human shape.
          </p>
        </div>
        <div className="family-branches">
          <article className="family-branch reveal">
            <p className="eyebrow">BALAPITIYA &amp; WELITARA</p>
            <h3>Sampson Rajapakse</h3>
            <p>A figure in the family’s cinnamon, estate and philanthropic history.</p>
            <div className="family-next">
              <span>HIS SON</span>
              <h4>Tudor Rajapakse</h4>
              <p>Planter, educational benefactor and artist.</p>
            </div>
          </article>
          <article className="family-branch reveal">
            <p className="eyebrow">NEGOMBO</p>
            <h3>John Rajapakse</h3>
            <p>A cinnamon planter whose commercial correspondence survives in print.</p>
            <div className="family-next">
              <span>HIS CHILDREN INCLUDED</span>
              <h4>
                Alexander Edmund
                <br />
                &amp; Frances Lily
              </h4>
              <p>Two people central to the connected family story.</p>
            </div>
          </article>
        </div>
        <div className="marriage-connection reveal">
          <span>1898</span>
          <p>
            <strong>Tudor Rajapakse married Frances Lily Rajapakse.</strong>
            <br />
            Alexander Edmund was therefore Tudor’s brother-in-law.
          </p>
        </div>
        <div className="legacy-prose family-after reveal">
          <p>
            The marriage joined these two branches in a relationship that helps explain how the
            family’s estate, public and commercial histories became intertwined. Alexander Edmund’s
            role in the Kadirana cinnamon enterprise belongs within this wider family setting.
          </p>
          <a className="record-link" href="#source-biographies">
            Historical source: the contemporary family biographies
          </a>
        </div>
      </section>
      <section
        id="brand"
        className="legacy-chapter legacy-pad brand-chapter"
        aria-labelledby="brand-title"
      >
        <div className="chapter-heading reveal">
          <p className="eyebrow">1907 · THE DOCUMENTED EXPORT BRAND</p>
          <h2 id="brand-title">
            S.D.A.R. Kadirane.
            <br />A name that <em>travelled.</em>
          </h2>
        </div>
        <div className="brand-history-grid">
          <div className="legacy-prose reveal">
            <p>
              In <i>Twentieth Century Impressions of Ceylon</i>, published in 1907, Alexander Edmund
              Rajepakse is identified with the manufacture of the S.D.A.R. Kadirane cinnamon brand
              and its export to England.
            </p>
            <p>
              The account describes him leasing an approximately 1,000-acre Kadirana estate
              associated with cinnamon and coconut cultivation. It also places his early experience
              within his father’s Horahena enterprise. This is the clearest contemporary record
              connecting a named family producer, an estate and an export brand.
            </p>
            <p>
              S.D.A.R. Kadirane therefore holds a special place in the history being carried forward
              by KCC. It gives the legacy a recognisable commercial identity, alongside the people
              and places that shaped it.
            </p>
            <p>
              The initials are preserved as they appear in the historical account. The record
              identifies a brand; it does not give an eighteenth-century incorporation date for a
              company. Our story follows the family’s documented cinnamon heritage and the renewal
              of its enterprise.
            </p>
            <a className="record-link" href="#source-brand">
              Historical source: the 1907 commercial account
            </a>
          </div>
          <figure className="brand-archive reveal">
            <button
              className="archive-document"
              data-dialog="archive-dialog"
              data-archive="1907"
              aria-label="Enlarge the 1907 Kadirana export account"
            >
              <img
                src="/assets/archive-1907.webp"
                alt="Original 1907 page recording the S.D.A.R. Kadirane cinnamon brand and exports to England"
                loading="lazy"
              />
              <span className="archive-enlarge">Explore the 1907 account</span>
            </button>
            <figcaption>
              <strong>Twentieth Century Impressions of Ceylon, 1907.</strong> Printed page 702. The
              full page includes the Kadirana account and adjoining biographical material.
            </figcaption>
          </figure>
        </div>
      </section>
      <section
        id="contribution"
        className="legacy-chapter legacy-pad contribution-chapter"
        aria-labelledby="contribution-title"
      >
        <div className="chapter-heading reveal">
          <p className="eyebrow">EDUCATION · CULTURE · PUBLIC LIFE</p>
          <h2 id="contribution-title">
            A contribution
            <br />
            beyond <em>commerce.</em>
          </h2>
        </div>
        <p className="contribution-intro reveal">
          The family’s history also appears in institutions and works of art that remain part of Sri
          Lanka’s wider cultural story.
        </p>
        <div className="contribution-grid">
          <article className="reveal">
            <p className="eyebrow">SAMPSON RAJAPAKSE</p>
            <h3>
              A gift to
              <br />
              medical education.
            </h3>
            <p>
              The University of Colombo’s institutional account records Sampson’s gift of a site for
              the medical institution in 1875. The medical school had begun in 1870; his
              contribution belongs to the history of its development and benefaction.
            </p>
            <p>
              Contemporary published accounts also record educational prizes, scholarships and other
              charitable support. His public legacy extended beyond estate and trading interests.
            </p>
            <a className="record-link" href="#source-medical">
              University and contemporary records
            </a>
          </article>
          <article className="reveal">
            <p className="eyebrow">TUDOR RAJAPAKSE</p>
            <h3>
              A place
              <br />
              for learning.
            </h3>
            <p>
              Ananda College’s institutional history associates Tudor with the land gift that
              enabled its move to Maradana in 1895. The connection gives another concrete expression
              to the family’s support for education.
            </p>
            <p>
              For KCC, these accounts add a wider sense of responsibility to the inheritance of a
              name: a family’s contribution can endure through the opportunities it creates for
              others.
            </p>
            <a className="record-link" href="#source-ananda">
              Ananda College’s institutional history
            </a>
          </article>
          <article className="reveal">
            <p className="eyebrow">TUDOR THE ARTIST</p>
            <h3>
              An artistic
              <br />
              life, preserved.
            </h3>
            <p>
              Tudor was also an artist. His 1935 oil painting, <i>Portrait of a Sri Lankan Woman</i>
              , is held by the Fukuoka Asian Art Museum.
            </p>
            <p>
              The work provides an independently catalogued link to the family’s cultural life.
              Alongside the commercial archives, it reveals a history with several dimensions:
              enterprise, patronage and creative expression.
            </p>
            <a className="record-link" href="#source-art">
              Fukuoka Asian Art Museum’s collection
            </a>
          </article>
        </div>
      </section>
      <section id="renewal" className="legacy-renewal legacy-pad" aria-labelledby="renewal-title">
        <div className="renewal-seal" aria-hidden="true">
          <span>KCC</span>
          <p>
            KADIRANA
            <br />
            CEYLON CINNAMON
            <br />
            SINCE 1880
          </p>
        </div>
        <div className="renewal-copy">
          <p className="eyebrow reveal">TODAY · THE FAMILY ENTERPRISE, RENEWED</p>
          <h2 id="renewal-title" className="reveal">
            The same legacy.
            <br />A new <em>world.</em>
          </h2>
          <div className="legacy-prose reveal">
            <p>
              Today’s Kadirana project is being developed in partnership with the family’s last
              living descendant, according to its founder. This partnership is central to the
              brand’s account of the family business being carried forward.
            </p>
            <p>
              KCC gives that renewal a contemporary expression. The focus is true Ceylon cinnamon:
              its origin, its character and the care with which it is introduced to the world. The
              ambition is to build the world’s most premium cinnamon house for people who recognise
              the value of provenance and distinction.
            </p>
            <p>
              The archive gives the brand its historical foundation. The present generation’s
              responsibility is to create the products, relationships and standards that make the
              next chapter worthy of that name.
            </p>
            <p>
              Our legacy belongs in the modern world. In a considered kitchen. At an exceptional
              table. In a conversation between Ceylon and the people who appreciate its cinnamon.
            </p>
          </div>
          <a className="button button-cream reveal" href="/#collection">
            Explore the Kadirana collection
          </a>
        </div>
      </section>
      <section
        className="legacy-records legacy-pad"
        id="historical-records"
        aria-labelledby="records-title"
      >
        <div className="records-heading">
          <p className="eyebrow">THE RECORD BEHIND THE STORY</p>
          <h2 id="records-title">
            A history
            <br />
            you can <em>explore.</em>
          </h2>
          <p>
            The historical chapters above draw on exhibition catalogues, contemporary accounts and
            institutional records. Original records are linked below.
          </p>
        </div>
        <div className="source-records">
          <details id="source-roots">
            <summary>Eighteenth-century family roots</summary>
            <p>
              D. A. Kotelawela, “Some Aspects of Social Change in the South West of Sri Lanka
              c.1700–1833,” <i>Social Science Review</i> 4, January 1988, especially printed pages
              72–73. Describes Adrian de Abrew Rajapakse and his father’s service in the Dutch
              Mahabadda and their subsequent British appointments.
            </p>
            <a
              href="https://noolaham.net/project/30/2983/2983.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the historical study
            </a>
          </details>
          <details id="source-place">
            <summary>Kadirana as a place</summary>
            <p>
              L. J. B. Turner’s historical account of early British administration discusses the
              cinnamon gardens in correspondence from 1801–1802. The 1886 exhibition handbook
              independently associates Kadirana with cinnamon exhibits.
            </p>
            <a
              href="https://ignca.gov.in/Asi_data/25578.pdf#page=90"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the historical account
            </a>
          </details>
          <details id="source-exhibitions">
            <summary>The 1880 and 1886 exhibitions</summary>
            <p>
              <i>Melbourne International Exhibition: Catalogue of Ceylon Exhibits</i>, 1880, printed
              page 31, entry 751. <i>Colonial and Indian Exhibition, London: Ceylon Court</i>, 1886,
              printed page 26.
            </p>
            <div className="source-link-pair">
              <a
                href="https://www.wbc.poznan.pl/Content/543350/PDF/630684.pdf#page=43"
                target="_blank"
                rel="noopener noreferrer"
              >
                Melbourne, 1880
              </a>
              <a
                href="https://noolaham.net/project/974/97376/97376.pdf#page=52"
                target="_blank"
                rel="noopener noreferrer"
              >
                London, 1886
              </a>
            </div>
          </details>
          <details id="source-letter">
            <summary>John Rajapakse’s commercial correspondence</summary>
            <p>
              John Rajapakse’s letter dated 26 June 1896, published in{" "}
              <i>The Tropical Agriculturist</i> on 1 August 1896, printed page 132. James Cook &amp;
              Co. are identified as brokers.
            </p>
            <a
              href="https://archive.org/details/tropicalagricult1618ceyl"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore the original volume
            </a>
          </details>
          <details id="source-biographies">
            <summary>The two branches and the 1898 marriage</summary>
            <p>
              Arnold Wright, ed., <i>Twentieth Century Impressions of Ceylon</i>, 1907. Tudor’s
              biography records his 1898 marriage to Frances Lily, daughter of John Rajapakse. The
              Negombo family biographies identify the connection to Alexander Edmund.
            </p>
            <a
              href="https://archive.org/details/twentiethcentury00arno"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the contemporary biographies
            </a>
          </details>
          <details id="source-brand">
            <summary>S.D.A.R. Kadirane and exports to England</summary>
            <p>
              <i>Twentieth Century Impressions of Ceylon</i>, 1907, printed pages 701–702.
              Identifies Alexander Edmund, the Kadirana estate lease and the cinnamon brand exported
              to England. The reproduced page includes other biographical material; Alexander
              Edmund’s portrait is at the upper right.
            </p>
            <a
              href="https://archive.org/details/twentiethcentury00arno/page/n706/mode/1up"
              target="_blank"
              rel="noopener noreferrer"
            >
              View printed page 702
            </a>
          </details>
          <details id="source-medical">
            <summary>Sampson’s medical and educational benefactions</summary>
            <p>
              University of Colombo newsletter, volume 1, number 2, 2008, page 2, records the
              medical school’s 1870 foundation and Sampson’s 1875 site gift. John Ferguson’s{" "}
              <i>Ceylon in the Jubilee Year</i>, 1887, records other educational and charitable
              contributions.
            </p>
            <div className="source-link-pair">
              <a
                href="https://cmb.ac.lk/wp-content/uploads/UoC-Newsletter-Vol-1-No-2-2008.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                University of Colombo
              </a>
              <a
                href="https://noolaham.net/project/933/93230/93230.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ferguson, 1887
              </a>
            </div>
          </details>
          <details id="source-ananda">
            <summary>Tudor and Ananda College</summary>
            <p>
              Ananda College’s institutional history identifies Tudor’s land gift and the school’s
              move to Maradana in 1895.
            </p>
            <a
              href="https://mail.anandacollege.edu.lk/About/about.php"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the college history
            </a>
          </details>
          <details id="source-art">
            <summary>Tudor’s painting in Fukuoka</summary>
            <p>
              Fukuoka Asian Art Museum, collection entry for Tudor Rajapakse,{" "}
              <i>Portrait of a Sri Lankan Woman</i>, 1935, oil on canvas.
            </p>
            <a
              href="https://jmapps.ne.jp/faam_en/det.html?data_id=4199"
              target="_blank"
              rel="noopener noreferrer"
            >
              View the museum record
            </a>
          </details>
          <details id="source-present">
            <summary>The present-day continuation</summary>
            <p>
              The current partnership and the description of the family’s last living descendant are
              supplied by Kadirana’s founder. They are presented as the brand’s account of its
              renewal, rather than an independently certified genealogy. The eighteenth-century date
              describes family heritage; it is not a corporate incorporation date. “The world’s most
              premium cinnamon house” expresses KCC’s ambition.
            </p>
          </details>
        </div>
      </section>
      <section className="legacy-close">
        <p className="eyebrow">TRUE CINNAMON. BEYOND ORDINARY.</p>
        <h2>
          The story continues
          <br />
          with <em>Kadirana.</em>
        </h2>
        <div>
          <a className="button button-dark" href="/#collection">
            Discover the collection
          </a>
          <button className="button button-outline" data-enquire="Trade partnership">
            Speak with Kadirana
          </button>
        </div>
        <a className="back-to-top text-link" href="#legacy-title">
          Back to the beginning
        </a>
      </section>
    </main>
);

export default LegacyContent;
