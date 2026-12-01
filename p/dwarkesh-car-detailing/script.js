/* script.js — renders window.SITE (content.js) into index.html and wires up interactions.
   No business data lives in this file. */
(function () {
  "use strict";
  const SITE = window.SITE || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const slot = (name) => $(`[data-slot="${name}"]`);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function escapeHTML(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  // "*word*" -> <span class="hl">word</span> (escaped first)
  function hl(text) { return escapeHTML(text).replace(/\*([^*]+)\*/g, '<span class="hl">$1</span>'); }
  const plain = (text) => String(text || "").replace(/\*/g, "");
  const icon = (name) => {
    const ok = document.getElementById("i-" + name);
    if (!ok) console.warn("content.js: unknown icon '" + name + "', using sparkle");
    return `<svg class="icon" aria-hidden="true"><use href="#i-${ok ? name : "sparkle"}"/></svg>`;
  };
  const digits = (s) => String(s || "").replace(/\D/g, "");
  const tel = (s) => "tel:+" + (digits(s).length === 10 ? "91" + digits(s) : digits(s).replace(/^0/, "91"));
  function get(path) { return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), SITE); }
  const isExternal = (href) => /^https?:/.test(href || "");
  const linkAttrs = (href) => (isExternal(href) ? ' target="_blank" rel="noopener"' : "");

  // <picture> with a .webp sibling for .jpg/.png files
  function pic(src, alt, opts = {}) {
    const { w, h, eager, cls = "" } = opts;
    const size = w && h ? ` width="${w}" height="${h}"` : "";
    const load = eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"';
    const img = `<img src="${escapeHTML(src)}" alt="${escapeHTML(alt || "")}"${size}${load}${cls ? ` class="${cls}"` : ""}>`;
    if (!/\.(jpe?g|png)$/i.test(src || "")) return img;
    return `<picture><source srcset="${escapeHTML(src.replace(/\.(jpe?g|png)$/i, ".webp"))}" type="image/webp">${img}</picture>`;
  }
  const sparkle = (style, size, sm) => `<span class="sparkle${sm ? " sparkle--sm" : ""}" style="${style};width:${size}px;height:${size}px" aria-hidden="true">${icon("sparkle")}</span>`;
  const dotGrid = (style) => `<div class="dot-grid" style="${style}" aria-hidden="true">${"<i></i>".repeat(15)}</div>`;

  function validateSite() {
    const required = ["business.name", "business.phone", "business.whatsapp", "business.address", "hero.title", "services.items", "why.features", "results", "testimonials.items", "quote", "footer"];
    required.forEach((p) => { if (get(p) == null) console.warn("content.js: missing " + p); });
  }

  /* ---------- theme ---------- */
  function hexToHsl(hex) {
    let h = hex.replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b); let H = 0, S = 0; const L = (max + min) / 2;
    if (max !== min) { const d = max - min; S = L > .5 ? d / (2 - max - min) : d / (max + min);
      H = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; }
    return [Math.round(H), Math.round(S * 100), Math.round(L * 100)];
  }
  function applyTheme() {
    const p = get("theme.primary");
    if (!p || !/^#[0-9a-f]{3,6}$/i.test(p) || p.toLowerCase() === "#4c8c52") return;
    const [h, s, l] = hexToHsl(p); const st = document.documentElement.style;
    st.setProperty("--c-primary", p);
    st.setProperty("--c-primary-dark", `hsl(${h} ${s}% ${Math.max(l - 10, 10)}%)`);
    st.setProperty("--c-tint", `hsl(${h} 70% 96%)`);
    st.setProperty("--c-tint-2", `hsl(${h} 60% 72%)`);
    st.setProperty("--c-tint-3", `hsl(${h} 70% 90%)`);
    st.setProperty("--c-tint-border", `hsl(${h} ${Math.min(s, 45)}% 52%)`);
  }

  /* ---------- sections ---------- */
  function renderHeader() {
    const b = SITE.business, nav = SITE.nav || [], items = (SITE.services && SITE.services.items) || [];
    const dropdown = items.map((s) => `<li><a href="#quote" data-service="${escapeHTML(s.title)}">${escapeHTML(s.title)}</a></li>`).join("");
    const links = nav.map((n) => n.dropdown
      ? `<li class="nav__drop"><button class="nav__drop-btn" type="button" aria-expanded="false" aria-controls="nav-services">${escapeHTML(n.label)} ${icon("chevron-down")}</button><ul class="nav__menu" id="nav-services">${dropdown}</ul></li>`
      : `<li><a href="${escapeHTML(n.href)}">${escapeHTML(n.label)}</a></li>`).join("");
    slot("header").innerHTML = `
      <a class="header__logo" href="#hero">${b.logo ? `<img src="${escapeHTML(b.logo)}" alt="" width="48" height="48">` : ""}<span>${escapeHTML(b.name)}</span></a>
      <nav class="nav" aria-label="Main">${`<ul>${links}</ul>`}</nav>
      <a class="btn btn--pill-cta header__cta" href="#quote">Get a Free Quote <span class="btn__circle">${icon("arrow-up-right")}</span></a>
      <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icon("menu")}</button>`;
    slot("mobile-menu").innerHTML = nav.map((n) => `<a href="${escapeHTML(n.href)}">${escapeHTML(n.label)}</a>` +
      (n.dropdown ? items.map((s) => `<a class="sub" href="#quote" data-service="${escapeHTML(s.title)}">${escapeHTML(s.title)}</a>`).join("") : "")).join("") +
      `<a class="btn btn--pill-cta" href="#quote">Get a Free Quote <span class="btn__circle">${icon("arrow-up-right")}</span></a>`;
  }

  function renderHero() {
    const b = SITE.business, h = SITE.hero; if (!h) return;
    const badgeText = h.badge || `#1 ${b.category} in ${b.city}`;
    const imgs = (h.images || []).slice(0, 5);
    slot("hero").innerHTML = `
      ${sparkle("left:2%;top:10px", 64)}${sparkle("left:30%;top:60px", 36, true)}${sparkle("right:4%;top:150px", 80)}${sparkle("left:10%;top:300px", 48, true)}${sparkle("right:30%;top:250px", 32, true)}
      <div class="hero__body">
        <p class="hero__badge">${escapeHTML(badgeText)}<span class="dot" aria-hidden="true"></span><a href="${tel(b.phone)}">${escapeHTML(b.phone)}</a></p>
        <h1>${hl(h.title)}</h1>
        <div class="hero__ctas">
          <a class="btn btn--primary" href="${escapeHTML(h.primaryCta.href)}">${escapeHTML(h.primaryCta.label)}</a>
          <a class="btn btn--outline" href="${escapeHTML(h.secondaryCta.href)}">${escapeHTML(h.secondaryCta.label)} ${icon("arrow-up-right")}</a>
        </div>
      </div>
      <div class="hero__collage">${imgs.map((im, i) => `<figure class="c${i + 1}">${pic(im.src, im.alt, { w: im.w, h: im.h, eager: i === 0 })}</figure>`).join("")}</div>`;
  }

  function renderServices() {
    const s = SITE.services; if (!s) return;
    slot("services").innerHTML = `
      <div class="section-head" data-reveal><h2 id="services-title">${hl(s.title)}</h2>${s.subtitle ? `<p>${escapeHTML(s.subtitle)}</p>` : ""}</div>
      <div class="services__grid">${s.items.map((it) => `
        <a class="service-card" href="#quote" data-service="${escapeHTML(it.title)}" data-reveal>
          <div class="service-card__img">${pic(it.image, it.alt, { w: 800, h: 480 })}</div>
          <span class="icon-badge">${icon(it.icon)}</span>
          <h3>${escapeHTML(it.title)}</h3>
        </a>`).join("")}</div>
      ${s.cta ? `<div class="services__more"><a class="btn btn--outline" href="#quote" data-open-service>${escapeHTML(s.cta.label)} ${icon("arrow-up-right")}</a></div>` : ""}`;
  }

  function renderWhy() {
    const w = SITE.why; if (!w) return;
    const round = w.image && w.image.round;
    slot("why").innerHTML = `
      ${sparkle("left:2%;top:0", 72)}${sparkle("left:4%;bottom:40px", 56, true)}${sparkle("right:3%;top:45%", 64, true)}${dotGrid("right:3%;top:0")}
      <div class="section-head" data-reveal><h2 id="why-title">${hl(w.title)}</h2><p>${escapeHTML(w.text)}</p></div>
      <div class="why__stage">
        <div class="why__ring" aria-hidden="true"></div>
        <div class="why__person${round ? " is-round" : ""}">${pic(w.image.src, w.image.alt, { w: 800, h: round ? 800 : 1000 })}</div>
        <ul class="why__features">${w.features.slice(0, 4).map((f) => `<li class="feature-pill"><span class="feature-pill__icon">${icon(f.icon)}</span><span>${escapeHTML(f.label)}</span></li>`).join("")}</ul>
      </div>`;
    // on small screens the pills sit below the stage (moved, not duplicated)
    const stage = $(".why__stage"), list = $(".why__features");
    const place = () => { const wide = window.innerWidth >= 1024; if (wide && list.parentElement !== stage) stage.appendChild(list); if (!wide && list.parentElement === stage) stage.after(list); };
    place(); window.addEventListener("resize", place, { passive: true });
  }

  function renderOffer() {
    const o = SITE.offer, sec = $("#offer");
    if (!o || o.enabled === false) { sec.remove(); return; }
    slot("offer").innerHTML = `
      ${sparkle("left:0;top:45%", 56, true)}${sparkle("right:0;bottom:10%", 64, true)}
      <div class="offer__card" data-reveal>
        ${pic(o.image, "", { w: 1800, h: 600 })}
        <div class="offer__content"><h2>${hl(o.title)}</h2>
          <a class="btn btn--light" href="${escapeHTML(o.cta.href)}"${linkAttrs(o.cta.href)}>${escapeHTML(o.cta.label)}</a></div>
      </div>`;
  }

  function renderResults() {
    const r = SITE.results; if (!r) return;
    const ba = (x, def) => `<figure class="ba">${pic(x.src, x.alt, { w: 900, h: 1100 })}<figcaption class="ba__label">${escapeHTML(x.label || def)}</figcaption></figure>`;
    slot("results").innerHTML = `
      ${dotGrid("left:2%;top:0")}${sparkle("right:3%;top:20px", 56, true)}
      <div class="section-head" data-reveal><h2 id="results-title">${hl(r.title)}</h2>${r.subtitle ? `<p>${escapeHTML(r.subtitle)}</p>` : ""}</div>
      <div class="results__grid" data-reveal>
        ${ba(r.before, "Before")}${ba(r.after, "After")}
        <div class="results__gallery">${(r.gallery || []).slice(0, 3).map((g) => `<figure>${pic(g.src, g.alt, { w: 800, h: 320 })}</figure>`).join("")}</div>
      </div>
      ${r.cta ? `<div class="results__more"><a class="btn btn--outline" href="${escapeHTML(r.cta.href)}"${linkAttrs(r.cta.href)}>${escapeHTML(r.cta.label)} ${icon("arrow-up-right")}</a></div>` : ""}`;
  }

  function renderTestimonials() {
    const t = SITE.testimonials; if (!t || !t.items || !t.items.length) { $("#testimonials").remove(); return; }
    const initials = (n) => plain(n).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
    const stars = '<span class="t-card__stars" aria-label="5 out of 5 stars">' + icon("star").repeat(5) + "</span>";
    slot("testimonials").innerHTML = `
      <div class="section-head" data-reveal><h2 id="testimonials-title">${hl(t.title)}</h2></div>
      <div class="slider" data-reveal>
        <div class="slider__track" tabindex="0" aria-label="Customer reviews">${t.items.map((it) => `
          <article class="t-card"${it.demo ? ' data-demo="true"' : ""}>
            <span class="t-card__quote" aria-hidden="true">&rdquo;</span>
            <div class="t-card__avatar" aria-hidden="true">${it.photo ? pic(it.photo, "", { w: 400, h: 400 }) : escapeHTML(initials(it.name))}</div>
            <div class="t-card__body">${stars}
              <blockquote>${escapeHTML(it.text)}</blockquote>
              <p><cite>${escapeHTML(it.name)}${it.city ? ", " + escapeHTML(it.city) : ""}</cite>${t.source ? `<small>${escapeHTML(t.source)}</small>` : ""}</p>
            </div>
          </article>`).join("")}</div>
        <div class="slider__controls">
          <div class="slider__dots">${t.items.map((_, i) => `<button type="button" aria-label="Go to review ${i + 1}"></button>`).join("")}</div>
          <div class="slider__arrows"><button type="button" class="prev" aria-label="Previous review">${icon("chevron-left")}</button><button type="button" class="next" aria-label="Next review">${icon("chevron-right")}</button></div>
        </div>
      </div>`;
  }

  function renderQuote() {
    const q = SITE.quote, b = SITE.business, items = (SITE.services && SITE.services.items) || [];
    const opts = items.map((s) => `<option>${escapeHTML(s.title)}</option>`).join("") + "<option>Other</option>";
    const field = (id, label, ic, input) => `<div class="field" data-field="${id}"><label for="q-${id}">${label} <b aria-hidden="true">*</b></label><div class="field__box">${icon(ic)}${input}</div><p class="field__error" id="q-${id}-err"></p></div>`;
    slot("quote").innerHTML = `
      <div class="quote__panel" data-reveal>
        <div class="quote__map"><iframe title="Map showing ${escapeHTML(b.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(b.mapQuery || b.address)}&z=15&output=embed"></iframe></div>
        <form class="quote__form" id="quote-form" novalidate>
          <h2 id="quote-title">${hl(q.title)}</h2><p>${escapeHTML(q.subtitle)}</p>
          ${field("name", "Your Name", "user", `<input id="q-name" name="name" type="text" autocomplete="name" placeholder="Enter your name" required aria-describedby="q-name-err">`)}
          ${field("service", "Select your service", "broom", `<select id="q-service" name="service" required aria-describedby="q-service-err"><option value="">Select a service</option>${opts}</select><span class="field__chev">${icon("chevron-down")}</span>`)}
          ${field("phone", "Phone number", "phone", `<input id="q-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="Enter your phone number" required aria-describedby="q-phone-err">`)}
          <button class="btn btn--primary quote__submit" type="submit">${escapeHTML(q.submitLabel)}</button>
          <div class="quote__success" role="status" hidden></div>
          <p class="quote__direct">Or call <a href="${tel(b.phone)}">${escapeHTML(b.phone)}</a>${b.hours ? ` · ${escapeHTML(b.hours)}` : ""}</p>
        </form>
      </div>`;
  }

  function renderFooter() {
    const b = SITE.business, f = SITE.footer || {}, items = (SITE.services && SITE.services.items) || [], soc = b.social || {};
    const social = [["facebook", soc.facebook], ["instagram", soc.instagram], ["whatsapp", soc.whatsapp], ["mail", soc.email]]
      .filter(([, u]) => u).map(([k, u]) => `<a href="${escapeHTML(u)}"${linkAttrs(u)} aria-label="${k === "mail" ? "Email" : k[0].toUpperCase() + k.slice(1)}">${icon(k)}</a>`).join("");
    slot("footer").innerHTML = `
      <div class="footer__grid">
        <div>${b.logo ? `<img class="footer__logo" src="${escapeHTML(b.logo)}" alt="${escapeHTML(b.shortName || b.name)} logo" width="64" height="64" loading="lazy">` : ""}
          <p class="footer__blurb">${escapeHTML(f.blurb)}</p>${f.credit ? `<p class="footer__credit">${escapeHTML(f.credit)}</p>` : ""}</div>
        <div><h3>Quick Links</h3><ul class="footer__links">${(f.quickLinks || []).map((l) => `<li><a href="${escapeHTML(l.href)}">${escapeHTML(l.label)}</a></li>`).join("")}</ul></div>
        <div><h3>Services</h3><ul class="footer__links">${items.map((s) => `<li><a href="#quote" data-service="${escapeHTML(s.title)}">${escapeHTML(s.title)}</a></li>`).join("")}</ul></div>
        <div><h3>Our Address</h3>
          <div class="footer__row">${icon("map-pin")}<a href="${escapeHTML(b.mapsLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.mapQuery || b.address))}" target="_blank" rel="noopener">${escapeHTML(b.address)}</a></div>
          <div class="footer__row">${icon("phone")}<div>${(b.phones || [b.phone]).map((p) => `<a href="${tel(p)}">${escapeHTML(p)}</a>`).join("")}</div></div>
          ${b.hours ? `<div class="footer__row">${icon("clock")}<span>${escapeHTML(b.hours)}</span></div>` : ""}
          ${social ? `<h3 class="footer__social-title">Stay Connected With Us</h3><div class="footer__social">${social}</div>` : ""}
        </div>
      </div>
      <div class="footer__bottom"><span>&copy; ${new Date().getFullYear()} ${escapeHTML(b.name)} | All Rights Reserved.</span>${f.developedBy ? `<span>${escapeHTML(f.developedBy)}</span>` : ""}</div>`;
  }

  function renderFab() {
    const b = SITE.business, fab = $(".wa-fab"); if (!b || !b.whatsapp) return;
    fab.href = `https://wa.me/${digits(b.whatsapp)}?text=${encodeURIComponent(b.whatsappGreeting || "Hi")}`; fab.hidden = false;
  }

  /* ---------- interactions ---------- */
  function initHeader() {
    const header = $("#site-header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initMenu() {
    const btn = $(".menu-btn"), menu = $("#mobile-menu"); if (!btn) return;
    const set = (open) => {
      menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); document.body.classList.toggle("menu-open", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      btn.innerHTML = icon(open ? "close" : "menu");
      if (open) { const first = menu.querySelector("a"); first && first.focus(); } else btn.focus({ preventScroll: true });
    };
    btn.addEventListener("click", () => set(menu.hidden));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => {
      if (menu.hidden) return;
      if (e.key === "Escape") set(false);
      if (e.key === "Tab") { const f = [...$$("a", menu), btn]; const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
    });
    window.addEventListener("resize", () => { if (window.innerWidth >= 1200 && !menu.hidden) set(false); });
  }

  function initDropdown() {
    const drop = $(".nav__drop"); if (!drop) return;
    const btn = $("button", drop);
    const set = (open) => { drop.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open)); };
    btn.addEventListener("click", () => set(!drop.classList.contains("is-open")));
    drop.addEventListener("mouseenter", () => set(true));
    drop.addEventListener("mouseleave", () => set(false));
    document.addEventListener("click", (e) => { if (!drop.contains(e.target)) set(false); });
    drop.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
    $$("a", drop).forEach((a) => a.addEventListener("click", () => set(false)));
  }

  function initServicePreselect() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-service],[data-open-service]"); if (!a) return;
      const sel = $("#q-service"); if (!sel) return;
      if (a.dataset.service) sel.value = a.dataset.service;
      setTimeout(() => { const t = a.dataset.service ? $("#q-name") : sel; t && t.focus({ preventScroll: true }); }, reduceMotion ? 0 : 600);
    });
  }

  function initSlider() {
    const track = $(".slider__track"); if (!track) return;
    const cards = $$(".t-card", track), dots = $$(".slider__dots button");
    const step = () => cards[0].getBoundingClientRect().width + 24;
    const index = () => Math.round(track.scrollLeft / step());
    const maxIndex = () => Math.max(0, cards.length - Math.round(track.clientWidth / step()));
    const go = (i) => { const n = Math.min(Math.max(i, 0), cards.length - 1); track.scrollTo({ left: n * step(), behavior: reduceMotion ? "auto" : "smooth" }); };
    const mark = () => { const i = index(); dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i))); };
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    $(".slider .prev").addEventListener("click", () => go(index() - 1));
    $(".slider .next").addEventListener("click", () => go(index() >= maxIndex() ? 0 : index() + 1));
    track.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true }); mark();
    if (reduceMotion || cards.length < 2) return;
    let paused = false; const slider = $(".slider");
    ["mouseenter", "focusin", "touchstart"].forEach((ev) => slider.addEventListener(ev, () => (paused = true), { passive: true }));
    ["mouseleave", "focusout"].forEach((ev) => slider.addEventListener(ev, () => (paused = false)));
    setInterval(() => { if (!paused && !document.hidden) go(index() >= maxIndex() ? 0 : index() + 1); }, 5000);
  }

  function initQuoteForm() {
    const form = $("#quote-form"); if (!form) return;
    const b = SITE.business, q = SITE.quote;
    const setErr = (id, msg) => { const f = $(`[data-field="${id}"]`, form); f.classList.toggle("has-error", !!msg); $(`#q-${id}-err`).textContent = msg || ""; $(`#q-${id}`).setAttribute("aria-invalid", msg ? "true" : "false"); };
    const cleanPhone = (v) => { let d = digits(v); if (d.length === 12 && d.startsWith("91")) d = d.slice(2); if (d.length === 11 && d.startsWith("0")) d = d.slice(1); return d; };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim(), service = form.service.value, phone = cleanPhone(form.phone.value);
      const errs = { name: name.length < 2 ? "Please enter your name." : "", service: service ? "" : "Please select a service.", phone: /^[6-9]\d{9}$/.test(phone) ? "" : "Please enter a valid 10-digit mobile number." };
      Object.entries(errs).forEach(([k, v]) => setErr(k, v));
      const first = Object.keys(errs).find((k) => errs[k]); if (first) { $(`#q-${first}`).focus(); return; }
      const msg = (q.messageTemplate || "Hi {business}, I'm {name}. I need {service}. My number: {phone}.")
        .replace("{business}", b.name).replace("{name}", name).replace("{service}", service).replace("{phone}", phone);
      const url = `https://wa.me/${digits(b.whatsapp)}?text=${encodeURIComponent(msg)}`;
      const w = window.open(url, "_blank", "noopener"); if (!w) window.location.href = url;
      const ok = $(".quote__success", form); ok.textContent = `Opening WhatsApp… If it didn't open, call ${b.phone}.`; ok.hidden = false;
      form.reset();
    });
    ["name", "service", "phone"].forEach((id) => $(`#q-${id}`).addEventListener("input", () => setErr(id, "")));
  }

  function initReveal() {
    const els = $$("[data-reveal]");
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach((el, i) => { if (el.classList.contains("service-card")) el.style.transitionDelay = (i % 4) * 80 + "ms"; io.observe(el); });
  }

  function initMeta() {
    const b = SITE.business, seo = b.seo || {};
    document.title = seo.title || b.name;
    const meta = (attr, key, val) => { if (!val) return; let m = $(`meta[${attr}="${key}"]`); if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); } m.setAttribute("content", val); };
    meta("name", "description", seo.description);
    meta("property", "og:title", seo.title || b.name);
    meta("property", "og:description", seo.description);
    meta("property", "og:type", "website");
    const heroImg = get("hero.images.0.src"); if (heroImg) meta("property", "og:image", new URL(heroImg, location.href).href);
    meta("name", "theme-color", get("theme.primary"));
    const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: b.name, telephone: b.phone, address: b.address, areaServed: b.city, url: location.origin + location.pathname };
    if (heroImg) ld.image = new URL(heroImg, location.href).href;
    if (b.rating) ld.aggregateRating = { "@type": "AggregateRating", ratingValue: b.rating.value, reviewCount: b.rating.count };
    const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
  }

  /* ---------- boot ---------- */
  function boot() {
    validateSite(); applyTheme();
    const steps = [initMeta, renderHeader, renderHero, renderServices, renderWhy, renderOffer, renderResults, renderTestimonials, renderQuote, renderFooter, renderFab,
      initHeader, initMenu, initDropdown, initServicePreselect, initSlider, initQuoteForm, initReveal];
    steps.forEach((fn) => { try { fn(); } catch (err) { console.error("Section failed:", fn.name, err); } });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
