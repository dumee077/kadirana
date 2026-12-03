import "./src/styles/styles.css";
import "./src/styles/legacy.css";

// Let in-page anchors (e.g. /#collection) be handled by the browser.
export const shouldUpdateScroll = ({ routerProps: { location } }) => {
  if (location.hash) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) {
      el.scrollIntoView();
      return false;
    }
  }
  return true;
};
