import { motion, useReducedMotion } from "framer-motion";

/* ----------------------------------------------------------------------------
   Curtains — one persistent layer that sits above the stage.
   state = "closed"  → full-screen title card; click anywhere / Enter to open
           "open"    → panels gathered at the edges, valance stays on top
           "hidden"  → faded away (editorial index view)
   ------------------------------------------------------------------------- */

// Scalloped valance along the top
function Valance() {
  const n = 9;
  const w = 1000 / n;
  let d = "M0 0 H1000 V46";
  for (let i = n; i > 0; i--) d += ` Q${(i - 0.5) * w} 112 ${(i - 1) * w} 46`;
  d += " Z";
  return (
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="absolute left-0 top-0 h-[11vh] min-h-[56px] w-full drop-shadow-[0_8px_10px_rgba(0,0,0,.45)]" aria-hidden="true">
      <defs>
        <linearGradient id="val" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d1630" />
          <stop offset="1" stopColor="#c8324f" />
        </linearGradient>
      </defs>
      <path d={d} fill="url(#val)" stroke="#e8c27a" strokeWidth="2.5" />
    </svg>
  );
}

export default function Curtains({ state, onOpen, data }) {
  const reduce = useReducedMotion();
  const closed = state === "closed";
  const hidden = state === "hidden";
  const t = reduce ? { duration: 0.01 } : { duration: 2.6, ease: [0.7, 0, 0.2, 1] };

  const panel = (side) => (
    <motion.div
      className={`drape absolute bottom-0 top-0 w-[50.5%] ${side === "left" ? "left-0" : "right-0"}`}
      style={{ transformOrigin: side === "left" ? "left center" : "right center" }}
      initial={false}
      animate={{ scaleX: closed ? 1 : 0.15 }}
      transition={t}
    />
  );

  return (
    <motion.div
      className="absolute inset-0 z-40 overflow-hidden"
      style={{ pointerEvents: closed ? "auto" : "none" }}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.6 }}
      aria-hidden={!closed}
    >
      {panel("left")}
      {panel("right")}

      {/* Spotlight + title card (fades out as the curtain opens) */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{ opacity: closed ? 1 : 0 }}
        transition={{ duration: reduce ? 0.01 : 0.9 }}
      >
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[min(92vw,86vh)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,240,244,.96) 0%, rgba(250,208,220,.85) 45%, rgba(238,141,169,.0) 70%)" }}
        />
        <div className="relative px-6 text-center text-velvet-700">
          <p className="font-script text-4xl sm:text-5xl">{data.curtainPre}</p>
          <h1 className="-mt-2 font-script text-[clamp(3rem,10vw,7rem)] leading-[.95] drop-shadow-[0_2px_0_rgba(255,255,255,.6)]">{data.curtainTitle}</h1>
          <p className="mt-3 font-display text-[10px] uppercase tracking-[.4em] sm:text-xs">with</p>
          <p className="font-display text-sm font-bold uppercase tracking-[.25em] sm:text-lg">{data.curtainWith.replace(/^with\s+/i, "")}</p>
        </div>
      </motion.div>

      {/* The whole curtain is one big button */}
      {closed && (
        <button
          onClick={onOpen}
          autoFocus
          className="absolute inset-0 flex items-end justify-center pb-[9vh] focus:outline-none"
          aria-label={data.curtainPrompt}
        >
          <span className="animate-floaty rounded-full border border-gold/70 bg-velvet-900/80 px-7 py-3 font-display text-sm uppercase tracking-[.3em] text-gold shadow-lg backdrop-blur transition hover:bg-velvet-800 focus-visible:ring-2 focus-visible:ring-gold">
            ✦ {data.curtainPrompt} ✦
          </span>
        </button>
      )}

      <Valance />
    </motion.div>
  );
}
