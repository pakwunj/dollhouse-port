import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { coverOf } from "../utils/images.js";

/* ----------------------------------------------------------------------------
   Scene 3 — category & project index (editorial / spatial layout).
   Left: floating polaroids.  Right: numbered index list + category navigation.
   ------------------------------------------------------------------------- */

// Auto layout: polaroids are scattered over a loose grid (centre points in % of the area),
// with a small deterministic jitter + tilt so every category looks hand-placed.
function layoutFor(n) {
  const cols = n <= 4 ? 2 : n <= 9 ? 3 : 4;
  const rows = Math.ceil(n / cols);
  const jit = (i, k) => Math.sin(i * 12.9898 + k * 78.233) * 43758.5453 % 1; // −1…1
  return Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / cols), c = i % cols;
    const shift = r % 2 ? 0.18 : -0.06; // stagger rows
    return {
      cx: Math.min(88, Math.max(12, ((c + 0.5 + shift) / cols) * 100 + jit(i, 1) * 4)),
      cy: ((r + 0.5) / rows) * 100 + jit(i, 2) * 4,
      r: Math.round(jit(i, 3) * 50) / 10, // tilt ±5°
      w: Math.min(210, 92 / cols) , // card width as % (capped in px below)
      rows,
    };
  });
}
const pad = (n) => String(n).padStart(2, "0");

