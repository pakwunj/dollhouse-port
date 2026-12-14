import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const pad = (n) => String(n).padStart(2, "0");

/* deterministic scatter in the left ~60% of the screen (clear of the big vertical name) */
function spots(n) {
  const narrow = window.innerWidth < 900 || window.innerHeight > window.innerWidth;
  const out = [];
  const cols = Math.ceil(Math.sqrt(n * 1.5));
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    const jx = ((i * 37) % 11) / 11 - 0.5, jy = ((i * 53) % 13) / 13 - 0.5;
    out.push({
      x: narrow ? 3 + ((c + 0.5 + jx * 0.4) / cols) * 58 : 17 + ((c + 0.5 + jx * 0.5) / cols) * 34,
      y: narrow ? 2 + ((r + 0.5 + jy * 0.3) / rows) * 70 : 16 + ((r + 0.5 + jy * 0.5 + (c % 2) * 0.18) / rows) * 62,
      w: 9 + ((i * 7) % 5) * 1.3,
      rot: [-3, 2, -1.5, 3, -2.5, 1][i % 6],
    });
  }
  return out;
}

/* Yaara-style spatial index: huge vertical title, blurred scattered images that sharpen on hover,
   and a numbered list on the right. Used for the home page and for each category. */
export default function Index({ name, items, onOpen, intro, blurb, contact, nav, listTitle }) {
  const [hot, setHot] = useState(null);
  const pics = useMemo(() => {
    const flat = items.flatMap((it) => it.images.map((src) => ({ id: it.id, n: it.n, src })));
    const sp = spots(flat.length);
    return flat.map((f, i) => ({ ...f, ...sp[i], k: i }));
  }, [items]);

  return (
    <div className="idx">
      <motion.h1 className="vname" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.5 }}>
        {name}
      </motion.h1>

      <div className="idx-intro">
        <b>{intro.title}</b>
        <span>{intro.line1}</span>
        <span>{intro.line2}</span>
      </div>
      <nav className="idx-nav">{nav}</nav>

      <div className="scatter">
        {pics.map((p, i) => (
          <motion.button
            key={p.k}
            className={`pic ${hot === p.id ? "hot" : ""}`}
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}vw`, rotate: `${p.rot}deg`, zIndex: hot === p.id ? 20 : 1 }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.045, duration: 0.7 }}
            onPointerEnter={() => setHot(p.id)}
            onPointerLeave={() => setHot((h) => (h === p.id ? null : h))}
            onFocus={() => setHot(p.id)}
            onClick={() => onOpen(p.id)}
            aria-label={items.find((x) => x.id === p.id)?.title}
          >
            <img src={p.src} alt="" draggable={false} />
            <i>{`{${pad(p.n)}}`}</i>
          </motion.button>
        ))}
      </div>

      <ul className="idx-list" aria-label={listTitle}>
        {items.map((it, i) => (
          <motion.li key={it.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 + i * 0.04 }}>
            <button
              className={hot === it.id ? "hot" : ""}
              onPointerEnter={() => setHot(it.id)}
              onPointerLeave={() => setHot((h) => (h === it.id ? null : h))}
              onFocus={() => setHot(it.id)}
              onClick={() => onOpen(it.id)}
            >
              <span className="t">{it.title}</span>
              <span className="s">{it.sub}</span>
              <span className="n">{`{${pad(it.n)}}`}</span>
            </button>
          </motion.li>
        ))}
      </ul>

      <p className="idx-blurb">{blurb}</p>
      <div className="idx-contact">
        <b>Talk to me..</b>
        {contact.map((c) => (
          <a key={c.label} href={c.href} target="_blank" rel="noreferrer">{c.label}</a>
        ))}
      </div>
    </div>
  );
}
