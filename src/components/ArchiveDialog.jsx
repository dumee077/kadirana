import * as React from "react";

const ArchiveDialog = () => (
    <dialog id="archive-dialog" className="dialog archive-dialog" aria-labelledby="archive-title">
      <button className="dialog-close" data-close="" aria-label="Close archival record">
        ×
      </button>
      <h2 id="archive-title">Original archival record</h2>
      <img
        id="archive-image"
        src="/assets/archive-1886.webp"
        alt="Original historical catalogue page"
      />
      <p id="archive-caption" />
      <a
        id="archive-original"
        className="text-link"
        href="https://noolaham.net/project/974/97376/97376.pdf#page=52"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open the original publication
      </a>
    </dialog>
);

export default ArchiveDialog;