export default function CategoryIndex({ data, category, categories, onSelectCategory, onBack, onOpenProject, onOpenAbout }) {
  const [hoverId, setHoverId] = useState(null);
  const { site } = data;
  const spots = layoutFor(category.projects.length);
  const rows = spots[0]?.rows || 1;
  const canDrag = typeof window !== "undefined" && window.matchMedia?.("(pointer: fine)").matches;
  const catIndex = categories.findIndex((c) => c.id === category.id);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col bg-cream text-ink"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ---------- Persistent navigation bar ---------- */}
      <header className="z-10 flex shrink-0 items-center gap-2 border-b border-ink/15 bg-cream px-3 py-2 sm:gap-4 sm:px-5">
        <button
          onClick={onBack}
          className="flex shrink-0 items-center gap-1.5 rounded-full bg-velvet-700 px-3 py-2 text-sm font-medium text-cream transition hover:bg-velvet-600 focus-visible:ring-2 focus-visible:ring-velvet-500"
        >
          <span aria-hidden>←</span> <span className="hidden sm:inline">Main Stage</span>
          <span className="sm:hidden">Stage</span>
        </button>
        <span className="hidden font-display text-lg italic lg:block">{site.ownerName}</span>
        <nav className="no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto" aria-label="Categories">
          {categories.map((c, i) => (
            <button
              key={c.id}
              onClick={() => onSelectCategory(c.id)}
              aria-current={c.id === category.id ? "page" : undefined}
              className={`shrink-0 rounded-full px-3 py-2 text-sm transition ${
                c.id === category.id ? "bg-ink text-cream" : "text-ink/70 hover:bg-ink/10"
              }`}
            >
              <span className="mr-1 font-display text-xs opacity-60">({pad(i + 1)})</span>
              {c.label}
            </button>
          ))}
        </nav>
        <button
          onClick={onOpenAbout}
          className="shrink-0 rounded-full border border-ink/30 px-3 py-2 text-sm transition hover:bg-ink hover:text-cream"
        >
          About<span className="hidden sm:inline"> me</span>
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* ---------- Left: floating polaroids ---------- */}
        <section className="relative h-[46%] min-h-0 flex-none overflow-y-auto overflow-x-hidden lg:h-auto lg:flex-1" aria-label="Project thumbnails">
          {/* big vertical category title, like the reference layout */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={category.id + "t"}
              className="vertical-text pointer-events-none absolute bottom-4 left-3 top-4 hidden select-none font-display text-[clamp(2rem,3.8vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-ink/90 lg:block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.35 }}
            >
              {category.label}
            </motion.h2>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div key={category.id} className="relative lg:ml-[11%]" style={{ minHeight: `max(100%, ${rows * 300}px)` }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              {category.projects.map((p, i) => {
                const s = spots[i];
                const on = hoverId === p.id;
                const dim = hoverId && !on;
                return (
                  <div key={p.id} className="absolute" style={{ left: `${s.cx}%`, top: `${s.cy}%`, width: `min(${s.w}%, 210px)`, transform: "translate(-50%,-50%)", zIndex: on ? 20 : 1 }}>
                  <motion.figure
                    className={`m-0 w-full cursor-pointer ${canDrag ? "touch-none" : ""}`}
                    initial={{ opacity: 0, y: 40, rotate: s.r * 3 }}
                    animate={{ opacity: dim ? 0.4 : 1, y: 0, rotate: s.r, scale: on ? 1.1 : 1 }}
                    transition={{ delay: on || dim ? 0 : 0.08 * i, type: "spring", stiffness: 220, damping: 20 }}
                    drag={canDrag}
                    dragMomentum={false}
                    dragElastic={0.2}
                    whileDrag={{ scale: 1.08, zIndex: 30 }}
                    onTap={() => onOpenProject(p.id)}
                    onHoverStart={() => setHoverId(p.id)}
                    onHoverEnd={() => setHoverId(null)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${p.title}`}
                    onKeyDown={(e) => e.key === "Enter" && onOpenProject(p.id)}
                    onFocus={() => setHoverId(p.id)}
                    onBlur={() => setHoverId(null)}
                  >
                    {/* idle floating wobble, offset per card */}
                    <div className="animate-floaty" style={{ animationDuration: `${4 + (i % 3)}s`, animationDelay: `${i * 0.4}s` }}>
                      <div className={`bg-white p-2 pb-6 shadow-[0_10px_24px_rgba(28,26,74,.25)] transition ${on ? "shadow-[0_18px_40px_rgba(124,22,48,.45)] ring-2 ring-velvet-600" : ""}`}>
                        <img src={coverOf(p)} alt="" draggable={false} className="aspect-[4/5] w-full select-none object-cover" />
                        <figcaption className="absolute bottom-1.5 left-2 right-2 truncate font-display text-[11px] italic text-ink/80">
                          ({pad(i + 1)}) {p.title}
                        </figcaption>
                      </div>
                    </div>
                  </motion.figure>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* ---------- Right: index list ---------- */}
        <aside className="flex min-h-0 flex-1 flex-col border-t border-ink/15 bg-cream lg:w-[400px] lg:flex-none lg:border-l lg:border-t-0 xl:w-[440px]">
          <div className="shrink-0 px-5 pb-3 pt-4">
            <p className="font-display text-xs uppercase tracking-[.25em] text-velvet-600">
              ({pad(catIndex + 1)}) / {pad(categories.length)}
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight lg:hidden">{category.label}</h2>
            <p className="mt-1 text-sm text-ink/75">{category.blurb}</p>
          </div>

          <ol className="min-h-0 flex-1 overflow-y-auto border-t border-ink" role="list">
            {category.projects.map((p, i) => {
              const on = hoverId === p.id;
              return (
                <li key={p.id} className="border-b border-ink/20">
                  <button
                    onClick={() => onOpenProject(p.id)}
                    onMouseEnter={() => setHoverId(p.id)}
                    onMouseLeave={() => setHoverId(null)}
                    onFocus={() => setHoverId(p.id)}
                    onBlur={() => setHoverId(null)}
                    className={`grid w-full grid-cols-[2.2rem_1fr_auto] items-baseline gap-x-2 px-5 py-3.5 text-left transition ${
                      on ? "bg-velvet-700 text-cream" : "hover:bg-blush-100"
                    }`}
                  >
                    <span className="font-display text-sm opacity-70">({pad(i + 1)})</span>
                    <span>
                      <span className="block font-display text-lg font-bold leading-snug">{p.title}</span>
                      <span className={`block text-xs ${on ? "text-cream/80" : "text-ink/65"}`}>
                        {p.role} · {p.timeline}
                      </span>
                    </span>
                    <span className={`rounded-full border px-2 py-0.5 text-[11px] ${on ? "border-cream/60" : "border-ink/40"}`}>{p.tag}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <footer className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink px-5 py-3 text-xs">
            <span className="font-medium">Talk to me:</span>
            {data.about.links.slice(0, 3).map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="underline decoration-ink/40 underline-offset-2 hover:text-velvet-600">
                {l.label}
              </a>
            ))}
          </footer>
        </aside>
      </div>
    </motion.div>
  );
}
