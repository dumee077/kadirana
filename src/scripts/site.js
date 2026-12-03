/*
 * Shared site behaviour (ported from the original app.js).
 * initSite() wires everything up and returns a cleanup function, so it can be
 * called from a React effect and safely re-run on client-side navigation.
 */

const origins = {
  tree: {
    title: "Extraordinary, from the inside.",
    copy: "It begins with the fragrant inner bark of the cinnamon tree. From tropical green leaves to golden quills, nature gives this spice its unmistakable identity.",
  },
  craft: {
    title: "A craft in every layer.",
    copy: "Traditional cinnamon peeling is skilled work. Thin layers of inner bark are nested and overlapped, then dried into the delicate, golden quills that distinguish Ceylon cinnamon.",
  },
  character: {
    title: "Gentle. Fragrant. Full of possibility.",
    copy: "Ceylon cinnamon has a subtle sweetness, with floral, citrus and clove notes. Its delicate character feels just as at home in a comforting bake as in a savoury dish.",
  },
};

const rituals = {
  morning: {
    image: "ritual-tea.webp",
    alt: "A glass of amber cinnamon tea in warm afternoon light",
    caption: "A SLOWER KIND OF MORNING.",
    kicker: "STEEP. SIP. TAKE YOUR TIME.",
    heading: "A softer start.",
    copy: "Let a cinnamon quill steep in your favourite tea, or gently warm it with milk. A fragrant pause before the day begins.",
    pairing: "YOUR COMPANION: WHOLE QUILLS",
    product: "quills",
    button: "Explore whole quills",
  },
  kitchen: {
    image: "cinnamon-cuts.webp",
    alt: "Small pieces of delicate Ceylon cinnamon quills",
    caption: "GOOD THINGS TAKE THEIR TIME.",
    kicker: "SIMMER. SAVOUR. SHARE.",
    heading: "Let flavour unfold.",
    copy: "Add a quill or a few cinnamon cuts to a gently simmering curry, broth or fragrant rice. Give the spice time to bring its warmth to the table. Remove whole pieces before serving.",
    pairing: "YOUR COMPANION: CINNAMON CUTS",
    product: "cuts",
    button: "Explore cinnamon cuts",
  },
  sweet: {
    image: "cinnamon-powder.webp",
    alt: "A bowl of finely ground cinnamon and a spoon",
    caption: "A LITTLE DUSTING OF DELIGHT.",
    kicker: "BAKE. SPRINKLE. ENJOY.",
    heading: "The finishing touch.",
    copy: "Fold ground cinnamon into a favourite bake. Sprinkle it over warm porridge, yoghurt or baked fruit. Sometimes the smallest addition makes the moment.",
    pairing: "YOUR COMPANION: GROUND CINNAMON",
    product: "ground",
    button: "Explore ground cinnamon",
  },
};

const products = {
  quills: {
    name: "Whole Quills",
    image: "hero-cinnamon.webp",
    alt: "Layered golden Ceylon cinnamon quills",
    intro: "The signature expression of true Ceylon cinnamon. Delicate layers of bark bring gentle fragrance and distinctive character to a considered infusion.",
    specs: [
      ["Form", "Rolled cinnamon quills"],
      ["Best for", "Tea, warm drinks, curries and fragrant rice"],
      ["How to use", "Infuse gently; remove the quill before serving."],
    ],
  },
  ground: {
    name: "Ground Cinnamon",
    image: "cinnamon-powder.webp",
    alt: "Fine cinnamon powder in a ceramic bowl",
    intro: "A refined expression of true Ceylon cinnamon for the culinary arts. Blend it into a delicate bake, stir it into breakfast, or add a finishing dusting.",
    specs: [
      ["Form", "Ground cinnamon"],
      ["Best for", "Baking, porridge, yoghurt and desserts"],
      ["How to use", "Blend, stir or sprinkle to suit your taste."],
    ],
  },
  cuts: {
    name: "Cinnamon Cuts",
    image: "cinnamon-cuts.webp",
    alt: "Cut pieces of delicate Ceylon cinnamon quills",
    intro: "Short pieces with plenty of possibility. An easy format to explore in infusions, spice blends and the professional kitchen.",
    specs: [
      ["Form", "Cut cinnamon quills"],
      ["Best for", "Infusions, simmered dishes and culinary blends"],
      ["How to use", "Steep or simmer, then strain or remove the pieces."],
    ],
  },
};

