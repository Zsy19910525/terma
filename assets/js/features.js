/* ------------------------------------------------------------------
   TERMA · Faith features layer
   108 Prayer Lamps · live news · sacred & landscape editorial topics
------------------------------------------------------------------- */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const FUI = window.TERMA_FEATURE_UI || { ui: {}, tib: {} };
  const EDIT = window.TERMA_EDITORIAL || null;
  const lang = () => (window.TERMA_APP && window.TERMA_APP.getLang()) || document.documentElement.dataset.lang || "zh";
  const ft = (key) => { const l = lang(); return (FUI.ui[l] && FUI.ui[l][key]) || FUI.ui.en[key] || FUI.ui.zh[key] || key; };
  const ftTib = (key) => FUI.tib[key] || "";
  const pick = (obj) => (obj && (obj[lang()] || obj.en || obj.zh)) || "";
  const fmt = (n) => new Intl.NumberFormat("en-US").format(n);
  const svg = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"></use></svg>`;
  const ICON_LAMP = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6c3.5 4.8 6 8.2 6 12.1 0 3.7-2.6 6.3-6 6.3s-6-2.6-6-6.3C18 14.2 20.5 10.8 24 6Z"/><path d="M13 28c3.4 0 5.3 1.8 5.3 4.3S16.4 36.6 13 36.6h22c-3.4 0-5.3-1.8-5.3-4.3S31.6 28 35 28"/><path d="M10 41h28M16 45h16"/></svg>';
  const ICON_GIFT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="8.5" width="17" height="4" rx=".6"/><path d="M5 12.5v7.5h14v-7.5M12 8.5V20"/><path d="M12 8.5C10.5 5.5 6.8 4 6.2 6.2 5.8 7.8 9 8.5 12 8.5Zm0 0c1.5-3 5.2-4.5 5.8-2.3.4 1.6-2.8 2.3-5.8 2.3Z"/></svg>';

  /* ═══════════════ 1 · PRAYER LAMPS ═══════════════ */
  const BLESS_KEY = "terma_blessing_v2";
  const DEFAULT_BLESS = { currentUser: null, accounts: {}, globalCount: 128600 };
  let bless = loadBless();
  function loadBless() { try { const raw = localStorage.getItem(BLESS_KEY); if (raw) { const d = JSON.parse(raw); if (d && d.accounts) return Object.assign({}, DEFAULT_BLESS, d); } } catch (e) { /* ignore */ } return JSON.parse(JSON.stringify(DEFAULT_BLESS)); }
  function saveBless() { try { localStorage.setItem(BLESS_KEY, JSON.stringify(bless)); } catch (e) { /* ignore */ } }
  function todayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
  function account() { return bless.currentUser ? bless.accounts[bless.currentUser] : null; }

  function renderBlessing() {
    const mount = $("#blessingMount"); if (!mount) return;
    const acc = account(); const count = acc ? acc.count || 0 : 0; const goal = 108; const capped = Math.min(count, goal); const pct = Math.round((capped / goal) * 100); const remaining = Math.max(0, goal - count); const doneToday = !!(acc && acc.lastDate === todayKey()); const unlocked = count >= goal; const claimed = !!(acc && acc.claimed);
    const btnLabel = doneToday ? ft("bless.todayDone") : ft("bless.button"); const btnTib = doneToday ? ftTib("bless.todayDone") : ftTib("bless.button");
    mount.innerHTML = `
      <section class="blessing" aria-labelledby="blessTitle">
        <div class="blessing__glow" aria-hidden="true"></div>
        <div class="blessing__watermark tib" aria-hidden="true" lang="bo">སྨོན་ལམ།</div>
        <div class="wrap blessing__inner">
          <div class="blessing__copy">
            <p class="eyebrow"><span class="tib" lang="bo">${esc(ftTib("bless.eyebrow"))}</span><span class="eyebrow__loc loc">${esc(ft("bless.eyebrow"))}</span></p>
            <h2 class="blessing__title" id="blessTitle"><span class="tib" lang="bo">${esc(ftTib("bless.title"))}</span><span class="loc display">${esc(ft("bless.title"))}</span></h2>
            <p class="blessing__sub"><span class="tib" lang="bo">${esc(ftTib("bless.subtitle"))}</span><span class="loc">${esc(ft("bless.subtitle"))}</span></p>
            <p class="blessing__intro"><span class="tib" lang="bo">${esc(ftTib("bless.intro"))}</span><span class="loc">${esc(ft("bless.intro"))}</span></p>
          </div>
          <div class="blessing__panel" id="blessPanel">
            <div class="blessing__lamp-zone">
              <div class="blessing__halo" aria-hidden="true"></div>
              <div class="blessing__lamp" aria-hidden="true">${ICON_LAMP}<span class="blessing__flame"></span></div>
              <div class="blessing__count-main"><span class="blessing__label"><span class="tib" lang="bo">${esc(ftTib("bless.countLabel"))}</span><span class="loc">${esc(ft("bless.countLabel"))}</span></span><div class="blessing__count-value"><strong id="blessGlobal">${fmt(bless.globalCount)}</strong><span class="blessing__unit"><span class="tib" lang="bo">${esc(ftTib("bless.countUnit"))}</span><span class="loc">${esc(ft("bless.countUnit"))}</span></span></div></div>
            </div>
            <div class="blessing__action-zone">
              <button type="button" class="btn btn--gold blessing__btn${doneToday ? " is-done" : ""}" id="blessBtn" ${doneToday ? "disabled" : ""}>${ICON_LAMP}<span class="blessing__btn-txt"><span class="tib" lang="bo">${esc(btnTib)}</span><span class="loc">${esc(btnLabel)}</span></span></button>
              <p class="blessing__daily"><span class="tib" lang="bo">${esc(ftTib("bless.dailyNote"))}</span><span class="loc">${esc(ft("bless.dailyNote"))}</span></p>
              <div class="blessing__user">${bless.currentUser ? `<span class="blessing__user-name"><span class="tib" lang="bo">${esc(ftTib("bless.loggedInAs"))}</span><span class="loc">${esc(ft("bless.loggedInAs"))} · ${esc(bless.currentUser)}</span></span><button type="button" class="blessing__link" id="blessLogout"><span class="tib" lang="bo">${esc(ftTib("bless.logout"))}</span><span class="loc">${esc(ft("bless.logout"))}</span></button>` : `<span class="blessing__login-note"><span class="tib" lang="bo">${esc(ftTib("bless.loginRequired"))}</span><span class="loc">${esc(ft("bless.loginRequired"))}</span></span>`}</div>
              <p class="blessing__status" id="blessStatus" aria-live="polite">${doneToday ? `<span class="tib" lang="bo">${esc(ftTib("bless.alreadyToday"))}</span><span class="loc">${esc(ft("bless.alreadyToday"))}</span>` : ""}</p>
            </div>
            <div class="blessing__progress">
              <div class="blessing__progress-head"><span class="blessing__my"><span class="tib" lang="bo">${esc(ftTib("bless.myLabel"))}</span><span class="loc">${esc(ft("bless.myLabel"))} · ${capped} / ${goal}</span></span><span class="blessing__remaining"><span class="tib" lang="bo">${esc(ftTib("bless.remaining").replace("{n}", remaining))}</span><span class="loc">${esc(ft("bless.remaining").replace("{n}", remaining))}</span></span></div>
              <div class="blessing__bar" role="progressbar" aria-valuemin="0" aria-valuemax="108" aria-valuenow="${capped}"><span class="blessing__bar-fill" style="width:${pct}%"></span><i class="blessing__bar-marker"></i></div>
            </div>
            <div class="blessing__gift${unlocked ? " is-unlocked" : ""}"><div class="blessing__gift-icon">${ICON_GIFT}</div><div class="blessing__gift-copy"><span class="blessing__gift-title"><span class="tib" lang="bo">${esc(ftTib("bless.giftTitle"))}</span><span class="loc">${esc(ft("bless.giftTitle"))}</span></span><span class="blessing__gift-text"><span class="tib" lang="bo">${esc(unlocked ? ftTib("bless.giftUnlocked") : ftTib("bless.giftText"))}</span><span class="loc">${esc(unlocked ? ft("bless.giftUnlocked") : ft("bless.giftText"))}</span></span></div>${unlocked ? `<button type="button" class="btn btn--ghost blessing__claim" id="blessClaim" ${claimed ? "disabled" : ""}><span class="tib" lang="bo">${esc(claimed ? ftTib("bless.giftClaimed") : ftTib("bless.giftClaim"))}</span><span class="loc">${esc(claimed ? ft("bless.giftClaimed") : ft("bless.giftClaim"))}</span></button>` : ""}</div>
          </div>
        </div>
      </section>`;
  }

  function featureToast(text) {
    let t = $("#featureToast"); if (!t) { t = document.createElement("div"); t.id = "featureToast"; t.className = "feature-toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite"); document.body.appendChild(t); }
    t.textContent = text; t.hidden = false; window.clearTimeout(t._timer); window.requestAnimationFrame(() => t.classList.add("is-visible")); t._timer = window.setTimeout(() => { t.classList.remove("is-visible"); window.setTimeout(() => { t.hidden = true; }, 320); }, 3200);
  }
  function syncFeatureLock() { const any = $$(".feature-modal.is-open").length > 0 || $$(".topic-modal.is-open").length > 0; document.documentElement.classList.toggle("no-scroll", any || document.documentElement.classList.contains("no-scroll") && any); if (!any) { const bag = $("#bagDrawer"); const mobile = $("#mobileMenu"); if (!(bag && bag.classList.contains("is-open")) && !(mobile && mobile.classList.contains("is-open"))) document.documentElement.classList.remove("no-scroll"); } }
  function closeFeatureRoot(root) { if (!root || root.hidden) return; root.classList.remove("is-open"); syncFeatureLock(); window.setTimeout(() => { if (!root.classList.contains("is-open")) root.hidden = true; }, 280); }

  function openLoginModal() {
    let root = $("#featureLogin"); if (!root) return;
    root.innerHTML = `<div class="feature-modal__backdrop" data-login-close></div><div class="feature-modal__dialog blessing-login" role="dialog" aria-modal="true" aria-labelledby="loginTitle"><button type="button" class="feature-modal__close" data-login-close aria-label="${esc(ft("bless.modalClose"))}">${svg("i-close")}</button><div class="blessing-login__icon" aria-hidden="true">${ICON_LAMP}</div><p class="blessing-login__eyebrow"><span class="tib" lang="bo">${esc(ftTib("bless.loginTitle"))}</span><span class="loc">${esc(ft("bless.loginTitle"))}</span></p><h3 id="loginTitle"><span class="tib" lang="bo">${esc(ftTib("bless.loginTitle"))}</span><span class="loc display">${esc(ft("bless.loginTitle"))}</span></h3><p class="blessing-login__text"><span class="tib" lang="bo">${esc(ftTib("bless.loginText"))}</span><span class="loc">${esc(ft("bless.loginText"))}</span></p><form id="blessLoginForm" novalidate><label for="blessName"><span class="tib" lang="bo">${esc(ftTib("bless.nameLabel"))}</span><span class="loc">${esc(ft("bless.nameLabel"))}</span></label><input id="blessName" name="name" type="text" maxlength="24" autocomplete="nickname" placeholder="${esc(ft("bless.namePlaceholder"))}" required><p class="blessing-login__error" id="blessNameError" role="alert"></p><div class="blessing-login__actions"><button type="button" class="btn btn--ghost" data-login-close><span class="tib" lang="bo">${esc(ftTib("bless.cancel"))}</span><span class="loc">${esc(ft("bless.cancel"))}</span></button><button type="submit" class="btn btn--gold"><span class="tib" lang="bo">${esc(ftTib("bless.loginButton"))}</span><span class="loc">${esc(ft("bless.loginButton"))}</span></button></div></form><p class="blessing-login__note"><span class="tib" lang="bo">${esc(ftTib("bless.dailyNote"))}</span><span class="loc">${esc(ft("bless.dailyNote"))}</span></p></div>`;
    root.hidden = false; window.requestAnimationFrame(() => { root.classList.add("is-open"); syncFeatureLock(); const inp = $("#blessName"); if (inp) inp.focus(); });
  }
  function closeLoginModal() { closeFeatureRoot($("#featureLogin")); }
  function doBless() {
    if (!bless.currentUser) { openLoginModal(); return; }
    const acc = account(); const today = todayKey();
    if (acc.lastDate === today) { featureToast(ft("bless.alreadyToday")); return; }
    acc.count = (acc.count || 0) + 1; acc.lastDate = today; bless.globalCount = (bless.globalCount || 128600) + 1; saveBless(); renderBlessing();
    const panel = $("#blessPanel"); if (panel) { panel.classList.remove("is-lighting"); void panel.offsetWidth; panel.classList.add("is-lighting"); }
    featureToast(acc.count >= 108 ? ft("bless.giftUnlocked") : ft("bless.success"));
  }
  function initBlessing() {
    if (!$("#blessingMount")) return; renderBlessing();
    const mount = $("#blessingMount");
    mount.addEventListener("click", (e) => {
      if (e.target.closest("#blessBtn")) { doBless(); return; }
      if (e.target.closest("#blessLogout")) { bless.currentUser = null; saveBless(); renderBlessing(); return; }
      if (e.target.closest("#blessClaim")) { const acc = account(); if (!acc || (acc.count || 0) < 108 || acc.claimed) return; acc.claimed = true; saveBless(); renderBlessing(); featureToast(ft("bless.claimSuccess")); return; }
    });
    let root = $("#featureLogin");
    root.addEventListener("click", (e) => { if (e.target.closest("[data-login-close]")) closeLoginModal(); });
    root.addEventListener("submit", (e) => {
      if (!e.target.matches("#blessLoginForm")) return; e.preventDefault(); const inp = $("#blessName"); const name = (inp.value || "").trim(); const err = $("#blessNameError");
      if (!name) { inp.setAttribute("aria-invalid", "true"); err.textContent = ft("bless.nameLabel") + " · " + ft("bless.loginRequired"); inp.focus(); return; }
      if (!bless.accounts[name]) bless.accounts[name] = { count: 0, lastDate: null, claimed: false };
      bless.currentUser = name; saveBless(); closeLoginModal(); renderBlessing(); doBless();
    });
  }

  /* ═══════════════ 2 · NEWS ═══════════════ */
  const newsState = { items: null, updatedAt: null, loading: false, timer: null, openId: null };
  function localeCode() { return document.documentElement.lang || "zh-CN"; }
  function fmtDate(v, withTime = false) { try { const d = new Date(v); const opts = withTime ? { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" } : { year: "numeric", month: "short", day: "numeric" }; return new Intl.DateTimeFormat(localeCode(), opts).format(d); } catch (e) { return String(v || ""); } }
  function newsItem(id) { return (newsState.items || []).find((n) => n.id === id); }
  function renderNews() {
    const mount = $("#newsMount"); if (!mount) return;
    const items = newsState.items || (EDIT ? EDIT.news : []); const featured = items[0]; if (!featured) return;
    const fLoc = pick(featured.loc);
    const list = items.slice(1).map((n) => { const l = pick(n.loc); return `<button type="button" class="news-item" data-news-id="${esc(n.id)}"><span class="news-item__thumb"><img src="${esc(n.image)}" alt="" loading="lazy"></span><span class="news-item__body"><span class="news-item__meta"><span class="news-cat">${esc(ft("news.cat." + n.category))}</span><i></i><time datetime="${esc(n.date)}">${esc(fmtDate(n.date))}</time></span><span class="news-item__title"><span class="tib" lang="bo">${esc(n.tib)}</span><span class="loc display">${esc(l.title)}</span></span></span>${svg("i-arrow", "news-item__arrow")}</button>`; }).join("");
    mount.innerHTML = `<header class="news-head"><div class="news-head__copy"><p class="eyebrow"><span class="tib" lang="bo">${esc(ftTib("news.eyebrow"))}</span><span class="eyebrow__loc loc">${esc(ft("news.eyebrow"))}</span></p><h2 class="section-title"><span class="tib" lang="bo">${esc(ftTib("news.title"))}</span><span class="section-title__loc loc display">${esc(ft("news.title"))}</span></h2><p class="news-head__intro"><span class="tib" lang="bo">${esc(ftTib("news.intro"))}</span><span class="loc">${esc(ft("news.intro"))}</span></p></div><div class="news-tools"><span class="news-updated"><span class="tib" lang="bo">${esc(ftTib("news.updated"))}</span><span class="loc">${esc(ft("news.updated"))} · ${esc(newsState.updatedAt ? fmtDate(newsState.updatedAt, true) : "—")}</span></span><button type="button" class="news-refresh${newsState.loading ? " is-loading" : ""}" id="newsRefresh">${svg("i-rotate")}<span class="news-refresh__txt"><span class="tib" lang="bo">${esc(ftTib("news.refresh"))}</span><span class="loc">${esc(ft("news.refresh"))}</span></span></button></div></header>
      <div class="news-layout"><button type="button" class="news-featured" data-news-id="${esc(featured.id)}"><span class="news-featured__media"><img src="${esc(featured.image)}" alt="" loading="lazy"><span class="news-featured__shade"></span><span class="news-cat news-cat--glass">${esc(ft("news.cat." + featured.category))}</span><span class="news-featured__read">${svg("i-arrow")}</span></span><span class="news-featured__body"><span class="news-featured__meta"><time datetime="${esc(featured.date)}">${esc(fmtDate(featured.date))}</time><i></i><span>${esc(featured.source)}</span></span><span class="news-featured__title"><span class="tib" lang="bo">${esc(featured.tib)}</span><span class="loc display">${esc(fLoc.title)}</span></span><span class="news-featured__summary"><span class="loc">${esc(fLoc.summary)}</span></span><span class="news-featured__more"><span class="tib" lang="bo">${esc(ftTib("news.readMore"))}</span><span class="loc">${esc(ft("news.readMore"))}</span>${svg("i-arrow")}</span></span></button><div class="news-list">${list}</div></div><p class="news-demo-note"><span class="tib" lang="bo">${esc(ftTib("news.demoNote"))}</span><span class="loc">${esc(ft("news.demoNote"))}</span></p>`;
  }
  async function loadNews(manual = false) {
    if (newsState.loading) return; newsState.loading = true; const btn = $("#newsRefresh"); if (btn) btn.classList.add("is-loading");
    if (location.protocol === "file:") { newsState.loading = false; if (btn) btn.classList.remove("is-loading"); if (manual) featureToast(ft("news.demoNote")); return; }
    try {
      const res = await fetch("assets/data/news.json", { cache: "no-store" }); if (!res.ok) throw new Error("news fetch " + res.status); const data = await res.json(); if (!data || !Array.isArray(data.items) || !data.items.length) throw new Error("invalid news data");
      newsState.items = data.items; newsState.updatedAt = data.updatedAt || new Date().toISOString();
      if (manual) featureToast(ft("news.refreshSuccess"));
    } catch (e) { if (!newsState.items && EDIT) { newsState.items = EDIT.news; newsState.updatedAt = new Date().toISOString(); } }
    newsState.loading = false; renderNews();
  }
  function openNewsModal(id) {
    const n = newsItem(id); if (!n) return; newsState.openId = id; const root = $("#featureNews"); const l = pick(n.loc);
    root.innerHTML = `<div class="feature-modal__backdrop" data-news-close></div><div class="feature-modal__dialog news-modal" role="dialog" aria-modal="true" aria-labelledby="newsModalTitle"><button type="button" class="feature-modal__close" data-news-close aria-label="${esc(ft("topics.close"))}">${svg("i-close")}</button><div class="news-modal__media"><img src="${esc(n.image)}" alt=""></div><div class="news-modal__body"><div class="news-modal__meta"><span class="news-cat">${esc(ft("news.cat." + n.category))}</span><time datetime="${esc(n.date)}">${esc(fmtDate(n.date))}</time></div><h3 id="newsModalTitle"><span class="tib" lang="bo">${esc(n.tib)}</span><span class="loc display">${esc(l.title)}</span></h3><p class="news-modal__summary">${esc(l.summary)}</p><div class="news-modal__source"><span class="news-modal__source-label"><span class="tib" lang="bo">${esc(ftTib("news.source"))}</span><span class="loc">${esc(ft("news.source"))} · ${esc(n.source)}</span></span><a class="btn btn--ghost btn--small" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer"><span class="tib" lang="bo">${esc(ftTib("news.original"))}</span><span class="loc">${esc(ft("news.original"))}</span>${svg("i-arrow")}</a></div><p class="news-modal__note"><span class="tib" lang="bo">${esc(ftTib("news.demoNote"))}</span><span class="loc">${esc(ft("news.demoNote"))}</span></p></div></div>`;
    root.hidden = false; window.requestAnimationFrame(() => { root.classList.add("is-open"); syncFeatureLock(); root.querySelector(".feature-modal__close")?.focus(); });
  }
  function initNews() {
    const mount = $("#newsMount"); if (!mount) return; if (!EDIT) return;
    newsState.items = EDIT.news; newsState.updatedAt = new Date().toISOString(); renderNews(); loadNews(false); newsState.timer = window.setInterval(() => { if (!document.hidden) loadNews(false); }, 300000);
    mount.addEventListener("click", (e) => { if (e.target.closest("#newsRefresh")) { loadNews(true); return; } const item = e.target.closest("[data-news-id]"); if (item) openNewsModal(item.dataset.newsId); });
    const root = $("#featureNews"); root.addEventListener("click", (e) => { if (e.target.closest("[data-news-close]")) { closeFeatureRoot(root); newsState.openId = null; } });
  }

  /* ═══════════════ 3 · TOPIC STORIES (sacred / land) ═══════════════ */
  const topicState = { kind: null, id: null, index: 0, lightbox: false };
  function topicList(kind) { return (EDIT && EDIT[kind]) || []; }
  function currentTopic() { return topicList(topicState.kind).find((t) => t.id === topicState.id); }
  function renderTopics(kind) {
    const mount = $(`#topicMount[data-kind="${kind}"]`); if (!mount || !EDIT) return;
    const isSacred = kind === "sacred"; const title = ft(isSacred ? "topics.sacredTitle" : "topics.landTitle"); const intro = ft(isSacred ? "topics.sacredIntro" : "topics.landIntro"); const tibTitle = ftTib(isSacred ? "topics.sacredTitle" : "topics.landTitle"); const tibIntro = ftTib(isSacred ? "topics.sacredIntro" : "topics.landIntro");
    const cards = topicList(kind).map((t, i) => { const l = pick(t.loc); const img = t.images[0].src; return `<article class="topic-card" data-topic-id="${esc(t.id)}" data-topic-kind="${kind}" style="--delay:${(i % 3) * 0.07}s"><button type="button" class="topic-card__media" data-open-topic aria-label="${esc(l.title)}"><img src="${esc(img)}" alt="" loading="lazy" decoding="async"><span class="topic-card__shade"></span><span class="topic-card__num" aria-hidden="true">${esc(t.num)}</span><span class="topic-card__meta">${esc(l.meta)}</span><span class="topic-card__peek">${svg("i-arrow")}</span></button><div class="topic-card__body"><h3 class="topic-card__title"><span class="tib" lang="bo">${esc(t.tibTitle)}</span><span class="loc display">${esc(l.title)}</span></h3><p class="topic-card__sub"><span class="tib" lang="bo">${esc(t.tibSub)}</span><span class="loc">${esc(l.subtitle)}</span></p><button type="button" class="topic-card__more" data-open-topic><span class="topic-card__more-txt"><span class="tib" lang="bo">${esc(ftTib("topics.readMore"))}</span><span class="loc">${esc(ft("topics.readMore"))}</span></span>${svg("i-arrow")}</button></div></article>`; }).join("");
    mount.innerHTML = `<header class="topics-head"><div><p class="eyebrow"><span class="tib" lang="bo">${esc(isSacred ? ftTib("topics.sacredHeroEyebrow") : ftTib("topics.landHeroEyebrow"))}</span><span class="eyebrow__loc loc">${esc(isSacred ? ft("topics.sacredHeroEyebrow") : ft("topics.landHeroEyebrow"))}</span></p><h2 class="section-title"><span class="tib" lang="bo">${esc(tibTitle)}</span><span class="section-title__loc loc display">${esc(title)}</span></h2></div><p class="topics-head__intro"><span class="tib" lang="bo">${esc(tibIntro)}</span><span class="loc">${esc(intro)}</span></p></header><div class="topic-grid">${cards}</div>`;
  }
  function updateTopicGallery(index) {
    const t = currentTopic(); if (!t) return; const total = t.images.length; topicState.index = ((index % total) + total) % total; const i = topicState.index; const im = t.images[i]; const l = pick(t.loc); const cap = l.images[i].caption;
    const main = $("#topicMainImage"); if (main) { main.src = im.src; main.alt = cap; } const capTib = $("#topicCaptionTib"); if (capTib) capTib.textContent = im.tib; const capLoc = $("#topicCaptionLoc"); if (capLoc) capLoc.textContent = cap; const cur = $("#topicCounter"); if (cur) cur.textContent = String(i + 1).padStart(2, "0"); const tot = $("#topicTotal"); if (tot) tot.textContent = String(total).padStart(2, "0");
    $$("#topicThumbs [data-topic-image]").forEach((b) => { const on = Number(b.dataset.topicImage) === i; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
  }
  function renderTopicModal() {
    const t = currentTopic(); if (!t) return; const root = $("#featureTopic"); const l = pick(t.loc); const i = topicState.index; const im = t.images[i]; const cap = l.images[i].caption; const isSacred = topicState.kind === "sacred";
    const thumbs = t.images.map((img, idx) => `<button type="button" class="topic-thumb${idx === i ? " is-active" : ""}" data-topic-image="${idx}" role="tab" aria-selected="${idx === i ? "true" : "false"}" aria-label="${esc(l.images[idx].caption)}"><img src="${esc(img.src)}" alt="" loading="lazy"></button>`).join("");
    const sections = l.sections.map((s, idx) => `<section class="topic-section"><h3 class="topic-section__title"><span class="tib" lang="bo">${esc(t.sections ? "" : "")}</span><span class="loc">${esc(s.heading)}</span></h3><p class="topic-section__body">${esc(s.body)}</p></section>`).join("");
    root.innerHTML = `<div class="topic-modal__backdrop" data-topic-close></div><div class="topic-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="topicModalTitle"><button type="button" class="topic-modal__close feature-modal__close" data-topic-close aria-label="${esc(ft("topics.close"))}">${svg("i-close")}</button><div class="topic-modal__gallery"><div class="topic-modal__main"><button type="button" class="topic-main-btn" data-lightbox-open aria-label="${esc(ft("topics.viewImage"))}"><img id="topicMainImage" src="${esc(im.src)}" alt="${esc(cap)}"></button><button type="button" class="pm-arrow pm-arrow--prev topic-arrow" data-topic-step="-1" aria-label="${esc(ft("topics.prev"))}">${svg("i-left")}</button><button type="button" class="pm-arrow pm-arrow--next topic-arrow" data-topic-step="1" aria-label="${esc(ft("topics.next"))}">${svg("i-right")}</button><div class="topic-counter"><span id="topicCounter">${String(i + 1).padStart(2, "0")}</span><i>/</i><span id="topicTotal">${String(t.images.length).padStart(2, "0")}</span></div><div class="topic-caption"><span class="tib" lang="bo" id="topicCaptionTib">${esc(im.tib)}</span><span class="loc" id="topicCaptionLoc">${esc(cap)}</span></div></div><div class="topic-thumbs" id="topicThumbs" role="tablist">${thumbs}</div></div><article class="topic-modal__article"><div class="topic-kicker"><span class="topic-kicker__num">${esc(t.num)}</span><span class="topic-kicker__line"></span><span class="topic-kicker__meta">${esc(l.meta)}</span></div><h2 class="topic-modal__title" id="topicModalTitle"><span class="tib" lang="bo">${esc(t.tibTitle)}</span><span class="loc display">${esc(l.title)}</span></h2><p class="topic-modal__sub"><span class="tib" lang="bo">${esc(t.tibSub)}</span><span class="loc">${esc(l.subtitle)}</span></p><p class="topic-modal__summary">${esc(l.summary)}</p><div class="topic-sections">${l.sections.map((s, idx) => `<section class="topic-section"><h3 class="topic-section__title"><span class="tib" lang="bo">${esc((t.sectionTib && t.sectionTib[idx]) || "")}</span><span class="loc">${esc(s.heading)}</span></h3><p class="topic-section__body">${esc(s.body)}</p></section>`).join("")}</div><div class="topic-modal__foot"><button type="button" class="btn btn--ghost btn--small" data-topic-close><span class="tib" lang="bo">${esc(ftTib("topics.close"))}</span><span class="loc">${esc(ft("topics.close"))}</span></button></div></article></div>`;
  }
  function openTopic(kind, id) {
    const list = topicList(kind); const t = list.find((x) => x.id === id); if (!t) return; topicState.kind = kind; topicState.id = id; topicState.index = 0; const root = $("#featureTopic"); renderTopicModal(); root.hidden = false; window.requestAnimationFrame(() => { root.classList.add("is-open"); syncFeatureLock(); root.querySelector(".topic-modal__close")?.focus(); });
  }
  function renderLightbox() {
    const t = currentTopic(); if (!t) return; const root = $("#featureLightbox"); const l = pick(t.loc); const i = topicState.index; const im = t.images[i];
    root.innerHTML = `<div class="feature-modal__backdrop lightbox__backdrop" data-lightbox-close></div><div class="lightbox__dialog" role="dialog" aria-modal="true" aria-label="${esc(ft("topics.gallery"))}"><button type="button" class="feature-modal__close lightbox__close" data-lightbox-close aria-label="${esc(ft("topics.close"))}">${svg("i-close")}</button><button type="button" class="pm-arrow pm-arrow--prev lightbox__arrow" data-lightbox-step="-1" aria-label="${esc(ft("topics.prev"))}">${svg("i-left")}</button><img src="${esc(im.src)}" alt="${esc(l.images[i].caption)}"><button type="button" class="pm-arrow pm-arrow--next lightbox__arrow" data-lightbox-step="1" aria-label="${esc(ft("topics.next"))}">${svg("i-right")}</button><div class="lightbox__caption"><span class="tib" lang="bo">${esc(im.tib)}</span><span class="loc">${esc(l.images[i].caption)}</span><span class="lightbox__counter">${i + 1} / ${t.images.length}</span></div></div>`;
  }
  function openLightbox() { topicState.lightbox = true; const root = $("#featureLightbox"); renderLightbox(); root.hidden = false; window.requestAnimationFrame(() => { root.classList.add("is-open"); root.querySelector(".lightbox__close")?.focus(); }); }
  function closeLightbox() { const root = $("#featureLightbox"); if (!root || root.hidden) return; topicState.lightbox = false; root.classList.remove("is-open"); window.setTimeout(() => { if (!root.classList.contains("is-open")) root.hidden = true; }, 260); }
  function stepTopic(dir) { const t = currentTopic(); if (!t) return; updateTopicGallery(topicState.index + dir); if (topicState.lightbox) renderLightbox(); }
  function initTopics(kind) {
    const mount = $(`#topicMount[data-kind="${kind}"]`); if (!mount || !EDIT) return; renderTopics(kind);
    mount.addEventListener("click", (e) => { const card = e.target.closest("[data-open-topic]"); if (!card) return; const wrap = card.closest("[data-topic-id]"); if (wrap) openTopic(kind, wrap.dataset.topicId); });
    const root = $("#featureTopic");
    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-topic-close]")) { closeFeatureRoot(root); return; }
      const th = e.target.closest("[data-topic-image]"); if (th) { updateTopicGallery(Number(th.dataset.topicImage)); return; }
      const step = e.target.closest("[data-topic-step]"); if (step) { stepTopic(Number(step.dataset.topicStep)); return; }
      if (e.target.closest("[data-lightbox-open]")) openLightbox();
    });
    const lb = $("#featureLightbox");
    lb.addEventListener("click", (e) => { if (e.target.closest("[data-lightbox-close]")) { closeLightbox(); return; } const step = e.target.closest("[data-lightbox-step]"); if (step) stepTopic(Number(step.dataset.lightboxStep)); });
  }

  /* ═══════════════ roots / language / keyboard ═══════════════ */
  function ensureRoots() {
    const defs = [["featureLogin", "feature-modal"], ["featureNews", "feature-modal"], ["featureTopic", "topic-modal"], ["featureLightbox", "feature-modal lightbox"]];
    defs.forEach(([id, cls]) => { if (document.getElementById(id)) return; const d = document.createElement("div"); d.id = id; d.className = cls; d.hidden = true; document.body.appendChild(d); });
  }
  function onLangChange() {
    renderBlessing(); if (newsState.items) renderNews(); if (EDIT) { renderTopics("sacred"); renderTopics("land"); if (topicState.id && !$("#featureTopic").hidden) renderTopicModal(); if (topicState.lightbox && !$("#featureLightbox").hidden) renderLightbox(); }
    if (newsState.openId && !$("#featureNews").hidden) openNewsModal(newsState.openId);
    closeLoginModal();
  }
  function init() {
    ensureRoots(); initBlessing(); initNews(); initTopics("sacred"); initTopics("land");
    window.addEventListener("terma:langchange", onLangChange);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (topicState.lightbox) { closeLightbox(); return; }
        const topic = $("#featureTopic"); if (topic && topic.classList.contains("is-open")) { closeFeatureRoot(topic); return; }
        const news = $("#featureNews"); if (news && news.classList.contains("is-open")) { closeFeatureRoot(news); newsState.openId = null; return; }
        const login = $("#featureLogin"); if (login && login.classList.contains("is-open")) { closeLoginModal(); return; }
      }
      if (topicState.lightbox || (topicState.id && $("#featureTopic").classList.contains("is-open"))) { if (e.key === "ArrowLeft") { e.preventDefault(); stepTopic(-1); } if (e.key === "ArrowRight") { e.preventDefault(); stepTopic(1); } }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
