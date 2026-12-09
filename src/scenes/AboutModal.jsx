import { motion } from "framer-motion";
import Doll from "../components/Doll.jsx";
import { useKeys } from "../utils/hooks.js";

/* "About Me & Skills" — opens when the visitor clicks the doll. */
export default function AboutModal({ about, onClose }) {
  useKeys({ Escape: onClose });
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-velvet-950/80 p-0 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="About me and skills"
    >
      <motion.div
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden bg-cream shadow-2xl sm:rounded-2xl"
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-xl shadow transition hover:bg-white">
          ✕
        </button>
        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[260px_1fr]">
          {/* portrait column */}
          <div className="flex flex-col items-center gap-3 bg-blush-200 p-6">
            <div className="flex aspect-[3/4] w-40 items-end justify-center overflow-hidden rounded-t-full border-4 border-velvet-700 bg-blush-100 md:w-full">
              {about.portrait ? <img src={about.portrait} alt={about.name} className="h-full w-full object-cover" /> : <Doll className="h-[92%]" />}
            </div>
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold">{about.name}</h2>
              <p className="text-sm text-ink/80">{about.role}</p>
              <p className="text-xs text-ink/60">📍 {about.location}</p>
            </div>
            <ul className="mt-1 flex flex-wrap justify-center gap-1.5">
              {about.facts.map((f) => (
                <li key={f} className="rounded-full bg-white/80 px-2.5 py-1 text-xs">{f}</li>
              ))}
            </ul>
          </div>

          {/* text column */}
          <div className="p-6 sm:p-8">
            <p className="font-display text-xs uppercase tracking-[.3em] text-velvet-600">About me</p>
            {about.bio.map((p, i) => (
              <p key={i} className={`mt-3 leading-relaxed ${i === 0 ? "font-display text-lg" : ""}`}>{p}</p>
            ))}

            <p className="mt-7 font-display text-xs uppercase tracking-[.3em] text-velvet-600">Skills</p>
            <div className="mt-3 grid gap-5 sm:grid-cols-2">
              {about.skills.map((g) => (
                <div key={g.group}>
                  <h3 className="mb-2 border-b border-ink/25 pb-1 text-sm font-bold">{g.group}</h3>
                  <ul className="space-y-2">
                    {g.items.map((s, i) => (
                      <li key={s.name}>
                        <div className="flex justify-between text-sm"><span>{s.name}</span><span className="text-ink/50">{s.level}%</span></div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/10">
                          <motion.div
                            className="h-full rounded-full bg-velvet-600"
                            initial={{ width: 0 }}
                            animate={{ width: `${s.level}%` }}
                            transition={{ delay: 0.25 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <h3 className="mb-2 border-b border-ink/25 pb-1 text-sm font-bold">Languages</h3>
                <ul className="space-y-1 text-sm">{about.languages.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {about.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-full border border-ink/40 px-3.5 py-1.5 text-sm transition hover:bg-ink hover:text-cream">
                  {l.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
