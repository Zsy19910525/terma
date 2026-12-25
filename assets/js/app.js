/* ------------------------------------------------------------------
   TERMA · གཏེར་མ། — shared site behaviour
   Four-language layer · header & mobile menu · hero film · product cards
   category filtering · product gallery + real-time 3D · unlimited bag
------------------------------------------------------------------- */
(function () {
  "use strict";

  const DATA = window.TERMA;
  const { TIB, LOC, LANG_META, HERO_SLIDES, PRODUCTS } = DATA;
  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const formatNum = (n) => new Intl.NumberFormat("en-US").format(n);
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CATS = ["necklace", "bracelet", "pulu", "crafts"];
  const CATEGORY_FILES = { necklace: "necklaces.html", bracelet: "bracelets.html", pulu: "pulu.html", crafts: "crafts.html" };

  const A11Y = {
    zh: { bag: "打开行囊", menu: "打开菜单", close: "关闭", prev: "上一帧", next: "下一帧", remove: "移除" },
    en: { bag: "Open bag", menu: "Open menu", close: "Close", prev: "Previous frame", next: "Next frame", remove: "Remove" },
    ja: { bag: "バッグを開く", menu: "メニューを開く", close: "閉じる", prev: "前の写真", next: "次の写真", remove: "削除" },
    fr: { bag: "Ouvrir le panier", menu: "Ouvrir le menu", close: "Fermer", prev: "Vue précédente", next: "Vue suivante", remove: "Retirer" },
  };

  const state = {
    lang: "zh", filter: "all", bag: [],
    ui: { mobile: false, bag: false },
    hero: { index: 0, timer: null, paused: false },
    product: { index: 0, mode: "gallery", viewer: null, viewerPromise: null, token: 0 },
    revealObserver: null, toastTimer: null, toastHideTimer: null,
    bagLastFocus: null, bagCloseTimer: null, bagOpenTimer: null, mobileLastFocus: null,
  };

  const el = {
    html: document.documentElement, body: document.body,
    header: $("#siteHeader"), progress: $("#scrollProgress"),
    langWrap: $("#langDropdown"), langTrigger: $("#langTrigger"), langMenu: $("#langMenu"), langCurrent: $("#langCurrent"),
    bagTrigger: $("#bagTrigger"), bagCount: $("#bagCount"), menuToggle: $("#menuToggle"), mobileMenu: $("#mobileMenu"), mobileClose: $("#mobileClose"),
    heroSlides: $$(".hero__slide"), heroDots: $$(".hero__pagination button"), heroCaptionTib: $("#heroCaptionTib"), heroCaptionLoc: $("#heroCaptionLoc"), heroCounter: $("#heroCounter"),
    bagDrawer: $("#bagDrawer"), bagClose: $("#bagClose"), bagBody: $("#bagBody"), bagFoot: $("#bagFoot"),
    newsletterForm: $("#newsletterForm"), newsletterEmail: $("#newsletterEmail"),
    toast: $("#toast"), toastTib: $("#toastTib"), toastLoc: $("#toastLoc"),
    metaDesc: $('meta[name="description"]'),
  };

  function readStore(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function writeStore(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* file:// or privacy mode */ } }
  const t = (key) => (LOC[state.lang] && LOC[state.lang][key]) || LOC.zh[key] || key;
  const tib = (key) => TIB[key] || "";
  const productById = (id) => PRODUCTS.find((p) => p.id === id);
  const currentProduct = () => productById(el.body.dataset.productId);
  const framePath = (id, index) => `assets/images/products/${id}/${pad(index + 1)}.webp`;
  const setText = (id, value) => { const n = document.getElementById(id); if (n) n.textContent = value; };

  /* ---------- small category motifs used by placeholder art ---------- */
  function categoryMotif(cat) {
    const open = '<svg class="motif-svg" viewBox="0 0 140 140" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    if (cat === "necklace") return open + '<path d="M29 26c1 39 12 65 41 65s40-26 41-65"/><path d="M38 28c3 32 13 54 32 54s29-22 32-54" opacity=".5"/><circle cx="70" cy="102" r="11"/><circle cx="70" cy="102" r="4.5"/><path d="M70 113v8m-4 0h8"/><circle cx="41" cy="43" r="2.3" fill="currentColor" stroke="none"/><circle cx="52" cy="64" r="2.3" fill="currentColor" stroke="none"/><circle cx="88" cy="64" r="2.3" fill="currentColor" stroke="none"/><circle cx="99" cy="43" r="2.3" fill="currentColor" stroke="none"/></svg>';
    if (cat === "bracelet") return open + '<circle cx="70" cy="70" r="42"/><circle cx="70" cy="70" r="37" stroke-dasharray="2.2 5.2"/><circle cx="70" cy="70" r="33" opacity=".55"/><circle cx="70" cy="112" r="8.5"/><circle cx="70" cy="112" r="3.5"/><path d="M61 115c3 11 15 11 18 0" opacity=".7"/><path d="M56 29c-3 3-3 6 0 9m9-14c-3 3-3 6 0 9m9-12c-3 3-3 6 0 9" opacity=".8"/></svg>';
    if (cat === "pulu") return open + '<rect x="20" y="27" width="100" height="86" rx="1"/><path d="M20 43h100M20 51h100M20 89h100M20 97h100" opacity=".8"/><path d="M31 62l11 10-11 10-11-10Z"/><path d="M54 62l11 10-11 10-11-10Z"/><path d="M77 62l11 10-11 10-11-10Z"/><path d="M100 62l11 10-11 10-11-10Z"/><path d="M43 72l11-10 11 10-11 10Z" opacity=".55"/><path d="M89 72l11-10 11 10-11 10Z" opacity=".55"/><path d="M27 113v10m12-10v10m12-10v10m12-10v10m12-10v10m12-10v10m12-10v10m12-10v10m12-10v10" opacity=".65"/></svg>';
    return open + '<path d="M70 102c-19-8-30-22-32-43 18 2 31 16 32 43Z"/><path d="M70 102c19-8 30-22 32-43-18 2-31 16-32 43Z"/><path d="M70 102c-10-15-13-32-8-53 10 18 15 35 8 53Z"/><path d="M70 102c10-15 13-32 8-53-10 18-15 35-8 53Z" opacity=".8"/><path d="M45 108h50M52 114h36" opacity=".65"/><circle cx="70" cy="27" r="2.2" fill="currentColor" stroke="none"/><path d="M70 31v9" opacity=".7"/></svg>';
  }
  function placeholderHTML(p) {
    return `<span class="media-placeholder ph--${p.category}" aria-hidden="true"><span class="media-placeholder__glow"></span><span class="media-placeholder__motif">${categoryMotif(p.category)}</span><span class="media-placeholder__brand tib" lang="bo">གཏེར་མ།</span><span class="media-placeholder__status"><span class="tib" lang="bo">${esc(tib("media.pending"))}</span><span class="loc">${esc(t("media.pending"))}</span></span></span>`;
  }

  /* ---------- i18n ---------- */
  function buildLangMenu() {
    if (!el.langMenu) return;
    el.langMenu.innerHTML = Object.entries(LANG_META).map(([code, meta]) => `<button type="button" role="option" data-lang="${code}"><span class="tib" lang="bo">${esc(tib("lang." + code))}</span><span class="loc">${esc(meta.label)}</span><svg class="lang__check" aria-hidden="true"><use href="#i-check"></use></svg></button>`).join("");
  }
  function applyStaticI18n() {
    const meta = LANG_META[state.lang];
    el.html.lang = meta.htmlLang; el.html.dataset.lang = state.lang; el.html.dataset.dir = meta.rtl ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((node) => { node.textContent = t(node.dataset.i18n); });
    $$("[data-tib]").forEach((node) => { node.textContent = tib(node.dataset.tib); node.setAttribute("lang", "bo"); });
    $$("[data-alt-i18n]").forEach((node) => { node.alt = t(node.dataset.altI18n); });
    el.langCurrent.textContent = meta.label;
    $$("#langMenu button").forEach((btn) => { const on = btn.dataset.lang === state.lang; btn.classList.toggle("is-active", on); btn.setAttribute("aria-selected", on ? "true" : "false"); });
    updateA11y();
  }
  function updateA11y() {
    const a = A11Y[state.lang] || A11Y.zh;
    el.bagTrigger.setAttribute("aria-label", a.bag);
    el.menuToggle.setAttribute("aria-label", a.menu);
    el.bagClose.setAttribute("aria-label", a.close);
    el.mobileClose.setAttribute("aria-label", a.close);
    $$(".pm-arrow--prev").forEach((n) => n.setAttribute("aria-label", a.prev));
    $$(".pm-arrow--next").forEach((n) => n.setAttribute("aria-label", a.next));
  }
  function updateDocumentTitle() {
    const page = el.body.dataset.page || "home";
    let title = t("meta.title"); let desc = t("meta.description");
    if (page === "sacred") title = `${t("nav.sacred")} · TERMA`;
    else if (page === "plateau") title = `${t("nav.land")} · TERMA`;
    else if (page === "atelier") title = `${t("nav.craft")} · TERMA`;
    else if (page === "collection") title = `${t("collection.eyebrow")} · TERMA`;
    else if (page === "category") title = `${t("filter." + el.body.dataset.category)} · TERMA`;
    else if (page === "brand") title = `${t("nav.brand")} · TERMA`;
    else if (page === "product") { const p = currentProduct(); if (p) { title = `${p.name[state.lang]} · TERMA`; desc = p.desc[state.lang]; } }
    document.title = title;
    if (el.metaDesc) el.metaDesc.setAttribute("content", desc);
  }
  function setLanguage(lang) {
    if (!LOC[lang] || lang === state.lang) { closeLangMenu(); return; }
    state.lang = lang; writeStore("terma_lang", lang);
    applyStaticI18n();
    renderProductGrids();
    renderBag();
    if (el.body.dataset.page === "product") populateProductPage();
    updateDocumentTitle();
    closeLangMenu();
    window.dispatchEvent(new CustomEvent("terma:langchange", { detail: { lang } }));
  }
  function openLangMenu() { el.langWrap.classList.add("is-open"); el.langTrigger.setAttribute("aria-expanded", "true"); }
  function closeLangMenu() { el.langWrap.classList.remove("is-open"); el.langTrigger.setAttribute("aria-expanded", "false"); }
  function syncScrollLock() { el.html.classList.toggle("no-scroll", state.ui.mobile || state.ui.bag); }

  /* ---------- header scroll & progress ---------- */
  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset || 0;
      el.header.classList.toggle("is-scrolled", y > 44);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.progress.style.width = (max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0) + "%";
      scrollTicking = false;
    });
  }

  /* ---------- reveal ---------- */
  function setupReveal() {
    const nodes = $$(".reveal");
    if (!("IntersectionObserver" in window) || prefersReduced) { nodes.forEach((n) => n.classList.add("is-visible")); return; }
    el.html.classList.add("motion-ready");
    state.revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    nodes.forEach((n) => state.revealObserver.observe(n));
  }

  /* ---------- hero (home only) ---------- */
  function setHero(index, animateCaption = true) {
    const total = HERO_SLIDES.length; if (!total) return;
    state.hero.index = ((index % total) + total) % total; const current = state.hero.index;
    el.heroSlides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    el.heroDots.forEach((d, i) => { d.classList.toggle("is-active", i === current); d.setAttribute("aria-selected", i === current ? "true" : "false"); });
    const key = HERO_SLIDES[current].key;
    el.heroCaptionTib.textContent = tib(key); el.heroCaptionLoc.textContent = t(key);
    el.heroCaptionTib.dataset.tib = key; el.heroCaptionLoc.dataset.i18n = key;
    el.heroCounter.textContent = pad(current + 1);
    if (animateCaption && !prefersReduced) { const caption = $(".hero__caption-text"); if (caption && caption.animate) caption.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 520, easing: "cubic-bezier(.16,1,.3,1)" }); }
  }
  function startHeroTimer() {
    if (state.hero.timer) window.clearInterval(state.hero.timer);
    if (prefersReduced) return;
    state.hero.timer = window.setInterval(() => { if (state.hero.paused || document.hidden || state.ui.mobile) return; setHero(state.hero.index + 1); }, 7200);
  }
  function initHero() {
    if (!el.heroSlides.length) return;
    setHero(0, false);
    el.heroDots.forEach((dot) => dot.addEventListener("click", () => { setHero(Number(dot.dataset.slideTo)); startHeroTimer(); }));
    const hero = $(".hero");
    hero.addEventListener("mouseenter", () => { state.hero.paused = true; });
    hero.addEventListener("mouseleave", () => { state.hero.paused = false; });
    hero.addEventListener("focusin", () => { state.hero.paused = true; });
    hero.addEventListener("focusout", () => { state.hero.paused = false; });
    startHeroTimer();
  }

  /* ---------- product cards ---------- */
  function productCardHTML(p, i, revealNow) {
    const lang = state.lang; const name = p.name[lang] || p.name.zh; const catKey = "filter." + p.category; const href = `products/${p.id}.html`;
    const concept = p.status === "concept"; const hasGallery = !!p.gallery; const has3d = !!p.model3d;
    const media = hasGallery ? `<img src="${framePath(p.id, 0)}" alt="${esc(name)}" width="1000" height="1250" loading="lazy" decoding="async">` : placeholderHTML(p);
    const badge = hasGallery ? (has3d ? `<span class="media-badge"><span class="tib" lang="bo">${esc(tib("card.media"))}</span><span class="loc">${esc(t("card.media"))}</span></span>` : `<span class="media-badge media-badge--real"><span class="tib" lang="bo">${esc(tib("card.galleryOnly"))}</span><span class="loc">${esc(t("card.galleryOnly"))}</span></span>`) : `<span class="media-badge media-badge--pending"><span class="tib" lang="bo">${esc(tib("card.pending"))}</span><span class="loc">${esc(t("card.pending"))}</span></span>`;
    return `<article class="product-card reveal${revealNow ? " is-visible" : ""}" data-product="${p.id}" data-category="${p.category}" data-status="${p.status}" style="--delay:${Math.min(i, 7) * 0.06}s">
      <a class="product-media${hasGallery ? "" : " is-pending"}" href="${href}" aria-label="${esc(name)}">
        ${media}${badge}
        <span class="quick-view" aria-hidden="true"><span class="quick-view__circle"><span class="tib" lang="bo">${esc(tib("card.view"))}</span><span class="loc">${esc(t("card.view"))}</span></span></span>
      </a>
      <div class="product-body">
        <div class="product-cat"><span class="tib" lang="bo">${esc(tib(catKey))}</span><span class="loc">${esc(t(catKey))}</span></div>
        <h3 class="product-name" data-href="${href}"><span class="tib" lang="bo">${esc(p.tibName)}</span><span class="loc">${esc(name)}</span></h3>
        <div class="product-foot">
          <div class="product-price"><span class="tib" lang="bo">${esc(tib("price.label"))}</span><span class="product-price__value"><small>CNY</small><span>¥</span><span>${formatNum(p.price)}</span></span></div>
          <a class="product-arrow" href="${href}" aria-label="${esc(t("common.viewDetails") + " — " + name)}"><svg aria-hidden="true"><use href="#i-arrow"></use></svg></a>
        </div>
      </div>
    </article>`;
  }
  function renderProductGrids() {
    const revealNow = el.html.classList.contains("motion-ready");
    $$("[data-products]").forEach((grid) => {
      const mode = grid.dataset.products; let list = [];
      if (mode === "featured") list = PRODUCTS.filter((p) => p.featured);
      else if (mode === "all") list = PRODUCTS.filter((p) => state.filter === "all" || p.category === state.filter);
      else if (mode === "category") { const cat = grid.dataset.category || el.body.dataset.category; list = PRODUCTS.filter((p) => p.category === cat); }
      else if (mode === "related") { const cur = currentProduct(); if (cur) list = PRODUCTS.filter((p) => p.category === cur.category && p.id !== cur.id); }
      grid.innerHTML = list.map((p, i) => productCardHTML(p, i, revealNow)).join("");
      if (state.revealObserver && !revealNow) $$(".product-card.reveal", grid).forEach((n) => state.revealObserver.observe(n));
    });
  }
  function updateShopFilters() { $$("#shopFilters .filter-btn").forEach((b) => { const on = (b.dataset.filter || "all") === state.filter; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); }
  function initShopFilters() {
    const bar = $("#shopFilters"); if (!bar) return;
    const param = new URLSearchParams(location.search).get("category");
    if (param && CATS.includes(param)) state.filter = param;
    updateShopFilters();
    if (param && CATS.includes(param)) renderProductGrids();
    bar.addEventListener("click", (e) => { const btn = e.target.closest(".filter-btn"); if (!btn) return; state.filter = btn.dataset.filter || "all"; updateShopFilters(); renderProductGrids(); });
  }

  /* ---------- product detail page ---------- */
  const pstate = state.product;
  function populateProductPage() {
    const p = currentProduct(); if (!p) return;
    const lang = state.lang; const name = p.name[lang] || p.name.zh; const catKey = "filter." + p.category; const hasGallery = !!p.gallery; const has3d = !!p.model3d;
    setText("pdCatTib", tib(catKey)); setText("pdCatLoc", t(catKey));
    setText("pdNameTib", p.tibName); setText("pdNameLoc", name);
    setText("pdCrumbCatTib", tib(catKey)); setText("pdCrumbCatLoc", t(catKey));
    setText("pdCrumbNameTib", p.tibName); setText("pdCrumbNameLoc", name);
    const crumbCat = $("#pdCrumbCatLink"); if (crumbCat) crumbCat.setAttribute("href", CATEGORY_FILES[p.category] || "collection.html");
    setText("pdPrice", formatNum(p.price)); setText("pdEdition", pad(PRODUCTS.indexOf(p) + 1));
    setText("pdDescTib", p.tibDesc); setText("pdDescLoc", p.desc[lang] || p.desc.zh);
    setText("pdStoryTib", p.tibDesc); setText("pdStoryLoc", p.desc[lang] || p.desc.zh);
    setText("pdCatStoryTib", tib("cat." + p.category + ".desc")); setText("pdCatStoryLoc", t("cat." + p.category + ".desc"));
    const mats = p.materials[lang] || p.materials.zh;
    const chips = $("#pdChips"); if (chips) chips.innerHTML = mats.map((m, i) => `<span class="pm-chip"><span class="tib" lang="bo">${esc(p.materials.tib[i] || "")}</span><span class="loc">${esc(m)}</span></span>`).join("");
    const img = $("#pdImage"); if (img) { img.hidden = !hasGallery; img.alt = name; }
    const ph = $("#pdGalleryPlaceholder"); if (ph) { ph.hidden = hasGallery; ph.className = `pd-frame-placeholder ph--${p.category}`; const m = $("#pdPlaceholderMotif"); if (m) m.innerHTML = categoryMotif(p.category); }
    const descWrap = $("#pdPendingNote"); if (descWrap) descWrap.hidden = hasGallery;
    const pd3d = $("#pd3dPending"); if (pd3d) pd3d.className = `pd-3d-pending ph--${p.category}`;
    buildProductThumbs(p); setProductFrame(pstate.index, false); syncProductModeUI(false);
  }
  function buildProductThumbs(p) {
    const wrap = $("#pdThumbs"); if (!wrap) return;
    const lang = state.lang; const name = p.name[lang] || p.name.zh; const hasGallery = !!p.gallery; const thumbs = [];
    for (let i = 0; i < p.frames; i++) {
      const active = pstate.mode === "gallery" && i === pstate.index;
      if (hasGallery) thumbs.push(`<button type="button" class="pm-thumb${active ? " is-active" : ""}" data-frame="${i}" role="tab" aria-selected="${active ? "true" : "false"}" aria-label="${esc(name + " · " + pad(i + 1))}"><img src="${framePath(p.id, i)}" alt="" loading="lazy" decoding="async"><span class="pm-thumb__no">${pad(i + 1)}</span></button>`);
      else thumbs.push(`<button type="button" class="pm-thumb pm-thumb--pending ph--${p.category}${active ? " is-active" : ""}" data-frame="${i}" role="tab" aria-selected="${active ? "true" : "false"}" aria-label="${esc(name + " · " + pad(i + 1))}"><span class="pm-thumb__pending-motif">${categoryMotif(p.category)}</span><span class="pm-thumb__no">${pad(i + 1)}</span></button>`);
    }
    thumbs.push(`<button type="button" class="pm-thumb pm-thumb--3d${pstate.mode === "3d" ? " is-active" : ""}" data-mode="3d" role="tab" aria-selected="${pstate.mode === "3d" ? "true" : "false"}" aria-label="${esc(t("viewer.3d"))}"><svg aria-hidden="true"><use href="#i-cube"></use></svg><span class="tib" lang="bo">${esc(tib("viewer.3d"))}</span><span class="loc">3D</span></button>`);
    wrap.innerHTML = thumbs.join("");
  }
  function setProductFrame(index, animate = true) {
    const p = currentProduct(); if (!p) return; const total = p.frames; pstate.index = ((index % total) + total) % total; const i = pstate.index;
    setText("pdCurrent", pad(i + 1)); setText("pdTotal", pad(total)); setText("pdFrameNo", pad(i + 1));
    if (p.gallery) {
      const img = $("#pdImage"); if (img) { img.src = framePath(p.id, i); img.alt = `${p.name[state.lang] || p.name.zh} — ${pad(i + 1)}`; if (animate && !prefersReduced && img.animate) img.animate([{ opacity: 0.2, transform: "scale(1.012)" }, { opacity: 1, transform: "scale(1)" }], { duration: 440, easing: "cubic-bezier(.2,.7,.2,1)" }); }
    }
    $$(".pm-thumb[data-frame]", $("#pdThumbs")).forEach((btn) => { const on = Number(btn.dataset.frame) === i && pstate.mode === "gallery"; btn.classList.toggle("is-active", on); btn.setAttribute("aria-selected", on ? "true" : "false"); });
    const tile = $(".pm-thumb--3d", $("#pdThumbs")); if (tile) { const on = pstate.mode === "3d"; tile.classList.toggle("is-active", on); tile.setAttribute("aria-selected", on ? "true" : "false"); }
  }
  function syncProductModeUI(applyViewer = true) {
    const p = currentProduct(); if (!p) return; const is3d = pstate.mode === "3d"; const has3d = !!p.model3d;
    $$(".pd-tab").forEach((tab) => { const on = tab.id === (is3d ? "pdTab3d" : "pdTabGallery"); tab.classList.toggle("is-active", on); tab.setAttribute("aria-selected", on ? "true" : "false"); });
    const gallery = $("#pdGallery"); if (gallery) gallery.hidden = is3d;
    const viewer = $("#pdViewer"); if (viewer) viewer.hidden = !(is3d && has3d);
    const ui = $("#pdViewerUI"); if (ui) ui.hidden = !(is3d && has3d);
    const pending = $("#pd3dPending"); if (pending) pending.hidden = !(is3d && !has3d);
    $$(".pm-thumb[data-frame]", $("#pdThumbs")).forEach((btn) => { const on = !is3d && Number(btn.dataset.frame) === pstate.index; btn.classList.toggle("is-active", on); btn.setAttribute("aria-selected", on ? "true" : "false"); });
    const tile = $(".pm-thumb--3d", $("#pdThumbs")); if (tile) { tile.classList.toggle("is-active", is3d); tile.setAttribute("aria-selected", is3d ? "true" : "false"); }
    if (!applyViewer) return;
    if (is3d && has3d) { ensureViewer(); if (pstate.viewer) { pstate.viewer.resize(); pstate.viewer.setAuto(true); setViewerAutoButton(true); } }
    else if (pstate.viewer) pstate.viewer.setAuto(false);
  }
  function switchProductMode(mode) { pstate.mode = mode; syncProductModeUI(true); }
  function setViewerAutoButton(on) { const b = $("#pdAuto"); if (!b) return; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
  function ensureViewer() {
    if (pstate.viewer || pstate.viewerPromise) return; const p = currentProduct(); if (!p) return;
    if (!window.TermaViewer) { const l = $("#pdViewerLoading"); if (l) l.hidden = true; return; }
    const id = p.id; const token = ++pstate.token; const loading = $("#pdViewerLoading"); if (loading) loading.hidden = false;
    pstate.viewerPromise = (async () => {
      try {
        const viewer = await window.TermaViewer.mount($("#pdViewer"), id, { mode: "interactive", pose: 0 });
        if (token !== pstate.token || !currentProduct() || currentProduct().id !== id) { viewer.dispose(); return; }
        pstate.viewer = viewer; viewer.setAuto(pstate.mode === "3d"); setViewerAutoButton(pstate.mode === "3d"); if (loading) loading.hidden = true; viewer.resize();
      } catch (err) { console.error("TERMA viewer:", err); if (token === pstate.token) { if (loading) loading.hidden = true; pstate.viewerPromise = null; } }
    })();
  }
  function disposeViewer() { pstate.token++; if (pstate.viewer) { try { pstate.viewer.dispose(); } catch (e) { /* ignore */ } } pstate.viewer = null; pstate.viewerPromise = null; const l = $("#pdViewerLoading"); if (l) l.hidden = true; }
  function initProductPage() {
    const p = currentProduct(); if (!p) return;
    populateProductPage();
    const thumbs = $("#pdThumbs"), prev = $("#pdPrev"), next = $("#pdNext"), tabG = $("#pdTabGallery"), tab3 = $("#pdTab3d"), auto = $("#pdAuto"), reset = $("#pdReset"), add = $("#pdAdd"), minus = $("#pdMinus"), plus = $("#pdPlus"), qty = $("#pdQty");
    if (prev) prev.addEventListener("click", () => setProductFrame(pstate.index - 1));
    if (next) next.addEventListener("click", () => setProductFrame(pstate.index + 1));
    if (tabG) tabG.addEventListener("click", () => switchProductMode("gallery"));
    if (tab3) tab3.addEventListener("click", () => switchProductMode("3d"));
    if (thumbs) thumbs.addEventListener("click", (e) => { const f = e.target.closest("[data-frame]"); if (f) { if (pstate.mode !== "gallery") switchProductMode("gallery"); setProductFrame(Number(f.dataset.frame)); return; } if (e.target.closest('[data-mode="3d"]')) switchProductMode("3d"); });
    if (auto) auto.addEventListener("click", () => { if (!pstate.viewer) return; const on = !auto.classList.contains("is-active"); pstate.viewer.setAuto(on); setViewerAutoButton(on); });
    if (reset) reset.addEventListener("click", () => { if (!pstate.viewer) return; pstate.viewer.reset(); setViewerAutoButton(true); });
    const readQty = () => { let n = parseInt(qty && qty.value, 10); if (!Number.isFinite(n) || n < 1) n = 1; return Math.floor(n); };
    if (minus) minus.addEventListener("click", () => { qty.value = Math.max(1, readQty() - 1); });
    if (plus) plus.addEventListener("click", () => { qty.value = readQty() + 1; });
    if (qty) { qty.addEventListener("change", () => { qty.value = readQty(); }); qty.addEventListener("blur", () => { qty.value = readQty(); }); }
    if (add) add.addEventListener("click", () => addToBag(p.id, readQty()));
    const gallery = $("#pdGallery"); let tx = null, ty = null;
    if (gallery) {
      gallery.addEventListener("touchstart", (e) => { if (e.touches.length !== 1) return; tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
      gallery.addEventListener("touchend", (e) => { if (tx === null || !e.changedTouches.length) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null; ty = null; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) setProductFrame(pstate.index + (dx < 0 ? 1 : -1)); }, { passive: true });
    }
  }

  /* ---------- unlimited bag ---------- */
  function loadBag() {
    const raw = readStore("terma_bag"); if (!raw) return [];
    try { const parsed = JSON.parse(raw); if (!Array.isArray(parsed)) return []; return parsed.filter((i) => i && productById(i.id) && Number.isInteger(i.qty) && i.qty > 0).map((i) => ({ id: i.id, qty: i.qty })); } catch (e) { return []; }
  }
  function saveBag() { writeStore("terma_bag", JSON.stringify(state.bag)); }
  const bagTotal = () => state.bag.reduce((sum, item) => { const p = productById(item.id); return sum + (p ? p.price * item.qty : 0); }, 0);
  const bagCount = () => state.bag.reduce((sum, item) => sum + item.qty, 0);
  function updateBagCount() { const c = bagCount(); el.bagCount.textContent = c; el.bagCount.classList.toggle("is-empty", c === 0); }
  function addToBag(id, qty = 1) {
    const p = productById(id); if (!p) return; qty = Math.max(1, Math.floor(qty || 1));
    const existing = state.bag.find((i) => i.id === id); if (existing) existing.qty += qty; else state.bag.push({ id, qty });
    saveBag(); updateBagCount(); renderBag(); openBag();
  }
  function changeQty(id, delta) { const item = state.bag.find((i) => i.id === id); if (!item) return; item.qty += delta; if (item.qty <= 0) state.bag = state.bag.filter((i) => i.id !== id); saveBag(); updateBagCount(); renderBag(); }
  function removeFromBag(id) { state.bag = state.bag.filter((i) => i.id !== id); saveBag(); updateBagCount(); renderBag(); }
  function renderBag() {
    updateBagCount();
    if (!state.bag.length) {
      el.bagBody.innerHTML = `<div class="bag-empty"><div class="bag-empty__icon"><svg aria-hidden="true"><use href="#i-bag"></use></svg></div><p class="bag-empty__msg"><span class="tib" lang="bo">${esc(tib("bag.empty"))}</span><span class="loc">${esc(t("bag.empty"))}</span></p><button type="button" class="btn btn--ghost" data-bag-continue><span class="tib" lang="bo">${esc(tib("bag.continue"))}</span><span class="loc">${esc(t("bag.continue"))}</span></button></div>`;
      el.bagFoot.hidden = true; el.bagFoot.innerHTML = ""; return;
    }
    el.bagFoot.hidden = false; const lang = state.lang;
    el.bagBody.innerHTML = state.bag.map((item) => {
      const p = productById(item.id); const name = p.name[lang] || p.name.zh; const hasGallery = !!p.gallery;
      const thumb = hasGallery ? `<img src="${framePath(p.id, 0)}" alt="${esc(name)}" loading="lazy">` : `<span class="bag-pending-thumb ph--${p.category}">${categoryMotif(p.category)}</span>`;
      return `<div class="bag-item" data-bag-item="${p.id}">
        <div class="bag-item__thumb${hasGallery ? "" : " is-pending"}">${thumb}</div>
        <div class="bag-item__info"><div class="bag-item__name"><span class="tib" lang="bo">${esc(p.tibName)}</span><span class="loc">${esc(name)}</span></div><div class="bag-item__price">¥ ${formatNum(p.price)}</div>
          <div class="bag-item__controls"><button type="button" class="qty-btn" data-bag-dec="${p.id}" aria-label="−"><svg aria-hidden="true"><use href="#i-minus"></use></svg></button><span class="qty-value">${item.qty}</span><button type="button" class="qty-btn" data-bag-inc="${p.id}" aria-label="+"><svg aria-hidden="true"><use href="#i-plus"></use></svg></button></div>
        </div>
        <div class="bag-item__side"><button type="button" class="bag-item__remove" data-bag-remove="${p.id}" aria-label="${esc((A11Y[lang] || A11Y.zh).remove)}"><svg aria-hidden="true"><use href="#i-close"></use></svg></button><span class="bag-item__sub">¥ ${formatNum(p.price * item.qty)}</span></div>
      </div>`;
    }).join("");
    el.bagFoot.innerHTML = `<div class="bag-subtotal"><div class="bag-subtotal__label"><span class="tib" lang="bo">${esc(tib("bag.subtotal"))}</span><span class="loc">${esc(t("bag.subtotal"))}</span></div><div class="bag-subtotal__value"><small>CNY</small><span>¥</span><span>${formatNum(bagTotal())}</span></div></div><button type="button" class="btn btn--gold" data-bag-checkout><span class="tib" lang="bo">${esc(tib("bag.checkout"))}</span><span class="loc">${esc(t("bag.checkout"))}</span></button><p class="bag-note"><span class="tib" lang="bo">${esc(tib("bag.note"))}</span><span class="loc">${esc(t("bag.note"))}</span></p>`;
  }
  function openBag() { if (state.bagCloseTimer) { window.clearTimeout(state.bagCloseTimer); state.bagCloseTimer = null; } state.bagLastFocus = document.activeElement; renderBag(); el.bagDrawer.hidden = false; state.ui.bag = true; syncScrollLock(); window.requestAnimationFrame(() => { el.bagDrawer.classList.add("is-open"); window.setTimeout(() => { try { el.bagClose.focus({ preventScroll: true }); } catch (e) { el.bagClose.focus(); } }, 120); }); }
  function closeBag() { if (!state.ui.bag) return; el.bagDrawer.classList.remove("is-open"); state.ui.bag = false; syncScrollLock(); const last = state.bagLastFocus; state.bagCloseTimer = window.setTimeout(() => { el.bagDrawer.hidden = true; state.bagCloseTimer = null; if (last && document.contains(last) && typeof last.focus === "function") { try { last.focus({ preventScroll: true }); } catch (e) { last.focus(); } } }, 450); }
  function initBag() {
    el.bagTrigger.addEventListener("click", openBag); el.bagClose.addEventListener("click", closeBag); $("[data-bag-close]", el.bagDrawer).addEventListener("click", closeBag);
    el.bagDrawer.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-bag-inc]"); if (inc) { changeQty(inc.dataset.bagInc, 1); return; }
      const dec = e.target.closest("[data-bag-dec]"); if (dec) { changeQty(dec.dataset.bagDec, -1); return; }
      const rem = e.target.closest("[data-bag-remove]"); if (rem) { removeFromBag(rem.dataset.bagRemove); return; }
      const cont = e.target.closest("[data-bag-continue]"); if (cont) { closeBag(); return; }
      if (e.target.closest("[data-bag-checkout]")) showToast("bag.checkoutToast");
    });
  }

  /* ---------- toast / newsletter ---------- */
  function showToast(key) { if (state.toastTimer) window.clearTimeout(state.toastTimer); if (state.toastHideTimer) window.clearTimeout(state.toastHideTimer); el.toastTib.textContent = tib(key); el.toastLoc.textContent = t(key); el.toast.hidden = false; window.requestAnimationFrame(() => el.toast.classList.add("is-visible")); state.toastTimer = window.setTimeout(() => { el.toast.classList.remove("is-visible"); state.toastHideTimer = window.setTimeout(() => { el.toast.hidden = true; }, 380); }, 3600); }
  function initNewsletter() {
    if (!el.newsletterForm) return;
    el.newsletterForm.addEventListener("submit", (e) => { e.preventDefault(); const email = el.newsletterEmail.value.trim(); const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); if (!valid) { el.newsletterEmail.setAttribute("aria-invalid", "true"); el.newsletterEmail.reportValidity(); return; } el.newsletterEmail.removeAttribute("aria-invalid"); el.newsletterEmail.value = ""; showToast("newsletter.success"); });
    el.newsletterEmail.addEventListener("input", () => el.newsletterEmail.removeAttribute("aria-invalid"));
  }

  /* ---------- mobile menu ---------- */
  function openMobileMenu() { state.mobileLastFocus = document.activeElement; el.mobileMenu.hidden = false; state.ui.mobile = true; el.menuToggle.setAttribute("aria-expanded", "true"); syncScrollLock(); window.requestAnimationFrame(() => { el.mobileMenu.classList.add("is-open"); const first = $("a[data-mobile-link]", el.mobileMenu); if (first) first.focus({ preventScroll: true }); }); }
  function closeMobileMenu(restoreFocus = true) { if (!state.ui.mobile) return; el.mobileMenu.classList.remove("is-open"); state.ui.mobile = false; el.menuToggle.setAttribute("aria-expanded", "false"); syncScrollLock(); window.setTimeout(() => { if (!state.ui.mobile) el.mobileMenu.hidden = true; }, 350); if (restoreFocus) { const last = state.mobileLastFocus || el.menuToggle; try { last.focus({ preventScroll: true }); } catch (e) { /* ignore */ } } }
  function initMobileMenu() { el.menuToggle.addEventListener("click", openMobileMenu); el.mobileClose.addEventListener("click", () => closeMobileMenu()); $$("[data-mobile-link]", el.mobileMenu).forEach((link) => link.addEventListener("click", () => closeMobileMenu(false))); }

  /* ---------- keyboard ---------- */
  function focusables(container) { return $$('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])', container).filter((n) => n.offsetParent !== null && !n.hidden); }
  function trapTab(e, container) { if (e.key !== "Tab") return; const items = focusables(container); if (!items.length) return; const first = items[0], last = items[items.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  function initGlobalKeys() {
    document.addEventListener("click", (e) => {
      if (!el.langWrap.contains(e.target)) closeLangMenu();
      const nameLink = e.target.closest(".product-name[data-href]"); if (nameLink) { window.location.href = nameLink.dataset.href; }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { if (el.langWrap.classList.contains("is-open")) { closeLangMenu(); el.langTrigger.focus(); return; } if (state.ui.bag) { closeBag(); return; } if (state.ui.mobile) { closeMobileMenu(); return; } }
      if (state.ui.bag) { trapTab(e, $(".drawer__panel", el.bagDrawer)); return; }
      if (el.body.dataset.page === "product" && pstate.mode === "gallery" && !state.ui.bag) { if (e.key === "ArrowLeft") { e.preventDefault(); setProductFrame(pstate.index - 1); } if (e.key === "ArrowRight") { e.preventDefault(); setProductFrame(pstate.index + 1); } }
    });
  }

  /* ---------- init ---------- */
  function init() {
    const saved = readStore("terma_lang"); state.lang = saved && LOC[saved] ? saved : "zh"; state.bag = loadBag();
    buildLangMenu();
    applyStaticI18n();
    initHero();
    renderProductGrids();
    renderBag();
    initShopFilters();
    if (el.body.dataset.page === "product") initProductPage();
    setupReveal();
    initBag(); initNewsletter(); initMobileMenu(); initGlobalKeys();
    updateDocumentTitle();
    el.langTrigger.addEventListener("click", (e) => { e.stopPropagation(); if (el.langWrap.classList.contains("is-open")) closeLangMenu(); else openLangMenu(); });
    $$("#langMenu button").forEach((btn) => btn.addEventListener("click", () => { setLanguage(btn.dataset.lang); el.langTrigger.focus(); }));
    window.addEventListener("scroll", onScroll, { passive: true }); window.addEventListener("resize", onScroll, { passive: true }); onScroll();
    window.dispatchEvent(new CustomEvent("terma:ready", { detail: { lang: state.lang } }));
  }
  window.TERMA_APP = { getLang: () => state.lang, showToast, formatNum, esc };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
