import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { coverOf, galleryOf } from "../utils/images.js";
import { useKeys } from "../utils/hooks.js";

/* ----------------------------------------------------------------------------
   Scene 4 — project detail (light-box / editorial card).
   ------------------------------------------------------------------------- */

const pad = (n) => String(n).padStart(2, "0");

function Section({ title, children }) {
  return (
    <section className="mt-6">
      <h3 className="mb-2 border-b border-ink/25 pb-1 font-display text-xs font-bold uppercase tracking-[.25em] text-velvet-600">{title}</h3>
      {children}
    </section>
  );
}

export default function ProjectDetail({ category, index, onClose, onGo }) {
  const project = category.projects[index];
  const total = category.projects.length;
  const prev = category.projects[(index - 1 + total) % total];
  const next = category.projects[(index + 1) % total];
  const gallery = galleryOf(project);
  const [shot, setShot] = useState(0);
  const [dir, setDir] = useState(1);
  const [lb, setLb] = useState(null); // lightbox: { items: [src], i }
  const scroller = useRef(null);

  useEffect(() => {
    setShot(0);
    setLb(null);
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const go = (d) => {
    setDir(d);
    onGo((index + d + total) % total);
  };
  const lbGo = (d) => setLb((l) => l && { ...l, i: (l.i + d + l.items.length) % l.items.length });
  useKeys({
    Escape: () => (lb ? setLb(null) : onClose()),
    ArrowRight: () => (lb ? lbGo(1) : total > 1 && go(1)),
    ArrowLeft: () => (lb ? lbGo(-1) : total > 1 && go(-1)),
  });

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-ink/70 p-0 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <motion.article
        className="relative flex w-full max-w-6xl flex-col overflow-hidden bg-cream shadow-2xl sm:rounded-2xl"
        initial={{ y: 60, scale: 0.97, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* top bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-ink/15 px-4 py-2.5 sm:px-6">
          <button onClick={onClose} className="flex items-center gap-1.5 rounded-full bg-velvet-700 px-3.5 py-2 text-sm font-medium text-cream transition hover:bg-velvet-600">
            <span aria-hidden>←</span> Back to {category.label}
          </button>
          <span className="font-display text-sm italic text-ink/70">
            ({pad(index + 1)} / {pad(total)})
          </span>
          <button onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full text-xl transition hover:bg-ink/10">
            ✕
          </button>
        </div>

        {/* scrollable content, swaps with a slide when you go next / prev */}
        <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 40 * dir }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35 }}
            className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10"
          >
            {/* Text column */}
            <div>
              <span className="inline-block rounded-full bg-velvet-700 px-3 py-1 text-xs font-medium tracking-wide text-cream">{project.tag}</span>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{project.title}</h2>
              <p className="mt-2 text-base text-ink/75">{project.summary}</p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-ink/25 py-4 text-sm sm:grid-cols-3">
                <div><dt className="text-xs uppercase tracking-widest text-ink/55">Role</dt><dd className="font-medium">{project.role}</dd></div>
                <div><dt className="text-xs uppercase tracking-widest text-ink/55">Timeline</dt><dd className="font-medium">{project.timeline}</dd></div>
                <div className="col-span-2 sm:col-span-1"><dt className="text-xs uppercase tracking-widest text-ink/55">Client / Context</dt><dd className="font-medium">{project.client}</dd></div>
              </dl>

              <Section title="Overview"><p className="leading-relaxed">{project.overview}</p></Section>
              {project.execution?.length > 0 && <Section title="Execution">
                <ul className="space-y-2">
                  {project.execution.map((e, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed">
                      <span className="mt-0.5 font-display text-sm text-velvet-600">{pad(i + 1)}</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </Section>}
              {project.results?.length > 0 && <Section title="Key Results">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div key={r.label} className="rounded-xl border border-ink/20 bg-white p-3">
                      <div className="font-display text-2xl font-bold text-velvet-700 sm:text-3xl">{r.value}</div>
                      <div className="text-xs text-ink/70">{r.label}</div>
                    </div>
                  ))}
                </div>
              </Section>}
            </div>

            {/* Media: videos, photos, documents, links */}
            <div className="min-w-0 space-y-6">
              {/* Videos */}
              {project.videos?.map((v, i) => (
                <figure key={i} className="m-0 overflow-hidden rounded-xl bg-ink p-2 shadow-lg">
                  {v.src ? (
                    <video controls preload="none" playsInline poster={v.poster} className="aspect-video w-full rounded-lg bg-black">
                      <source src={v.src} type="video/mp4" />
                    </video>
                  ) : (
                    <a href={v.href} target="_blank" rel="noreferrer" className="group relative block" aria-label={`Watch: ${v.caption}`}>
                      <img src={v.poster} alt="" className="aspect-video w-full rounded-lg object-cover" />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-velvet-600/90 text-2xl text-white shadow-xl transition group-hover:scale-110">▶</span>
                      </span>
                    </a>
                  )}
                  <figcaption className="px-1 pb-1 pt-2 text-xs italic text-cream/85">{v.caption} {!v.src && <span aria-hidden>↗</span>}</figcaption>
                </figure>
              ))}

              {/* Photos */}
              <div>
                <div className="overflow-hidden rounded-xl bg-white p-2 shadow-lg">
                  <button type="button" className="block w-full" onClick={() => setLb({ items: gallery.map((g) => g.src), i: shot })} aria-label="Enlarge image">
                    <motion.img
                      key={gallery[shot].src}
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: 1 }}
                      src={gallery[shot].src}
                      alt={gallery[shot].caption}
                      className="max-h-[70vh] w-full rounded-lg bg-cream object-contain"
                    />
                  </button>
                  <p className="px-1 pt-2 text-xs italic text-ink/70">{gallery[shot].caption || project.title}</p>
                </div>
                {gallery.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {gallery.map((g, i) => (
                      <button
                        key={i}
                        onClick={() => setShot(i)}
                        aria-label={`Show image ${i + 1}`}
                        className={`h-16 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${i === shot ? "border-velvet-600" : "border-transparent opacity-70 hover:opacity-100"}`}
                      >
                        <img src={g.src} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Documents */}
              {project.docs?.map((d) => (
                <div key={d.title} className="rounded-xl border border-ink/20 bg-white p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold">📄 {d.title}</h4>
                    {d.href && <a href={d.href} target="_blank" rel="noreferrer" className="shrink-0 rounded-full border border-ink/40 px-2.5 py-1 text-xs hover:bg-ink hover:text-cream">Open original ↗</a>}
                  </div>
                  <div className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto">
                    {d.pages.map((src, i) => (
                      <button key={src} type="button" onClick={() => setLb({ items: d.pages, i })} className="relative h-44 shrink-0 snap-start overflow-hidden rounded border border-ink/15 bg-cream sm:h-52" aria-label={`Open page ${i + 1}`}>
                        <img src={src} alt={`${d.title} page ${i + 1}`} loading="lazy" className="h-full w-auto" />
                        <span className="absolute bottom-1 right-1 rounded bg-ink/80 px-1.5 text-[10px] text-cream">{i + 1}/{d.pages.length}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-ink/60">Tap a page to read it · first {d.pages.length} pages shown</p>
                </div>
              ))}

              {/* External links */}
              {project.links?.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {project.links.map((l) => (
                    <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer" className="inline-block rounded-full border border-ink/40 px-3.5 py-1.5 text-sm transition hover:bg-ink hover:text-cream">{l.label} ↗</a></li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>

        {/* prev / next */}
        <div className="grid shrink-0 grid-cols-2 border-t border-ink/20 text-sm">
          <button onClick={() => go(-1)} disabled={total < 2} className="px-4 py-3 text-left transition hover:bg-blush-100 disabled:opacity-40 sm:px-6">
            <span className="block text-xs uppercase tracking-widest text-ink/55">← Previous</span>
            <span className="block truncate font-display font-bold">{prev.title}</span>
          </button>
          <button onClick={() => go(1)} disabled={total < 2} className="border-l border-ink/20 px-4 py-3 text-right transition hover:bg-blush-100 disabled:opacity-40 sm:px-6">
            <span className="block text-xs uppercase tracking-widest text-ink/55">Next →</span>
            <span className="block truncate font-display font-bold">{next.title}</span>
          </button>
        </div>
      </motion.article>

      {lb && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-2" onClick={(e) => { e.stopPropagation(); setLb(null); }} role="dialog" aria-label="Image viewer">
          <img src={lb.items[lb.i]} alt="" className="max-h-full max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-3 top-3 h-11 w-11 rounded-full bg-white/90 text-xl" onClick={() => setLb(null)} aria-label="Close viewer">✕</button>
          {lb.items.length > 1 && (<>
            <button className="absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/90 text-2xl" onClick={(e) => { e.stopPropagation(); lbGo(-1); }} aria-label="Previous">‹</button>
            <button className="absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full bg-white/90 text-2xl" onClick={(e) => { e.stopPropagation(); lbGo(1); }} aria-label="Next">›</button>
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-sm">{lb.i + 1} / {lb.items.length}</span>
          </>)}
        </div>
      )}
    </motion.div>
  );
}
