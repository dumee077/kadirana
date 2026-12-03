import * as React from "react";

const PrivacyDialog = () => (
    <dialog id="privacy-dialog" className="dialog editorial-dialog" aria-labelledby="privacy-title">
      <button className="dialog-close" data-close="" aria-label="Close privacy information">
        ×
      </button>
      <p className="eyebrow">YOUR INFORMATION</p>
      <h2 id="privacy-title">
        Privacy, <em>simply.</em>
      </h2>
      <h3>Enquiries</h3>
      <p>
        The enquiry form prepares an email on your device. It does not send your details to a
        website database. When you send the email through your email app, Kadirana receives the
        information you choose to include at info@kadirane.com and can use it to respond to your
        enquiry.
      </p>
      <h3>Website preferences</h3>
      <p>
        Your motion preference is kept in your browser’s local storage. This site does not include
        advertising pixels or an analytics tracker. The hosting service may process technical
        request information to serve the website.
      </p>
      <h3>External services</h3>
      <p>
        Fonts are loaded from Google Fonts. Historical sources and image credits link to external
        websites, which have their own privacy practices.
      </p>
      <h3>Contact</h3>
      <p>
        For questions about your information, email{" "}
        <a href="mailto:info@kadirane.com">info@kadirane.com</a>.
      </p>
    </dialog>
);

export default PrivacyDialog;
