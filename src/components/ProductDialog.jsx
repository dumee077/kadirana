import * as React from "react";

const ProductDialog = () => (
    <dialog
      id="product-dialog"
      className="dialog product-dialog"
      aria-labelledby="product-dialog-title"
    >
      <button className="dialog-close" data-close="" aria-label="Close product details">
        ×
      </button>
      <div className="product-dialog-grid">
        <div className="product-dialog-photo">
          <img
            id="product-detail-image"
            src="/assets/hero-cinnamon.webp"
            alt="Ceylon cinnamon quills"
          />
        </div>
        <div className="product-dialog-copy">
          <p className="eyebrow">THE KADIRANA COLLECTION</p>
          <h2 id="product-dialog-title">Whole Quills</h2>
          <p id="product-detail-intro" />
          <dl id="product-detail-specs" />
          <p className="detail-note">
            Contact us for available grades, pack sizes, pricing and supply details.
          </p>
          <button className="button button-dark" id="product-enquire">
            Enquire about this cinnamon
          </button>
        </div>
      </div>
    </dialog>
);

export default ProductDialog;
