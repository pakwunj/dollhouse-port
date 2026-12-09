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
        className="relative flex max-h-full w-full max-w-5xl flex-col overflow-hidden bg-cream shadow-2xl sm:rounded-2xl"
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow transition hover:bg-white">
          ✕
        </button>
        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[280px_1fr]">
          {/* portrait column */}
          <div className="flex flex-col items-center gap-3 bg-blush-200 p-6">
            <div className="flex aspect-[3/4] w-44 items-end justify-center overflow-hidden rounded-t-full border-4 border-velvet-700 bg-blush-100 md:w-full">
              {about.portrait ? <img src={about.portrait} alt={about.name} className="h-full w-full object-cover object-top" /> : <Doll className="h-[92%]" />}
            </div>
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold leading-tight">{about.name}</h2>
              {about.thaiName && <p className="text-lg text-velvet-700">{about.thaiName}</p>}
              {about.nickname && <p className="font-display italic text-ink/80">{about.nickname}</p>}
              <p className="mt-1 text-sm text-ink/80">{about.role}</p>
              {about.school && <p className="mt-1 text-xs text-ink/65">{about.school}</p>}
            </div>
            {about.photos?.length > 0 && (
              <div className="mt-1 grid w-full grid-cols-3 gap-1.5">
                {about.photos.map((p) => <img key={p} src={p} alt="" loading="lazy" className="aspect-square w-full rounded object-cover" />)}
              </div>
            )}
          </div>

          {/* text column */}
          <div className="p-6 sm:p-8">
            <p className="font-display text-xs uppercase tracking-[.3em] text-velvet-600">About me</p>
            {about.quote && <blockquote className="mt-3 border-l-4 border-velvet-600 pl-4 font-display text-lg italic leading-snug">“{about.quote}”</blockquote>}
            {about.bio.map((p, i) => (
              <p key={i} className="mt-3 leading-relaxed">{p}</p>
            ))}

            <p className="mt-7 font-display text-xs uppercase tracking-[.3em] text-velvet-600">Skills</p>
            <div className="mt-3 grid gap-6 lg:grid-cols-2">
              {about.skills.map((g) => (
                <div key={g.group}>
                  <h3 className="mb-2 border-b border-ink/25 pb-1 text-sm font-bold">{g.group}</h3>
                  <ul className="space-y-3">
                    {g.items.map((s) => (
                      <li key={s.name}>
                        <div className="text-sm font-bold text-velvet-700">{s.name}</div>
                        <div className="text-sm leading-snug text-ink/80">{s.detail}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="mb-2 mt-6 border-b border-ink/25 pb-1 text-sm font-bold">Languages</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {about.languages.map((l) => <li key={l} className="rounded-full bg-blush-200 px-3 py-1">{l}</li>)}
            </ul>

            <h3 className="mb-2 mt-6 border-b border-ink/25 pb-1 text-sm font-bold">Contact</h3>
            <div className="flex flex-wrap gap-2">
              {about.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="rounded-full border border-ink/40 px-3.5 py-1.5 text-sm transition hover:bg-ink hover:text-cream">
                  {l.label}
                </a>
              ))}
            </div>
            {about.closing && <p className="mt-8 font-display text-2xl font-bold text-velvet-700">{about.closing}</p>}
            {about.closingQuote && <p className="mt-1 text-sm italic text-ink/70">“{about.closingQuote}”</p>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
