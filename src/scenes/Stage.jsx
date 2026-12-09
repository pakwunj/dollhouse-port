import { useState } from "react";
import { motion } from "framer-motion";
import StageArt from "../components/StageArt.jsx";
import Doll from "../components/Doll.jsx";

/* ----------------------------------------------------------------------------
   Scene 2 — the interactive main stage (hub).
   Hotspot positions come from PORTFOLIO_DATA (category.hotspot / site.dollHotspot).
   ------------------------------------------------------------------------- */

function Hotspot({ box, active, number, label, onHover, onClick, interactive, debug, children, round }) {
  return (
    <motion.button
      type="button"
      style={{ ...box }}
      className={`group absolute z-10 cursor-pointer focus:outline-none ${debug ? "outline outline-2 outline-dashed outline-cyan-300" : ""}`}
      tabIndex={interactive ? 0 : -1}
      aria-label={label}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.025 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 18 }}
    >
      {/* glow frame */}
      <span
        className={`pointer-events-none absolute inset-0 transition duration-300 ${round ? "rounded-[40%]" : "rounded-2xl"} ${
          active
            ? "bg-white/20 opacity-100 shadow-[0_0_0_3px_rgba(255,255,255,.9),0_0_36px_10px_rgba(255,214,160,.65)]"
            : "opacity-0"
        }`}
      />
      {children}
      {/* numbered pulse marker (always visible so touch users can see what's tappable) */}
      {number && (
        <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 animate-pulseRing rounded-full bg-gold" />
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-velvet-700 bg-gold font-display text-sm font-bold text-velvet-800 shadow-lg sm:h-9 sm:w-9">
            {number}
          </span>
        </span>
      )}
      {/* tooltip label */}
      <span
        className={`pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-[115%] whitespace-nowrap rounded-full bg-cream px-3 py-1.5 font-display text-xs font-bold text-velvet-800 shadow-xl transition duration-200 sm:text-sm ${
          active ? "opacity-100" : "translate-y-[-90%] opacity-0"
        }`}
      >
        {label}
      </span>
    </motion.button>
  );
}

export default function Stage({ data, categories, interactive, onOpenCategory, onOpenAbout }) {
  const [hovered, setHovered] = useState(null);
  const hover = (id) => (on) => setHovered((h) => (on ? id : h === id ? null : h));
  const { site } = data;

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.35 } }}
      aria-hidden={!interactive}
    >
      {/* backstage wall + spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#8c2a45_0%,#4a0d1e_55%,#240510_100%)]" />
      <div className="absolute left-1/2 top-0 h-[85%] w-[70%] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_165deg,rgba(255,236,200,.16)_180deg,transparent_195deg)]" />

      {/* wooden floor with footlights */}
      <div className="absolute inset-x-0 bottom-0 h-[13vh] bg-[linear-gradient(180deg,#5a2a1c,#2b120c)] shadow-[0_-10px_30px_rgba(0,0,0,.5)]">
        <div className="absolute inset-x-0 top-0 h-1 bg-gold/70" />
        <div className="flex justify-around px-4 pt-1.5">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} className="h-2 w-3 rounded-t-full bg-[#ffe3a3] shadow-[0_0_14px_5px_rgba(255,214,140,.55)]" />
          ))}
        </div>
      </div>

      {/* Title + artwork + legend */}
      <div className="relative flex h-full flex-col items-center px-[9vw] pb-[2vh] pt-[11vh]">
        <p className="mb-1 font-script text-2xl text-blush-200 sm:text-3xl">{site.stageHeading}</p>

        {/* The stage artwork box — hotspots are positioned in % of THIS box */}
        <div
          className="relative z-10 min-h-0 flex-1"
          style={{ aspectRatio: "6 / 7", maxWidth: "100%", maxHeight: "100%" }}
        >
          <div className="absolute inset-0">
            {site.stageArt ? (
              <img src={site.stageArt} alt="" className="h-full w-full object-contain" draggable={false} />
            ) : (
              <StageArt className="h-full w-full drop-shadow-[0_20px_30px_rgba(0,0,0,.5)]" />
            )}
          </div>

          {categories.map((c, i) => (
            <Hotspot
              key={c.id}
              box={c.hotspot}
              number={i + 1}
              label={c.label}
              active={hovered === c.id}
              onHover={hover(c.id)}
              interactive={interactive}
              debug={site.debugHotspots}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                onOpenCategory(c.id, `${((r.left + r.width / 2) / window.innerWidth) * 100}% ${((r.top + r.height / 2) / window.innerHeight) * 100}%`);
              }}
            />
          ))}

          {/* Doll / avatar */}
          <Hotspot
            box={site.dollHotspot}
            label="About me & skills"
            active={hovered === "doll"}
            onHover={hover("doll")}
            interactive={interactive}
            debug={site.debugHotspots}
            onClick={onOpenAbout}
            round
          >
            <motion.span
              className="absolute inset-0 block"
              animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
              style={{ transformOrigin: "50% 100%" }}
            >
              {site.dollArt ? (
                <img src={site.dollArt} alt="" className="h-full w-full object-contain" draggable={false} />
              ) : (
                <Doll className="h-full w-full drop-shadow-[0_6px_6px_rgba(0,0,0,.45)]" />
              )}
            </motion.span>
            <span className="pointer-events-none absolute -right-1 top-0 rounded-full bg-cream px-2 py-0.5 font-display text-[11px] font-bold text-velvet-700 shadow">
              ♥ me
            </span>
          </Hotspot>
        </div>

        {/* Legend: also the touch-friendly shortcut list */}
        <nav className="relative z-10 mt-2 flex max-w-full flex-wrap justify-center gap-1.5 sm:gap-2" aria-label="Portfolio categories">
          {categories.map((c, i) => (
            <button
              key={c.id}
              tabIndex={interactive ? 0 : -1}
              onMouseEnter={() => setHovered(c.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                onOpenCategory(c.id, `${((r.left + r.width / 2) / window.innerWidth) * 100}% ${((r.top + r.height / 2) / window.innerHeight) * 100}%`);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur transition sm:text-sm ${
                hovered === c.id ? "border-gold bg-gold text-velvet-900" : "border-gold/40 bg-velvet-950/70 text-cream hover:border-gold"
              }`}
            >
              <span className={`mr-1.5 font-display font-bold ${hovered === c.id ? "text-velvet-900" : "text-gold"}`}>
                0{i + 1}
              </span>
              {c.label}
            </button>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}
