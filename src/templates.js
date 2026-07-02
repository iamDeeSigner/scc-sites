// Section renderers. Each returns an HTML string.
// Variants mirror the section libraries in the Paper file.

const C = require("./content");

const esc = (s) => String(s);

// ---------- Icons ----------
const ICONS = {
  star: '<path d="M12 2l3 6 6 1-4.5 4.5 1 6.5L12 17l-5.5 3 1-6.5L3 9l6-1z"/>',
  chat: '<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
  heart: '<path d="M12 21s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10z"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
  cal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M7 2v4"/>',
  li: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 014 0v4"/>',
  bulb: '<path d="M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2zM9 21h6"/>',
  users: '<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0z"/>',
  grad: '<path d="M22 10L12 5 2 10l10 5 10-5zM6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
const tile = (name, accent = false) =>
  `<div class="tile${accent ? " tile--accent" : ""}"><svg viewBox="0 0 24 24">${ICONS[name] || ICONS.star}</svg></div>`;

// ---------- Shell ----------
function shell({ title, body, active, isGallery = false }) {
  const cssHref = isGallery ? "assets/style.css" : "../assets/style.css";
  const back = isGallery ? "" : `<a class="backpill" href="../index.html">‹ All 20 directions</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${cssHref}">
</head>
<body>
${body}
${back}
</body>
</html>`;
}

function nav(active) {
  const links = C.navPages
    .map((p) => `<a href="${p.file}"${p.file === active ? ' class="is-active"' : ""}>${p.label}</a>`)
    .join("\n      ");
  return `<header class="nav">
  <a class="nav__brand" href="index.html">
    <div class="nav__name">${C.brand.name}</div>
    <div class="nav__sub">${C.brand.sub}</div>
  </a>
  <nav class="nav__links">
      ${links}
  </nav>
  <a class="btn btn--sm" href="contact.html">Book a Call</a>
</header>`;
}

function footer() {
  return `<footer class="footer">
  <div class="footer__grid">
    <div>
      <div class="footer__name">${C.brand.name}</div>
      <div class="footer__sub">${C.brand.sub}</div>
      <p class="footer__tag">${C.brand.tagline}</p>
    </div>
    <div>
      <h4>Services</h4>
      <ul>
        <li><a href="coaching.html">Coaching</a></li>
        <li><a href="recruiting.html">Executive Recruiting</a></li>
        <li><a href="consulting.html">Consulting & Facilitation</a></li>
      </ul>
    </div>
    <div>
      <h4>Company</h4>
      <ul>
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="contact.html">Book a Call</a></li>
      </ul>
    </div>
  </div>
</footer>`;
}

function ctaBand(cta) {
  return `<section class="ctaband">
  <h2>${cta.h2}</h2>
  <p>${cta.body}</p>
  <a class="btn" href="contact.html">${cta.button} →</a>
</section>`;
}

function logoBand(caption) {
  const marks = C.logoMarks.map((m) => `<span class="logoband__mark">${m}</span>`).join("");
  return `<section class="logoband">
  <div class="logoband__caption">${caption}</div>
  <div class="logoband__row">${marks}</div>
  <div class="logoband__note">${C.logoNote}</div>
</section>`;
}

// ---------- Heroes (5 archetypes) ----------
function hero(type, archetype) {
  const h = C.heroes[type];
  if (archetype === "centered") {
    return `<section class="hero-centered">
  <div class="eyebrow">${h.eyebrow}</div>
  <h1>${h.h1}</h1>
  <p class="lede">${h.lede}</p>
  <a class="btn" href="contact.html">${h.cta} →</a>
</section>`;
  }
  if (archetype === "fullbleed") {
    return `<section class="hero-fullbleed">
  <div class="eyebrow eyebrow--light">${h.eyebrow}</div>
  <h1>${h.h1}</h1>
  <p class="lede">${h.lede}</p>
  <a class="btn" href="contact.html">${h.cta} →</a>
</section>`;
  }
  if (archetype === "imageleft") {
    return `<section class="hero-imageleft">
  <div class="ph">${h.photoNote}</div>
  <div class="hero-imageleft__body">
    <div class="eyebrow">${h.eyebrow}</div>
    <h1>${h.h1}</h1>
    <p class="lede">${h.lede}</p>
    <a class="btn" href="contact.html">${h.cta} →</a>
  </div>
</section>`;
  }
  if (archetype === "typemega") {
    const words = h.h1.trim().split(" ");
    const last = words.pop();
    return `<section class="hero-typemega">
  <div class="eyebrow">${h.eyebrow}</div>
  <h1>${words.join(" ")} <em>${last}</em></h1>
  <div class="hero-typemega__row">
    <a class="btn" href="contact.html">${h.cta} →</a>
    <p>${h.lede}</p>
  </div>
</section>`;
  }
  // split (dark 50/50)
  return `<section class="hero-split">
  <div class="hero-split__body">
    <div class="eyebrow">${h.eyebrow}</div>
    <h1>${h.h1}</h1>
    <p class="lede">${h.lede}</p>
    <a class="btn" href="contact.html">${h.cta} →</a>
  </div>
  <div class="ph">${h.photoNote}</div>
</section>`;
}

// ---------- Process (4 variants) ----------
function processSection(variant) {
  const p = C.processCopy;
  const steps = p.steps;
  if (variant === "rows") {
    const rows = steps
      .map((s, i) => `<div class="steps-rows__row"><span class="steps-rows__num">0${i + 1}</span><span class="steps-rows__label">${s.label}</span><span class="steps-rows__body">${s.body}</span></div>`)
      .join("");
    return `<section class="section">
  <div class="section-head"><h2>${p.h2}</h2></div>
  <div class="steps-rows">${rows}</div>
</section>`;
  }
  if (variant === "cols") {
    const cols = steps
      .map((s, i) => `<div class="steps-cols__item"><span class="steps-cols__num">0${i + 1}</span><span class="steps-cols__label">${s.label}</span><p>${s.body}</p></div>`)
      .join("");
    return `<section class="section">
  <div class="section-head"><h2>${p.h2}</h2></div>
  <div class="steps-cols">${cols}</div>
</section>`;
  }
  if (variant === "cards") {
    const cards = steps
      .map((s, i) => `<div class="steps-cards__item"><span class="steps-cards__num">0${i + 1}</span><div class="steps-cards__label">${s.label}</div><p>${s.body}</p></div>`)
      .join("");
    return `<section class="section section--dusty">
  <div class="section-head"><h2>${p.h2}</h2></div>
  <div class="steps-cards">${cards}</div>
</section>`;
  }
  // serif
  const rows = steps
    .map((s, i) => `<div class="steps-serif__row"><span class="steps-serif__num">${i + 1}</span><span class="steps-serif__label">${s.label}</span><span class="steps-serif__body">${s.body}</span></div>`)
    .join("");
  return `<section class="section section--cream-deep">
  <div class="section-head"><div class="eyebrow">How we begin</div><p class="muted" style="margin-top:10px">${p.sub}</p></div>
  <div class="steps-serif">${rows}</div>
</section>`;
}

// ---------- Testimonials (3 variants) ----------
function testimonialSection(variant) {
  const t = C.testimonials;
  if (variant === "grid") {
    const cards = t.grid
      .map((q) => `<div class="tcard"><p class="tcard__quote">${q}</p><div class="tcard__meta"><span>[Name, role]</span><span class="tcard__bar"></span></div></div>`)
      .join("");
    return `<section class="section">
  <div class="section-head"><h2>${t.h2Grid}</h2></div>
  <div class="testi-grid">${cards}</div>
</section>`;
  }
  if (variant === "panel") {
    return `<section class="section">
  <div class="testi-panel">
    <div class="ph">Client portrait</div>
    <div>
      <div class="testi-panel__mark">“</div>
      <p class="testi-panel__quote">${t.panel}</p>
      <div class="testi-panel__meta">[Name] · [Role]</div>
    </div>
  </div>
</section>`;
  }
  // cards
  const cards = t.cards
    .map((q) => `<div class="qcard"><div class="qcard__mark">“</div><p class="qcard__quote">${q}</p><div class="qcard__tag">${t.tag}</div></div>`)
    .join("");
  return `<section class="section">
  <div class="section-head"><h2>${t.h2Cards}</h2><p class="muted">${t.subCards}</p></div>
  <div class="testi-cards">${cards}</div>
</section>`;
}

// ---------- FAQ (2 variants) ----------
function faqSection(faq, variant) {
  const items = faq.items
    .map((f) => `<div class="faq__item"><div class="faq__q">${f.q}</div><p class="faq__a">${f.a}</p></div>`)
    .join("");
  if (variant === "twocol") {
    return `<section class="section">
  <div class="section-head"><h2>${faq.h2}</h2>${faq.intro ? `<p class="muted">${faq.intro}</p>` : ""}</div>
  <div class="faq faq--full faq-cols">${items}</div>
</section>`;
  }
  return `<section class="section">
  <div class="section-head center"><h2>${faq.h2}</h2></div>
  <div class="faq">${items}</div>
</section>`;
}

// ---------- Home sections ----------
function homePaths() {
  const cards = C.home.paths
    .map(
      (p) => `<div class="card">
    <h3>${p.title}</h3>
    <p>${p.body}</p>
    <a class="card__link" href="${p.href}">${p.link} →</a>
  </div>`
    )
    .join("");
  return `<section class="section section--tight">
  <div class="section-head center"><p class="display" style="font-style:italic;font-size:20px">Start where you are.</p></div>
  <div class="cards cards--3">${cards}</div>
</section>`;
}

function homeWhy() {
  return `<section class="section">
  <div class="split">
    <div><div class="eyebrow">${C.home.why.eyebrow}</div></div>
    <p class="display" style="font-size:clamp(20px,2.4vw,26px);line-height:1.5">${C.home.why.body}</p>
  </div>
</section>`;
}

function newsletter() {
  const n = C.home.newsletter;
  return `<section class="section section--cream-deep newsletter">
  <h2>${n.h2}</h2>
  <p>${n.body}</p>
  <div class="newsletter__row">
    <input class="newsletter__input" type="email" placeholder="${n.placeholder}">
    <button class="newsletter__btn">${n.button}</button>
  </div>
</section>`;
}

// ---------- Coaching sections ----------
function coachingBio(variant) {
  const b = C.coaching.bio;
  if (variant === "statement") {
    return `<section class="section section--cream-deep">
  <div class="statement">
    <div class="eyebrow" style="margin-bottom:18px">I've been where you are</div>
    <p>“${b.quote}”</p>
    <p class="muted" style="margin-top:18px;font-size:14px">${b.name} · ${b.role}</p>
  </div>
</section>`;
  }
  return `<section class="section section--tight">
  <div class="bio-quotecard">
    <div>
      <div class="bio-quotecard__name">${b.name}</div>
      <div class="bio-quotecard__role">${b.role}</div>
      <p class="bio-quotecard__quote">“${b.quote}”</p>
    </div>
    <div class="ph">${b.photoNote}</div>
  </div>
</section>`;
}

function coachingRealProblem() {
  const r = C.coaching.realProblem;
  return `<section class="section">
  <div class="split"><h2>${r.h2}</h2><p class="lede">${r.body}</p></div>
</section>`;
}

function coachingRecognize(variant) {
  const r = C.coaching.recognize;
  if (variant === "iconcards") {
    const cards = r.items
      .map((it, i) => `<div class="card">${tile(["star", "chat", "heart", "check"][i], i === 3)}<p style="color:var(--color-ink);font-size:15px">${it}</p></div>`)
      .join("");
    return `<section class="section section--dusty">
  <div class="section-head"><h2>${r.h2}</h2><p class="muted">${r.body}</p></div>
  <div class="cards cards--4">${cards}</div>
  <div style="margin-top:36px"><a class="btn" href="contact.html">${r.cta} →</a></div>
</section>`;
  }
  const items = r.items.map((it) => `<li>${it}</li>`).join("");
  return `<section class="section section--dusty">
  <div class="split">
    <div class="check-card">
      <div class="check-card__title">${r.cardTitle}</div>
      <ul class="checklist">${items}</ul>
    </div>
    <div>
      <h2 style="font-size:clamp(26px,3vw,34px)">${r.h2}</h2>
      <p class="lede" style="margin:16px 0 26px;max-width:420px">${r.body}</p>
      <a class="btn" href="contact.html">${r.cta} →</a>
    </div>
  </div>
</section>`;
}

function coachingFourWays(variant) {
  const f = C.coaching.fourWays;
  if (variant === "cards") {
    const icons = ["star", "users", "heart", "bulb"];
    const cards = f.items
      .map((it, i) => `<div class="card">${tile(icons[i], i === 3)}<h3 style="font-size:18px">${it.label}</h3><p>${it.body}</p></div>`)
      .join("");
    return `<section class="section">
  <div class="section-head"><h2>${f.h2}</h2></div>
  <div class="cards cards--4">${cards}</div>
</section>`;
  }
  if (variant === "serif") {
    const rows = f.items
      .map((it, i) => `<div class="steps-serif__row"><span class="steps-serif__num">${i + 1}</span><span class="steps-serif__label">${it.label}</span><span class="steps-serif__body">${it.body}</span></div>`)
      .join("");
    return `<section class="section section--cream-deep">
  <div class="section-head"><h2>${f.h2}</h2></div>
  <div class="steps-serif">${rows}</div>
</section>`;
  }
  // dark offer rows
  const rows = f.items
    .map((it) => `<div class="offer-rows__row"><span class="offer-rows__label">${it.label.replace(" Coaching", "").replace(" Career", "")}</span><span class="offer-rows__body">${it.body}</span></div>`)
    .join("");
  return `<section class="section section--ink">
  <div class="section-head"><div class="eyebrow eyebrow--accent">${f.eyebrow}</div></div>
  <div class="offer-rows">${rows}</div>
</section>`;
}

function twoColText(left, right, deep = false) {
  return `<section class="section${deep ? " section--cream-deep" : ""}">
  <div class="cards cards--2" style="gap:clamp(32px,5vw,72px)">
    <div><h3 style="border-top:1px solid var(--color-ink);padding-top:16px;font-size:19px;margin-bottom:12px">${left.h3}</h3><p class="muted" style="font-size:15px;line-height:1.6">${left.body}</p></div>
    <div><h3 style="border-top:1px solid var(--color-ink);padding-top:16px;font-size:19px;margin-bottom:12px">${right.h3}</h3><p class="muted" style="font-size:15px;line-height:1.6">${right.body}</p></div>
  </div>
</section>`;
}

// ---------- Recruiting sections ----------
function recSplit(h2, body, deep = false) {
  return `<section class="section${deep ? " section--cream-deep" : ""}">
  <div class="split"><h2>${h2}</h2><p class="lede" style="font-size:16px">${body}</p></div>
</section>`;
}

function recFit() {
  const f = C.recruiting.fit;
  const items = f.items
    .map((it) => `<div class="faq__item" style="display:flex;gap:14px"><span style="color:var(--color-accent-ink);font-weight:700">✓</span><span style="font-size:15px;color:var(--color-ink-70)">${it}</span></div>`)
    .join("");
  return `<section class="section">
  <div class="section-head"><h2>${f.h2}</h2></div>
  <div>${items}</div>
</section>`;
}

function recProcess(variant) {
  const p = C.recruiting.process;
  const items = p.steps
    .map((s, i) => `<div class="steps-cols__item"><span class="steps-cols__num">0${i + 1}</span><span class="steps-cols__label">${s.label}</span><p>${s.body}</p></div>`)
    .join("");
  const dark = variant === "dark";
  return `<section class="section${dark ? " section--ink" : ""}">
  <div class="section-head"><div class="eyebrow${dark ? " eyebrow--accent" : ""}">${p.eyebrow}</div><h2 style="margin-top:10px">${p.h2}</h2><p class="muted">${p.sub}</p></div>
  <div class="steps-cols" style="grid-template-columns:repeat(2,1fr);gap:22px 48px">${items}</div>
</section>`;
}

function recStats(dark = false) {
  const s = C.recruiting.stats;
  const items = s.items
    .map((it) => `<div><div class="stats__num">${it.num}</div><div class="stats__label">${it.label}</div></div>`)
    .join("");
  return `<section class="section${dark ? " section--ink" : " section--cream-deep"}">
  <div class="section-head center"><h2 style="font-size:clamp(22px,2.6vw,30px)">${s.h2}</h2></div>
  <div class="stats">${items}</div>
</section>`;
}

function recFees() {
  const cards = C.recruiting.fees
    .map((f) => `<div class="card"><h3>${f.tier}</h3><div class="fee__price">${f.price}</div><p>${f.body}</p></div>`)
    .join("");
  return `<section class="section section--cream-deep">
  <div class="section-head"><h2>How engagements are structured</h2><p class="muted">Fixed-fee and retained at every level — 50/50 split, sourcing included, six-month guarantee.</p></div>
  <div class="fees">${cards}</div>
</section>`;
}

function recTrack() {
  const rows = C.recruiting.track
    .map((t) => `<div class="track__row"><span class="track__role">${t.role}</span><span class="track__org">${t.org}</span></div>`)
    .join("");
  return `<section class="section section--cream-deep">
  <div class="section-head"><h2>A sense of the range</h2><p class="muted">Recent searches led to close.</p></div>
  <div class="track">${rows}</div>
</section>`;
}

// ---------- Consulting sections ----------
function conLab(variant) {
  const l = C.consulting.lab;
  if (variant === "cards") {
    const icons = ["star", "chat", "users", "heart", "cal", "check"];
    const cards = l.items
      .map((it, i) => `<div class="card">${tile(icons[i], i === 5)}<h3 style="font-size:18px">${it.label}</h3><p>${it.body}</p></div>`)
      .join("");
    return `<section class="section">
  <div class="section-head"><h2>${l.h2}</h2><p class="muted">${l.sub}</p></div>
  <div class="cards cards--3">${cards}</div>
</section>`;
  }
  if (variant === "dark") {
    const d = C.consulting.labDark;
    const moves = d.moves
      .map((m, i) => `<div class="moves__item"><div class="moves__num">0${i + 1}</div><div class="moves__label">${m.label}</div><p>${m.body}</p></div>`)
      .join("");
    return `<section class="section section--ink">
  <div class="section-head"><div class="eyebrow eyebrow--accent">${d.eyebrow}</div><h2 style="margin-top:10px">${d.h2}</h2><p class="muted">${d.body}</p></div>
  <div class="moves">${moves}</div>
</section>`;
  }
  // arrows
  const items = l.items
    .map((it) => `<div class="arrowlist__item"><div class="arrowlist__title">${it.label}</div><p>${it.body}</p><div class="arrowlist__arrow">→</div></div>`)
    .join("");
  return `<section class="section">
  <div class="section-head"><div class="eyebrow">${l.eyebrow}</div><h2 style="margin-top:10px">${l.h2}</h2><p class="muted">${l.sub}</p></div>
  <div class="arrowlist">${items}</div>
</section>`;
}

function conApproach(variant) {
  if (variant === "outcomes") {
    const o = C.consulting.outcomes;
    const cols = o.cols
      .map((c) => `<div class="outcomes__col"><h4>${c.head}</h4><ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul></div>`)
      .join("");
    return `<section class="section section--ink">
  <div class="section-head"><h2>${o.h2}</h2></div>
  <div class="outcomes">${cols}</div>
</section>`;
  }
  const a = C.consulting.approach;
  const rows = a.rows
    .map((r) => `<div class="imgrow"><div class="ph ph--rounded"></div><div><h3>${r.title}</h3><p>${r.body}</p></div></div>`)
    .join("");
  return `<section class="section">
  <div class="section-head"><h2>${a.h2}</h2></div>
  <div class="imgrows">${rows}</div>
</section>`;
}

// ---------- About sections ----------
function aboutStory(variant) {
  const s = C.about.story;
  if (variant === "panel") {
    return `<section class="story-panel">
  <div class="story-panel__body">
    <div class="eyebrow">${s.eyebrow}</div>
    <p>${s.panel}</p>
  </div>
  <div class="ph">${s.photoNote}</div>
</section>`;
  }
  if (variant === "statement") {
    const b = C.coaching.bio;
    return `<section class="section section--tight">
  <div class="bio-quotecard">
    <div>
      <div class="bio-quotecard__name">${b.name}</div>
      <div class="bio-quotecard__role">${b.role}</div>
      <p class="bio-quotecard__quote">“${b.quote}”</p>
    </div>
    <div class="ph">${b.photoNote}</div>
  </div>
</section>`;
  }
  return `<section class="section">
  <div class="split"><h2>${s.h2}</h2><p class="lede" style="font-size:16px">${s.long}</p></div>
</section>`;
}

function aboutHow(variant) {
  const h = C.about.how;
  if (variant === "belief") {
    return `<section class="section section--cream-deep">
  <div class="split"><h2>${h.h2}</h2><p class="lede" style="font-size:16px">${h.belief}</p></div>
</section>`;
  }
  const icons = ["star", "chat", "heart", "check"];
  const cards = h.principles
    .map((p, i) => `<div class="card card--cream">${tile(icons[i], i === 3)}<h3 style="font-size:19px">${p.label}</h3><p>${p.body}</p></div>`)
    .join("");
  return `<section class="section section--cream-deep">
  <div class="section-head"><h2>${h.h2}</h2><p class="muted">${h.sub}</p></div>
  <div class="cards cards--4">${cards}</div>
</section>`;
}

function aboutCreds(variant) {
  const c = C.about.creds;
  if (variant === "checklist") {
    const items = c.checklist
      .map((it) => `<div class="faq__item" style="display:flex;gap:14px;border-color:rgba(31,42,55,0.12)"><span style="color:var(--color-accent-ink);font-weight:700">✓</span><span style="font-size:15px;color:var(--color-ink-70)">${it}</span></div>`)
      .join("");
    return `<section class="section section--dusty">
  <div class="section-head"><h2>Credentials</h2></div>
  <div class="faq-cols">${items}</div>
</section>`;
  }
  const icons = ["bulb", "star", "users", "grad"];
  const cards = c.items
    .map((it, i) => `<div class="card">${tile(icons[i], i === 3)}<h3>${it.label}</h3><p>${it.body}</p></div>`)
    .join("");
  return `<section class="section">
  <div class="section-head"><h2>${c.h2}</h2><p class="muted">${c.sub}</p></div>
  <div class="cards cards--2">${cards}</div>
</section>`;
}

function aboutMore() {
  const m = C.about.more;
  return `<section class="section">
  <div class="split"><h2 style="font-size:clamp(24px,2.8vw,32px)">${m.h2}</h2><p class="lede" style="font-size:16px">${m.body}</p></div>
</section>`;
}

// ---------- Contact sections ----------
function contactFormFields() {
  const f = C.contact.form;
  return `<div class="field-row">
      <div class="field"><label>${f.name}</label><input type="text" placeholder="${f.namePh}"></div>
      <div class="field"><label>${f.email}</label><input type="email" placeholder="${f.emailPh}"></div>
    </div>
    <div class="field"><label>${f.interest}</label><select><option>${f.interestPh}</option></select></div>
    <div class="field"><label>${f.message}</label><textarea placeholder="${f.messagePh}"></textarea></div>
    <button class="btn" style="justify-content:center">${f.submit}</button>`;
}

function contactFormSplit() {
  const c = C.contact;
  return `<section class="section">
  <div class="contact-split">
    <div class="contact-aside">
      <div class="eyebrow">${c.eyebrow}</div>
      <h1>${c.h1}</h1>
      <p class="lede" style="font-size:16px">${c.lede}</p>
      <hr>
      <p style="font-size:15px" class="muted">${c.preferEmail}<br><strong style="color:var(--color-ink)">${C.brand.email}</strong></p>
    </div>
    <div class="formcard">${contactFormFields()}</div>
  </div>
</section>`;
}

function contactFormCard() {
  const c = C.contact;
  return `<section class="section section--cream-deep" style="text-align:center">
  <div class="eyebrow">${c.eyebrow}</div>
  <h1 style="font-size:clamp(34px,4vw,48px);margin:14px 0 10px">${c.h1}</h1>
  <p class="lede" style="max-width:520px;margin:0 auto 44px">${c.lede}</p>
  <div class="contact-card-wrap" style="text-align:left">
    <div class="formcard formcard--cream">${contactFormFields()}</div>
  </div>
</section>`;
}

function contactBooking(withHead = true) {
  const b = C.contact.booking;
  const dow = ["S", "M", "T", "W", "T", "F", "S"].map((d) => `<span class="dow">${d}</span>`).join("");
  // July 2026: starts Wednesday; 8 selected; 3,4,11,17,18 off (weekends per design)
  const cells = [];
  cells.push("<span></span><span></span><span></span>");
  for (let d = 1; d <= 18; d++) {
    const off = [3, 4, 11, 17, 18].includes(d);
    const sel = d === 8;
    cells.push(`<span class="${sel ? "sel" : off ? "off" : ""}">${d}</span>`);
  }
  const slots = b.slots
    .map((s, i) => `<div class="slot${i === b.selected ? " slot--sel" : ""}">${s}</div>`)
    .join("");
  const head = withHead
    ? `<div class="section-head center"><div class="eyebrow">${b.eyebrow}</div><h2 style="margin-top:12px">${b.h2}</h2><p class="muted">${b.sub}</p></div>`
    : "";
  return `<section class="section">
  ${head}
  <div class="booking">
    <div class="booking__meta">
      <div class="booking__avatar">S</div>
      <div class="booking__org">${b.org}</div>
      <div class="booking__title">${b.title}</div>
      <div class="booking__fact"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${ICONS.clock}</svg>${b.length}</div>
      <div class="booking__fact"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${ICONS.cal}</svg>${b.kind}</div>
    </div>
    <div class="booking__cal">
      <div class="booking__month"><strong>${b.month}</strong><span class="booking__nav">‹ ›</span></div>
      <div class="cal">${dow}${cells.join("")}</div>
    </div>
    <div class="booking__slots">
      <div class="booking__day">${b.day}</div>
      ${slots}
    </div>
  </div>
</section>`;
}

function contactOptions() {
  const o = C.contact.options;
  const icons = ["mail", "cal", "li"];
  const cards = o.items
    .map((it, i) => `<div class="card card--cream">${tile(icons[i], i === 0)}<h3>${it.label}</h3><p>${it.body}</p><div class="card__link">${it.link}</div></div>`)
    .join("");
  return `<section class="section section--cream-deep">
  <div class="section-head center"><h2>${o.h2}</h2><p class="muted">${o.sub}</p></div>
  <div class="cards cards--3">${cards}</div>
</section>`;
}

function contactDetails() {
  const d = C.contact.details;
  const cards = d.items
    .map((it) => `<div class="detail${it.ink ? " detail--ink" : ""}"><div class="detail__k">${it.k}</div><div class="detail__v">${it.v}</div></div>`)
    .join("");
  return `<section class="section">
  <div class="section-head"><h2>${d.h2}</h2><p class="muted">${d.sub}</p></div>
  <div class="details">${cards}</div>
</section>`;
}

module.exports = {
  shell, nav, footer, ctaBand, logoBand, hero,
  processSection, testimonialSection, faqSection,
  homePaths, homeWhy, newsletter,
  coachingBio, coachingRealProblem, coachingRecognize, coachingFourWays, twoColText,
  recSplit, recFit, recProcess, recStats, recFees, recTrack,
  conLab, conApproach,
  aboutStory, aboutHow, aboutCreds, aboutMore,
  contactFormSplit, contactFormCard, contactBooking, contactOptions, contactDetails,
};
