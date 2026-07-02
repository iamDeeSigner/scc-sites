// Build script — composes all 20 sites (6 pages each) plus the gallery index into docs/.
// Usage: node build.js

const fs = require("fs");
const path = require("path");
const T = require("./src/templates");
const C = require("./src/content");
const { families, sites } = require("./src/manifest");

const OUT = path.join(__dirname, "docs");

// ---------- Page composers ----------
function homePage(site) {
  const v = site.variants;
  const body = [
    T.nav("index.html"),
    T.hero("home", site.family.hero),
    T.homePaths(),
    T.logoBand(C.home.logoCaption),
    T.homeWhy(),
    T.processSection(v.process),
    T.testimonialSection(v.testimonials),
    T.newsletter(),
    T.ctaBand(C.home.cta),
    T.footer(),
  ].join("\n");
  return T.shell({ title: `${C.brand.name} ${C.brand.sub}`, body });
}

function coachingPage(site) {
  const v = site.variants;
  const body = [
    T.nav("coaching.html"),
    T.hero("coaching", site.family.hero),
    T.coachingBio(v.coachingBio),
    T.coachingRealProblem(),
    T.coachingRecognize(v.recognize),
    T.coachingFourWays(v.fourWays),
    T.twoColText(C.coaching.engagement.left, C.coaching.engagement.right),
    T.processSection(v.process),
    T.testimonialSection(v.testimonials),
    T.faqSection(C.coaching.faq, v.faq),
    T.ctaBand(C.coaching.cta),
    T.footer(),
  ].join("\n");
  return T.shell({ title: `Coaching — ${C.brand.name}`, body });
}

function recruitingPage(site) {
  const v = site.variants;
  const structure =
    v.recStructure === "stats" ? T.recStats() :
    v.recStructure === "fees" ? T.recFees() :
    v.recStructure === "track" ? T.recTrack() :
    T.twoColText(C.recruiting.structure.left, C.recruiting.structure.right, true);
  const body = [
    T.nav("recruiting.html"),
    T.hero("recruiting", site.family.hero),
    T.logoBand(C.recruiting.logoCaption),
    T.recSplit(C.recruiting.whyBreaks.h2, C.recruiting.whyBreaks.body),
    T.recSplit(C.recruiting.different.h2, C.recruiting.different.body, true),
    T.recFit(),
    T.recProcess(v.recSearch),
    structure,
    T.testimonialSection(v.testimonials),
    T.faqSection(C.recruiting.faq, v.faq),
    T.ctaBand(C.recruiting.cta),
    T.footer(),
  ].join("\n");
  return T.shell({ title: `Executive Recruiting — ${C.brand.name}`, body });
}

function consultingPage(site) {
  const v = site.variants;
  const body = [
    T.nav("consulting.html"),
    T.hero("consulting", site.family.hero),
    T.recSplit(C.consulting.doesntStick.h2, C.consulting.doesntStick.body),
    T.conLab(v.conLab),
    T.conApproach(v.conApproach),
    T.recSplit(C.consulting.beyond.h2, C.consulting.beyond.body, true),
    T.processSection(v.process),
    T.logoBand(C.consulting.logoCaption),
    T.testimonialSection(v.testimonials),
    T.faqSection(C.consulting.faq, v.faq),
    T.ctaBand(C.consulting.cta),
    T.footer(),
  ].join("\n");
  return T.shell({ title: `Consulting & Facilitation — ${C.brand.name}`, body });
}

function aboutPage(site) {
  const v = site.variants;
  const body = [
    T.nav("about.html"),
    T.hero("about", site.family.hero),
    T.aboutStory(v.aboutStory),
    T.aboutHow(v.aboutHow),
    T.aboutCreds(v.aboutCreds),
    T.aboutMore(),
    T.ctaBand(C.about.cta),
    T.footer(),
  ].join("\n");
  return T.shell({ title: `About — ${C.brand.name}`, body });
}

function contactPage(site) {
  const v = site.variants;
  const blocks = {
    "form-split": T.contactFormSplit,
    "form-card": T.contactFormCard,
    booking: () => T.contactBooking(true),
    options: T.contactOptions,
    details: T.contactDetails,
  };
  const parts = [T.nav("contact.html")];
  for (const key of v.contactStack) parts.push(blocks[key]());
  parts.push(T.footer());
  return T.shell({ title: `Contact — ${C.brand.name}`, body: parts.join("\n") });
}

// ---------- Gallery ----------
function galleryPage() {
  const pageLinks = [
    ["index.html", "Home"],
    ["coaching.html", "Coaching"],
    ["recruiting.html", "Recruiting"],
    ["consulting.html", "Consulting"],
    ["about.html", "About"],
    ["contact.html", "Contact"],
  ];
  const bands = families
    .map((f, fi) => {
      const familySites = sites.filter((s) => s.family.id === f.id);
      const cards = familySites
        .map((s) => {
          const links = pageLinks
            .map(([file, label]) => `<a href="${s.id}/${file}">${label}</a>`)
            .join("");
          return `<div class="g-site">
      <div class="g-site__num">S${String(s.num).padStart(2, "0")}</div>
      <div class="g-site__name">${f.name} · ${["I", "II", "III", "IV"][s.num - 1 - fi * 4]}</div>
      <div class="g-site__pages">${links}</div>
      <a class="g-site__enter" href="${s.id}/index.html">Enter site →</a>
    </div>`;
        })
        .join("\n");
      return `<section class="g-band">
  <div class="g-band__head">
    <div class="eyebrow">Sites ${String(fi * 4 + 1).padStart(2, "0")}–${String(fi * 4 + 4).padStart(2, "0")} · 6 pages each</div>
    <h2>${f.name}</h2>
    <p>${f.blurb}</p>
  </div>
  <div class="g-sites">${cards}</div>
</section>`;
    })
    .join("\n");

  const body = `<section class="g-hero">
  <div class="eyebrow">Sadowski Coaching & Consulting — design directions</div>
  <h1>20 sites. 5 design directions.<br>One system.</h1>
  <p class="lede">Every site is a complete 6-page build — Home, Coaching, Executive Recruiting, Consulting & Facilitation, About, and Contact — composed from a shared design system. Four sites per style family, each mixing different section variants.</p>
</section>
${bands}
<footer class="footer"><div class="footer__grid"><div><div class="footer__name">${C.brand.name}</div><div class="footer__sub">${C.brand.sub}</div><p class="footer__tag">Mid-fidelity design directions · generated from src/ — do not edit docs/ by hand.</p></div></div></footer>`;
  return T.shell({ title: "SCC — 20 Design Directions", body, isGallery: true });
}

// ---------- Emit ----------
function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
fs.copyFileSync(path.join(__dirname, "src", "style.css"), path.join(OUT, "assets", "style.css"));
write(path.join(OUT, ".nojekyll"), "");
write(path.join(OUT, "index.html"), galleryPage());

let pageCount = 1;
for (const site of sites) {
  const dir = path.join(OUT, site.id);
  write(path.join(dir, "index.html"), homePage(site));
  write(path.join(dir, "coaching.html"), coachingPage(site));
  write(path.join(dir, "recruiting.html"), recruitingPage(site));
  write(path.join(dir, "consulting.html"), consultingPage(site));
  write(path.join(dir, "about.html"), aboutPage(site));
  write(path.join(dir, "contact.html"), contactPage(site));
  pageCount += 6;
}
console.log(`Built ${sites.length} sites, ${pageCount} pages total → docs/`);
