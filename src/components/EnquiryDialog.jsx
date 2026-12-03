import * as React from "react";

const EnquiryDialog = () => (
    <dialog id="enquiry-dialog" className="dialog enquiry-dialog" aria-labelledby="enquiry-title">
      <button className="dialog-close" data-close="" aria-label="Close enquiry form">
        ×
      </button>
      <p className="eyebrow">PRIVATE &amp; TRADE ENQUIRIES</p>
      <h2 id="enquiry-title">
        An exceptional <em>connection.</em>
      </h2>
      <p className="dialog-intro">
        Tell us about your requirements. Begin a conversation with Kadirana.
      </p>
      <form id="enquiry-form">
        <div className="form-row">
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength="100"
              placeholder="Full name"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength="180"
              placeholder="you@company.com"
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Company <span>(optional)</span>
            <input
              name="company"
              autoComplete="organization"
              maxLength="160"
              placeholder="Your business"
            />
          </label>
          <label>
            Country / region
            <input
              name="country"
              autoComplete="country-name"
              required
              maxLength="100"
              placeholder="Where are you based?"
            />
          </label>
        </div>
        <label>
          I’m interested in
          <select name="interest" id="enquiry-interest">
            <option>Trade partnership</option>
            <option>Whole Quills</option>
            <option>Ground Cinnamon</option>
            <option>Cinnamon Cuts</option>
            <option>Product availability</option>
            <option>Something else</option>
          </select>
        </label>
        <label>
          Your enquiry
          <textarea
            name="message"
            rows="4"
            required
            maxLength="2500"
            placeholder="Products, quantities, your ideas: tell us a little more."
          />
        </label>
        <p className="form-note">
          Prepare your enquiry, then send it using your email app to{" "}
          <strong>info@kadirane.com</strong>. Your details are not stored on this website.
        </p>
        <button className="button button-dark form-submit" type="submit">
          Prepare your enquiry
        </button>
      </form>
      <div id="enquiry-success" hidden>
        <div className="draft-check" aria-hidden="true">
          ✓
        </div>
        <h3>Your enquiry is ready.</h3>
        <p>
          Open the draft in your email app, or copy the details into an email to{" "}
          <strong>info@kadirane.com</strong>. Nothing has been sent yet.
        </p>
        <div className="draft-actions">
          <a className="button button-dark" id="open-email-draft" href="mailto:info@kadirane.com">
            Open email app
          </a>
          <button className="button button-outline" id="copy-enquiry">
            Copy enquiry
          </button>
          <button className="button button-outline" id="download-enquiry">
            Download draft
          </button>
        </div>
        <p id="copy-status" role="status" />
        <button className="text-link" id="edit-enquiry">
          Back to your enquiry
        </button>
      </div>
    </dialog>
);

export default EnquiryDialog;
