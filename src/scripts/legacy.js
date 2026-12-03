/*
 * Our Legacy page behaviour (ported from the original legacy.js): reading
 * progress, active chapter, source disclosure and the archive viewer.
 */
const archives = {
  1886: {
    title: "Kadirana cinnamon at the Colonial and Indian Exhibition, 1886",
    image: "/assets/archive-1886.webp",
    alt: "Full original catalogue page with S. D. A. Rajapakse’s Kadirana cinnamon entry",
    caption:
      "Ceylon Court handbook, London, 1886, printed page 26 (PDF page 52). S. D. A. Rajapakse is listed with five bales of cinnamon from Kadirana. Complete original page; no historical text has been retouched.",
    url: "https://noolaham.net/project/974/97376/97376.pdf#page=52",
  },
  1907: {
    title: "The S.D.A.R. Kadirane export account, 1907",
    image: "/assets/archive-1907.webp",
    alt: "Full original printed page 702 of Twentieth Century Impressions of Ceylon",
    caption:
      "Twentieth Century Impressions of Ceylon, 1907, printed page 702. Alexander Edmund’s portrait is at the upper right. The page records the S.D.A.R. Kadirane brand and exports to England, alongside other biographical material. The lower-right portrait belongs to W. E. Leembruggen, an unrelated entry.",
    url: "https://archive.org/details/twentiethcentury00arno/page/n706/mode/1up",
  },
};

export function initLegacy() {
  if (typeof window === "undefined") return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const chapters = [...document.querySelectorAll(".legacy-main section[id]")].filter(
    (el) => el.id !== "historical-records"
  );
  const links = [...document.querySelectorAll(".chapter-links a")];
  const progress = document.getElementById("reading-progress");
  const chapterNav = document.querySelector(".chapter-nav");
  let scheduled = false;
  let frame = 0;

  const updateReading = () => {
    scheduled = false;
    const records = document.getElementById("historical-records");
    const hero = document.querySelector(".legacy-hero");
    if (!records || !hero || !progress || !chapterNav) return;
    const end = records.offsetTop;
    const start = hero.offsetHeight;
    const fraction = Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start)));
    progress.style.transform = `scaleX(${fraction})`;
    const offset = chapterNav.getBoundingClientRect().bottom + 120;
    let active = chapters[0] && chapters[0].id;
    chapters.forEach((chapter) => {
      if (chapter.getBoundingClientRect().top <= offset) active = chapter.id;
    });
    links.forEach((link) => {
      if (link.hash === `#${active}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        frame = requestAnimationFrame(updateReading);
      }
    },
    { passive: true, signal }
  );
  window.addEventListener("resize", updateReading, { signal });
  updateReading();

  const revealSource = (id) => {
    if (!id) return;
    const details = document.getElementById(id);
    if (details && details.tagName === "DETAILS") details.open = true;
  };
  document
    .querySelectorAll(".record-link")
    .forEach((link) =>
      link.addEventListener("click", () => revealSource(link.hash.slice(1)), { signal })
    );
  revealSource(window.location.hash.slice(1));
  window.addEventListener("hashchange", () => revealSource(window.location.hash.slice(1)), {
    signal,
  });

  document.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("[data-archive]");
      if (!button) return;
      const archive = archives[button.dataset.archive];
      if (!archive) return;
      document.getElementById("archive-title").textContent = archive.title;
      const image = document.getElementById("archive-image");
      image.src = archive.image;
      image.alt = archive.alt;
      document.getElementById("archive-caption").textContent = archive.caption;
      document.getElementById("archive-original").href = archive.url;
    },
    { signal }
  );

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
  };
}
