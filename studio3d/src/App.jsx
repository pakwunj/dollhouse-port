import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@data";
import Scene from "./three/Scene.jsx";
import Panel from "./ui/Panel.jsx";
import Curtain from "./ui/Curtain.jsx";
import Index from "./ui/Index.jsx";
import { coverOf, galleryOf } from "./lib/images.js";

/* ============================================================================
   Content comes from ../src/portfolioData.js  (PORTFOLIO_DATA — edit that file).
   The few strings that are specific to THIS 3D layout live right here:
   ========================================================================== */
const LAYOUT = {
  brand: "PAKWUN JINDARAT",
  // left-hand menu, in order; `id` must match a category id in PORTFOLIO_DATA (or "about")
  menu: [
    { id: "work", label: "work experience" },
    { id: "university", label: "university projects" },
    { id: "creative", label: "creative projects" },
    { id: "language", label: "global & language" },
    { id: "achievements", label: "achievements" },
    { id: "about", label: "about me" },
  ],
  // bottom-left links (paste your own URLs; TikTok & Letterboxd are placeholders)
  socials: [
    { label: "LinkedIn", href: "http://www.linkedin.com/in/pakwunjindarat" },
    { label: "Instagram", href: "https://www.instagram.com/pakwun" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
    { label: "Letterboxd", href: "https://letterboxd.com/" },
  ],
  hint: "Drag to rotate 3D stage  •  Click pins to explore",
};

const pad = (n) => String(n).padStart(2, "0");

function EdgeNumber({ value, side }) {
  return (
    <div className={`edge edge-${side}`} aria-hidden>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "35%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-35%", opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
          style={{ display: "inline-block" }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const D = PORTFOLIO_DATA;
  const cats = D.categories;
  const [view, setView] = useState("home"); // home | cat | stage
  const [catId, setCatId] = useState(null); // category shown in the "cat" view
  const [aboutOpen, setAboutOpen] = useState(false);
  const [shut, setShut] = useState(true); // curtain closed?
  const [intro, setIntro] = useState(true); // first-time title card
  const [active, setActive] = useState(null); // (stage view) category id | "about" | null
  const [hover, setHover] = useState(null);
  const [project, setProject] = useState(null); // index inside the active category
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const shift = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const on = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  const mobile = size.w < 900 || size.h > size.w; // phones + iPad portrait get a bottom sheet
  const detail = project != null;
  const panelW = mobile ? 0 : Math.min(detail ? 720 : 580, size.w * 0.9);

  // keep the 3D scene visible next to the panel
  useEffect(() => {
    if (!active) shift.current = { x: 0, y: 0 };
    else if (mobile) shift.current = { x: 0, y: size.h * (detail ? 0.4 : 0.3) };
    else shift.current = { x: panelW / 2, y: 0 };
  }, [active, mobile, panelW, size.h, detail]);

  const labels = useMemo(() => {
    const o = {};
    LAYOUT.menu.forEach((m) => (o[m.id] = m.label));
    return o;
  }, []);

  const select = (id) => {
    setProject(null);
    setActive(id);
  };
  // close the curtain, swap the view behind it, open again
  const go = (fn) => {
    setShut(true);
    setTimeout(() => { fn(); setShut(false); }, 900);
  };
  const enter = () => { setIntro(false); setShut(false); };
  const toHome = () => go(() => { setView("home"); setCatId(null); setProject(null); setActive(null); setAboutOpen(false); });
  const toCat = (id) => go(() => { setCatId(id); setProject(null); setView("cat"); });
  const toStage = () => go(() => { setActive(null); setProject(null); setAboutOpen(false); setView("stage"); });
  const close = () => {
    setProject(null);
    setActive(null);
    document.body.style.cursor = "";
  };

  const ui = useMemo(() => ({ active, hover, setHover, select }), [active, hover]);

  // big edge numbers follow hover first, then the open zone
  const focusId = hover || active;
  const idx = focusId && focusId !== "about" ? cats.findIndex((c) => c.id === focusId) + 1 : 0;
  const total = cats.length;

  const cat = cats.find((c) => c.id === (view === "stage" ? active : catId));
  const home = view !== "stage";
  const D_ = D.about;
  const intro_ = { title: D.site.ownerName.toLowerCase(), line1: D.site.tagline, line2: "This is my portfolio." };
  const contact = [
    { label: "Email", href: D_.links.find((l) => l.href.startsWith("mailto"))?.href },
    { label: "Instagram", href: LAYOUT.socials[1].href },
    { label: "Linkedin", href: LAYOUT.socials[0].href },
  ];
  const short = { work: "work.", university: "uni.", creative: "creative.", language: "global.", achievements: "awards." };
  const homeItems = cats.map((c, i) => ({
    id: c.id, n: i + 1, title: c.label, sub: `${c.projects.length} ${c.projects.length === 1 ? "project" : "projects"}`,
    images: c.projects.slice(0, 2).map(coverOf),
  }));
  const catItems = cat ? cat.projects.map((p, i) => ({
    id: p.id, n: i + 1, title: p.title, sub: `${p.tag || ""} / ${p.year || ""}`,
    images: [coverOf(p)],
  })) : [];
  const topNav = (
    <>
      {view === "cat" && <button onClick={toHome}>← Index</button>}
      <button onClick={toStage}>3D Stage</button>
      <button onClick={() => setAboutOpen(true)}>About</button>
    </>
  );

  const stageOn = view === "stage";
  return (
    <div className="app">
      {home && (
        <Index
          key={view + catId}
          name={view === "cat" ? short[catId] : "kwun."}
          items={view === "cat" ? catItems : homeItems}
          onOpen={(id) => (view === "cat" ? setProject(cat.projects.findIndex((p) => p.id === id)) : toCat(id))}
          intro={view === "cat" ? { title: cat.label, line1: cat.blurb, line2: "" } : intro_}
          blurb={D_.quote}
          contact={contact}
          nav={topNav}
          listTitle="Portfolio index"
        />
      )}
      {stageOn && <>
      <EdgeNumber value={pad(idx)} side="left" />
      <EdgeNumber value={`/${pad(total)}`} side="right" />

      <motion.div className="canvas-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        <Scene ui={ui} shift={shift} labels={labels} />
      </motion.div>

      <nav className="menu" aria-label="Portfolio sections">
        <button className="back" onClick={toHome}>← index</button>
        {LAYOUT.menu.map((m) => (
          <button
            key={m.id}
            className={`${active === m.id ? "on" : ""} ${hover === m.id ? "hot" : ""}`}
            onClick={() => select(m.id)}
            onPointerEnter={() => setHover(m.id)}
            onPointerLeave={() => setHover((h) => (h === m.id ? null : h))}
          >
            {m.label}
          </button>
        ))}
      </nav>

      <button className="brand" onClick={close} aria-label="Back to the full stage">
        {LAYOUT.brand}
      </button>

      <ul className="socials">
        {LAYOUT.socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          </li>
        ))}
      </ul>
      <div className={`hint ${active && mobile ? "gone" : ""}`}>
        <span>{LAYOUT.hint}</span>
        <em>© {new Date().getFullYear()} {D.site.ownerName}. All rights reserved.</em>
      </div>

      </>}

      <AnimatePresence>
        {home && (project != null || aboutOpen) && (
          <Panel
            key="hpanel"
            data={D}
            cat={aboutOpen ? null : cat}
            about={aboutOpen}
            catIndex={cat ? cats.indexOf(cat) + 1 : 0}
            total={total}
            project={aboutOpen ? null : project}
            setProject={setProject}
            onClose={() => { setProject(null); setAboutOpen(false); }}
            width={Math.min(760, size.w * 0.92)}
            mobile={mobile}
            menuLabel={cat ? cat.label : ""}
          />
        )}
        {stageOn && active && (
          <Panel
            key="panel"
            data={D}
            cat={cat}
            about={active === "about"}
            catIndex={cat ? cats.indexOf(cat) + 1 : 0}
            total={total}
            project={project}
            setProject={setProject}
            onClose={close}
            width={panelW}
            mobile={mobile}
            menuLabel={labels[active]}
          />
        )}
      </AnimatePresence>
      <Curtain closed={shut} intro={intro} site={D.site} onEnter={enter} />
    </div>
  );
}
