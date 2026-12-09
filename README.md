# Portfolio of Wonders — interactive theatre portfolio

A one-page interactive portfolio told as a stage show.

1. **Curtain** — full-screen velvet curtain with a title card. Click anywhere (or press Enter) and it parts.
2. **Main stage** — a stage illustration with 5 numbered hotspots (the portfolio categories) and a doll that opens *About me & Skills*.
3. **Category index** — editorial split layout: draggable floating polaroids on the left, numbered index list + category nav on the right.
4. **Project detail** — light-box card with role, timeline, overview, execution, key results, image gallery, prev/next (← → keys) and *Back to category* (Esc).

Stack: Vite + React + Tailwind CSS + Framer Motion. Works with mouse, touch (iPad) and keyboard.

## Run

```bash
npm install
npm run dev      # dev server
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Put in your own content — edit `src/portfolioData.js` only

Currently filled with Pakwun Jindarat's real portfolio (from the PDF). Media sits in `public/media/` (`img/`, `doc/` page images, `video/` compressed mp4 + posters). Videos are short 480p previews with a link to the full original; documents show their first pages with an *Open original* link.

Everything (text, images, project lists, hotspot positions) lives in the
`PORTFOLIO_DATA` object at the top of that file, with comments explaining each field.

- **Add / remove a project:** copy or delete a `{ ... }` block in a category's `projects` array (keep `id` unique).
- **Images:** drop files in `public/images/` and reference them as `"/images/photo.jpg"`. Any `null` image gets an auto-generated placeholder.
- **Your stage artwork:** set `site.stageArt` (6:7 portrait works best). Move each clickable zone with the category's `hotspot` (`top/left/width/height` in %). Set `site.debugHotspots: true` to see the boxes while tuning.
- **Your doll:** set `site.dollArt` (transparent PNG) and position with `site.dollHotspot`.
- **Colours / fonts:** `tailwind.config.js` (`velvet`, `blush`, `cream`, `ink`, `gold`).

## Code map

| File | Role |
| --- | --- |
| `src/App.jsx` | Scene controller (curtain → stage → category, plus overlays) |
| `src/scenes/Curtains.jsx` | Curtain + valance, opening animation |
| `src/scenes/Stage.jsx` | Stage hub, hotspots, tooltips, legend |
| `src/scenes/CategoryIndex.jsx` | Polaroids + numbered index + category nav |
| `src/scenes/ProjectDetail.jsx` | Project light-box |
| `src/scenes/AboutModal.jsx` | About me & skills |
| `src/components/StageArt.jsx`, `Doll.jsx` | Placeholder artwork (SVG) |
