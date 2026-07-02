// The 20 site groups — mirrors the Paper canvas bands.
// Each family shares a hero archetype; sites within a family rotate section variants.

const families = [
  {
    id: "classic",
    name: "Warm Classic",
    hero: "centered",
    blurb: "Centered heroes, cream editorial calm.",
  },
  {
    id: "cinematic",
    name: "Cinematic",
    hero: "fullbleed",
    blurb: "Full-bleed photo heroes under dark gradients; immersive and image-led.",
  },
  {
    id: "editorial",
    name: "Editorial Split",
    hero: "imageleft",
    blurb: "Image-left panels and alternating photo/text rhythm; warm and magazine-like.",
  },
  {
    id: "type",
    name: "Type-forward",
    hero: "typemega",
    blurb: "Oversized Fraunces display heroes, minimal imagery; typography carries the page.",
  },
  {
    id: "structural",
    name: "Structural",
    hero: "split",
    blurb: "Dark 50/50 split heroes and grid-built layouts; bold ink panels against cream.",
  },
];

// Variant pools rotated by site position (0–3) within each family.
const pools = {
  process: ["rows", "cols", "cards", "serif"],
  testimonials: ["panel", "grid", "cards", "panel"],
  coachingBio: ["quote", "statement", "quote", "statement"],
  recognize: ["checklist", "iconcards", "checklist", "iconcards"],
  fourWays: ["dark", "cards", "serif", "dark"],
  faq: ["single", "twocol", "single", "twocol"],
  recSearch: ["dark", "light", "dark", "light"],
  recStructure: ["stats", "fees", "track", "range"],
  conLab: ["arrows", "cards", "dark", "arrows"],
  conApproach: ["rows", "outcomes", "rows", "outcomes"],
  aboutStory: ["split", "panel", "statement", "panel"],
  aboutHow: ["principles", "belief", "principles", "belief"],
  aboutCreds: ["cards", "checklist", "cards", "checklist"],
};

// Contact page composition per site (mirrors the Paper site map).
const contactStacks = [
  ["form-card", "details"],            // S01
  ["form-card", "options"],            // S02
  ["form-card", "details", "options"], // S03
  ["form-card", "options"],            // S04
  ["booking", "options"],              // S05
  ["booking", "details"],              // S06
  ["booking", "details", "options"],   // S07
  ["booking", "details"],              // S08
  ["form-split", "details"],           // S09
  ["form-split", "options"],           // S10
  ["form-split", "options", "details"],// S11
  ["form-split", "details", "options"],// S12
  ["form-split", "booking"],           // S13
  ["form-split", "options", "booking"],// S14
  ["form-split", "booking"],           // S15
  ["form-split", "details"],           // S16
  ["form-card", "booking"],            // S17
  ["form-card", "booking", "details"], // S18
  ["booking", "options"],              // S19
  ["form-card", "booking", "options"], // S20
];

const sites = [];
families.forEach((family, fi) => {
  for (let i = 0; i < 4; i++) {
    const n = fi * 4 + i + 1;
    const id = "s" + String(n).padStart(2, "0");
    sites.push({
      id,
      num: n,
      family,
      variants: {
        process: pools.process[i],
        testimonials: pools.testimonials[i],
        coachingBio: pools.coachingBio[i],
        recognize: pools.recognize[i],
        fourWays: pools.fourWays[i],
        faq: pools.faq[i],
        recSearch: pools.recSearch[i],
        recStructure: pools.recStructure[i],
        conLab: pools.conLab[i],
        conApproach: pools.conApproach[i],
        aboutStory: pools.aboutStory[i],
        aboutHow: pools.aboutHow[i],
        aboutCreds: pools.aboutCreds[i],
        contactStack: contactStacks[n - 1],
      },
    });
  }
});

module.exports = { families, sites };
