# SCC — 20 Design Directions

Mid-fidelity website directions for **Sadowski Coaching & Consulting**: 20 complete sites (Home, Coaching, Executive Recruiting, Consulting & Facilitation, About, Contact — 120 pages total), generated from one shared design system.

The 20 sites are grouped into **5 style families**, four sites each:

| Sites | Family | Signature |
|---|---|---|
| S01–S04 | Warm Classic | Centered heroes, cream editorial calm |
| S05–S08 | Cinematic | Full-bleed photo heroes under dark gradients |
| S09–S12 | Editorial Split | Image-left panels, alternating photo/text |
| S13–S16 | Type-forward | Oversized Fraunces display heroes |
| S17–S20 | Structural | Dark 50/50 split heroes, grid-built layouts |

Sites within a family share a hero archetype and rotate section variants (process, testimonials, FAQ, page-specific sections), so each is a distinct composition of the same system. This mirrors the Paper design file the directions were designed in.

## Structure

```
src/
  style.css      design tokens + components (single stylesheet, no build deps)
  content.js     all page copy
  templates.js   section renderers (5 hero archetypes + every section variant)
  manifest.js    the 20-site composition map
build.js         composes 121 pages into docs/
docs/            generated output — served by GitHub Pages. Do not edit by hand.
```

## Develop

```bash
node build.js                    # regenerate docs/
python3 -m http.server -d docs   # preview at http://localhost:8000
```

Edit `src/`, rebuild, commit both `src/` and `docs/`.

Type: Fraunces + Figtree (Google Fonts). Imagery: intentional mid-fi placeholders. Testimonials/logos: bracketed placeholders to be replaced with real quotes and clients.