export function initSite() {
  if (typeof window === "undefined") return () => {};
  const controller = new AbortController();
  const { signal } = controller;
  const on = (target, type, handler, options = {}) =>
    target && target.addEventListener(type, handler, { ...options, signal });
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const observers = [];

  document.body.classList.add("js-ready");
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Motion preference
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionButton = $("#motion-toggle");
  let paused = reduceMotion.matches;
  try {
    paused = localStorage.getItem("kcc-motion") === "paused" || paused;
  } catch (e) {}
  const applyMotion = () => {
    document.documentElement.classList.toggle("motion-paused", paused);
    if (!motionButton) return;
    motionButton.textContent = paused ? "Resume motion" : "Pause motion";
    motionButton.setAttribute("aria-pressed", String(paused));
  };
  applyMotion();
  on(motionButton, "click", () => {
    paused = !paused;
    applyMotion();
    try {
      localStorage.setItem("kcc-motion", paused ? "paused" : "running");
    } catch (e) {}
  });

  // Scroll reveals
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    observers.push(observer);
    $$(".reveal").forEach((el) => observer.observe(el));
  } else $$(".reveal").forEach((el) => el.classList.add("is-visible"));

  // Header and mobile menu
  const header = $("#header");
  const menuButton = $(".menu-toggle");
  const mobileMenu = $("#mobile-menu");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
    if (mobileMenu && !mobileMenu.hidden)
      mobileMenu.style.top = `${header.getBoundingClientRect().bottom}px`;
  };
  updateHeader();
  on(window, "scroll", updateHeader, { passive: true });
  const closeMenu = () => {
    if (!mobileMenu || !menuButton) return;
    mobileMenu.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  };
  on(menuButton, "click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    mobileMenu.hidden = open;
    mobileMenu.style.top = `${header.getBoundingClientRect().bottom}px`;
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  });
  $$("#mobile-menu a, #mobile-menu button").forEach((el) => on(el, "click", closeMenu));
  on(document, "keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
  on(window.matchMedia("(min-width: 901px)"), "change", (e) => {
    if (e.matches) closeMenu();
  });

  // Collection filters
  $$(".filter").forEach((button) =>
    on(button, "click", () => {
      $$(".filter").forEach((b) => {
        const selected = b === button;
        b.classList.toggle("active", selected);
        b.setAttribute("aria-pressed", String(selected));
      });
      let visible = 0;
      $$(".product-card").forEach((card) => {
        card.hidden =
          button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter;
        if (!card.hidden) {
          visible++;
          card.classList.add("is-visible");
        }
      });
      $("#product-count").textContent = `${visible} ${visible === 1 ? "form" : "forms"} to explore`;
    })
  );

  // Origin tabs
  const selectOrigin = (button) => {
    $$("[data-origin]").forEach((b) => {
      const active = b === button;
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
    });
    const data = origins[button.dataset.origin];
    const panel = $("#origin-panel");
    panel.setAttribute("aria-labelledby", button.id);
    $("h3", panel).textContent = data.title;
    $("p", panel).textContent = data.copy;
  };
  $$("[data-origin]").forEach((button) => on(button, "click", () => selectOrigin(button)));

  // Ritual tabs
  const selectRitual = (button) => {
    $$("[data-ritual]").forEach((b) => {
      const active = b === button;
      b.setAttribute("aria-selected", String(active));
      b.tabIndex = active ? 0 : -1;
      b.classList.toggle("active", active);
    });
    const data = rituals[button.dataset.ritual];
    $("#ritual-panel").setAttribute("aria-labelledby", button.id);
    $("#ritual-image").src = `/assets/${data.image}`;
    $("#ritual-image").alt = data.alt;
    ["caption", "kicker", "heading", "copy", "pairing"].forEach(
      (key) => ($(`#ritual-${key}`).textContent = data[key])
    );
    $("#ritual-discover").dataset.product = data.product;
    $("#ritual-discover").textContent = data.button;
  };
  $$("[data-ritual]").forEach((button) => on(button, "click", () => selectRitual(button)));

  // Keyboard support for tab lists
  $$('[role="tablist"]').forEach((list) =>
    on(list, "keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key))
        return;
      const tabs = $$('[role="tab"]', list);
      let index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      if (event.key === "Home") index = 0;
      else if (event.key === "End") index = tabs.length - 1;
      else
        index =
          (index + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1) + tabs.length) %
          tabs.length;
      tabs[index].focus();
      tabs[index].click();
    })
  );

  // Dialogs
  let currentProduct = "quills";
  let dialogReturnFocus = null;
  const openDialog = (id, trigger) => {
    const dialog = document.getElementById(id);
    if (!dialog) return;
    const active = $("dialog[open]");
    if (active) active.close();
    dialogReturnFocus = trigger || document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    dialog.scrollTop = 0;
  };
  $$("dialog").forEach((dialog) => {
    on($("[data-close]", dialog), "click", () => dialog.close());
    on(dialog, "click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        dialog.close();
    });
    on(dialog, "close", () => {
      if (!$("dialog[open]")) {
        document.body.style.overflow = "";
        if (dialogReturnFocus && dialogReturnFocus.isConnected)
          dialogReturnFocus.focus({ preventScroll: true });
      }
    });
  });

  const showProduct = (key, trigger) => {
    const data = products[key];
    if (!data || !$("#product-dialog")) return;
    currentProduct = key;
    $("#product-dialog-title").textContent = data.name;
    $("#product-detail-image").src = `/assets/${data.image}`;
    $("#product-detail-image").alt = data.alt;
    $("#product-detail-intro").textContent = data.intro;
    const specs = $("#product-detail-specs");
    specs.replaceChildren();
    data.specs.forEach(([name, value]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = name;
      dd.textContent = value;
      row.append(dt, dd);
      specs.append(row);
    });
    openDialog("product-dialog", trigger);
  };
  const showEnquiry = (interest, trigger) => {
    $("#enquiry-interest").value = interest || "Trade partnership";
    $("#enquiry-form").hidden = false;
    $("#enquiry-success").hidden = true;
    openDialog("enquiry-dialog", trigger);
  };
  on(document, "click", (event) => {
    const product = event.target.closest("[data-product]");
    if (product) showProduct(product.dataset.product, product);
    const enquiry = event.target.closest("[data-enquire]");
    if (enquiry) showEnquiry(enquiry.dataset.enquire, enquiry);
    const dialog = event.target.closest("[data-dialog]");
    if (dialog) openDialog(dialog.dataset.dialog, dialog);
  });
  on($("#product-enquire"), "click", () =>
    showEnquiry(products[currentProduct].name, $(`[data-product="${currentProduct}"]`))
  );

  // Enquiry form: prepares an email draft, nothing is sent to a server.
  let enquiryText = "";
  let enquirySubject = "";
  on($("#enquiry-form"), "submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    enquirySubject = `Kadirana enquiry: ${data.interest}`;
    enquiryText = `Hello Kadirana,\n\n${data.message.trim()}\n\nInterest: ${data.interest}\nName: ${data.name.trim()}\nEmail: ${data.email.trim()}\nCompany: ${data.company.trim() || "Not specified"}\nCountry / region: ${data.country.trim()}\n\nSent from the Kadirana website.`;
    $("#open-email-draft").href = `mailto:info@kadirane.com?subject=${encodeURIComponent(enquirySubject)}&body=${encodeURIComponent(enquiryText)}`;
    form.hidden = true;
    $("#enquiry-success").hidden = false;
    $("#copy-status").textContent = "";
    $("#open-email-draft").focus();
  });
  on($("#copy-enquiry"), "click", async () => {
    const text = `To: info@kadirane.com\nSubject: ${enquirySubject}\n\n${enquiryText}`;
    try {
      await navigator.clipboard.writeText(text);
      $("#copy-status").textContent = "Enquiry copied. Paste it into an email to info@kadirane.com.";
    } catch (e) {
      $("#copy-status").textContent =
        "Your browser could not copy the text. Download the draft below instead.";
    }
  });
  on($("#download-enquiry"), "click", () => {
    const blob = new Blob([`To: info@kadirane.com\nSubject: ${enquirySubject}\n\n${enquiryText}`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Kadirana-enquiry.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  on($("#edit-enquiry"), "click", () => {
    $("#enquiry-form").hidden = false;
    $("#enquiry-success").hidden = true;
    $('input[name="name"]').focus();
  });

  return () => {
    controller.abort();
    observers.forEach((o) => o.disconnect());
    $$("dialog[open]").forEach((d) => d.close());
    document.body.style.overflow = "";
  };
}
