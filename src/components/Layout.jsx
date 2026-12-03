import * as React from "react";
import Header from "./Header";
import Footer from "./Footer";
import EnquiryDialog from "./EnquiryDialog";
import PrivacyDialog from "./PrivacyDialog";
import CreditsDialog from "./CreditsDialog";
import { initSite } from "../scripts/site";

/**
 * Shared page shell: announcement bar, header, footer and the dialogs used on
 * every page. The interactive behaviour (menus, reveals, dialogs, enquiry
 * form) is attached after hydration and removed again on unmount.
 */
const Layout = ({ legacy = false, children, dialogs = null, init }) => {
  React.useEffect(() => {
    const cleanups = [initSite()];
    if (init) cleanups.push(init());
    return () => cleanups.forEach((fn) => fn && fn());
  }, [init]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header legacy={legacy} />
      {children}
      <Footer legacy={legacy} />
      {dialogs}
      <EnquiryDialog />
      <PrivacyDialog />
      <CreditsDialog />
      <noscript>
        <div className="noscript-note">
          For product or trade enquiries, email{" "}
          <a href="mailto:info@kadirane.com">info@kadirane.com</a>. Interactive product details
          require JavaScript.
        </div>
      </noscript>
    </>
  );
};

export default Layout;
