import * as React from "react";

const CreditsDialog = () => (
    <dialog id="credits-dialog" className="dialog editorial-dialog" aria-labelledby="credits-title">
      <button className="dialog-close" data-close="" aria-label="Close sources and credits">
        ×
      </button>
      <p className="eyebrow">ORIGIN, RESEARCH &amp; IMAGERY</p>
      <h2 id="credits-title">
        With <em>credit.</em>
      </h2>
      <h3>Ceylon cinnamon</h3>
      <p>
        Botanical identity and native range:{" "}
        <a
          href="https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:463752-1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Royal Botanic Gardens, Kew
        </a>
        . Traditional processing, quill structure and general flavour characteristics:{" "}
        <a
          href="https://www.srilankabusiness.com/blog/processing-of-ceylon-cinnamon.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sri Lanka Export Development Board
        </a>
        .
      </p>
      <h3>Photography</h3>
      <p>
        Cinnamon grove photograph:{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Sri_Lanka-Cinnamomum_verum_(1).jpg"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ji-Elle / Wikimedia Commons
        </a>
        ,{" "}
        <a
          href="https://creativecommons.org/licenses/by-sa/3.0/"
          target="_blank"
          rel="noopener noreferrer"
        >
          CC BY-SA 3.0
        </a>
        . Photographed in Sri Lanka’s Southern Province. Displayed with a presentation crop; it is
        not identified as a Kadirana-owned estate.
      </p>
      <p>
        The still-life and serving images are AI-created campaign illustrations. They introduce the
        brand’s visual direction and do not depict final retail packaging or a verified product
        batch.
      </p>
      <h3>Heritage</h3>
      <p>
        The historical account draws on D. A. Kotelawela’s study of social change in south-west Sri
        Lanka (1988), the 1880 Melbourne exhibition catalogue, the 1886 Ceylon Court handbook and{" "}
        <i>Twentieth Century Impressions of Ceylon</i> (1907). The individual records are linked in
        our story. The current partnership and family-continuation account is supplied by Kadirana’s
        founder. “The world’s most premium cinnamon house” expresses the brand’s ambition, rather
        than an independent ranking or certification.
      </p>
      <a className="text-link" href="/our-legacy/#historical-records">
        Read the heritage sources
      </a>
    </dialog>
);

export default CreditsDialog;
