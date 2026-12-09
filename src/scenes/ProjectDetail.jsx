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
  const scroller = useRef(null);

  useEffect(() => {
    setShot(0);
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const go = (d) => {
    setDir(d);
    onGo((index + d + total) % total);
  };
  useKeys({ Escape: onClose, ArrowRight: () => total > 1 && go(1), ArrowLeft: () => total > 1 && go(-1) });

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
              <Section title="Execution">
                <ul className="space-y-2">
                  {project.execution.map((e, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed">
                      <span className="mt-0.5 font-display text-sm text-velvet-600">{pad(i + 1)}</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </Section>
              <Section title="Key Results">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.results.map((r) => (
                    <div key={r.label} className="rounded-xl border border-ink/20 bg-white p-3">
                      <div className="font-display text-2xl font-bold text-velvet-700 sm:text-3xl">{r.value}</div>
                      <div className="text-xs text-ink/70">{r.label}</div>
                    </div>
                  ))}
                </div>
              </Section>
            </div>

            {/* Media gallery */}
            <div className="lg:sticky lg:top-0 lg:self-start">
              <div className="overflow-hidden rounded-xl bg-white p-2 shadow-lg">
                <motion.img
                  key={gallery[shot].src}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: 1 }}
                  src={gallery[shot].src}
                  alt={gallery[shot].caption}
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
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
    </motion.div>
  );
}
