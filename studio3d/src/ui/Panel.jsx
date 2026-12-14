import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { coverOf, galleryOf } from "../lib/images.js";

const pad = (n) => String(n).padStart(2, "0");
const tilt = (i) => [-2.2, 1.6, -1, 2.4, -1.8, 1][i % 6];

/* Slide-over editorial panel: category list → project detail, or the About page. */
export default function Panel({ data, cat, about, catIndex, total, project, setProject, onClose, width, mobile, menuLabel }) {
  const [lb, setLb] = useState(null); // lightbox {items,i}
  const scroller = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (lb) setLb(null);
        else if (project != null) setProject(null);
        else onClose();
      } else if (project != null && !lb && cat) {
        const n = cat.projects.length;
        if (e.key === "ArrowRight") setProject((project + 1) % n);
        if (e.key === "ArrowLeft") setProject((project - 1 + n) % n);
      } else if (lb) {
        if (e.key === "ArrowRight") setLb((l) => ({ ...l, i: (l.i + 1) % l.items.length }));
        if (e.key === "ArrowLeft") setLb((l) => ({ ...l, i: (l.i - 1 + l.items.length) % l.items.length }));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lb, project, cat, onClose, setProject]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project, cat?.id, about]);

  const detail = project != null && cat;
  const style = mobile ? undefined : { width };
  return (
    <>
      <motion.aside
        className={`panel ${detail ? "detail" : ""} ${mobile ? "sheet" : ""}`}
        style={style}
        initial={mobile ? { y: "100%" } : { x: "100%" }}
        animate={mobile ? { y: 0 } : { x: 0 }}
        exit={mobile ? { y: "100%" } : { x: "100%" }}
        transition={{ type: "spring", stiffness: 240, damping: 30 }}
        role="dialog"
        aria-label={about ? "About me" : cat?.label}
      >
        <header className="panel-top">
          {detail ? (
            <button className="link-btn" onClick={() => setProject(null)}>← {menuLabel}</button>
          ) : (
            <span className="mono">{about ? "about / me" : `${pad(catIndex)} / ${pad(total)}`}</span>
          )}
          {detail && <span className="mono">{pad(project + 1)} / {pad(cat.projects.length)}</span>}
          <button className="x" onClick={onClose} aria-label="Close panel">✕</button>
        </header>

        <div className="panel-scroll" ref={scroller}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={about ? "about" : `${cat.id}-${project}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {about ? (
                <About about={data.about} />
              ) : detail ? (
                <Detail cat={cat} i={project} go={setProject} openLb={setLb} />
              ) : (
                <CategoryList cat={cat} open={setProject} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.aside>

      {lb && (
        <div className="lightbox" onClick={() => setLb(null)} role="dialog" aria-label="Image viewer">
          <img src={lb.items[lb.i]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="lb-x" onClick={() => setLb(null)} aria-label="Close viewer">✕</button>
          {lb.items.length > 1 && (
            <>
              <button className="lb-n l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setLb((l) => ({ ...l, i: (l.i - 1 + l.items.length) % l.items.length })); }}>‹</button>
              <button className="lb-n r" aria-label="Next" onClick={(e) => { e.stopPropagation(); setLb((l) => ({ ...l, i: (l.i + 1) % l.items.length })); }}>›</button>
              <span className="lb-c">{lb.i + 1} / {lb.items.length}</span>
            </>
          )}
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------ category list */
function CategoryList({ cat, open }) {
  return (
    <div className="pad">
      <h2 className="title">{cat.label}</h2>
      <p className="lede">{cat.blurb}</p>
      <ul className="polaroids">
        {cat.projects.map((p, i) => (
          <li key={p.id}>
            <button className="polaroid" style={{ "--tilt": `${tilt(i)}deg` }} onClick={() => open(i)}>
              <span className="photo"><img src={coverOf(p)} alt="" loading="lazy" /></span>
              <span className="cap">
                <b>{pad(i + 1)}</b> {p.title}
                <small>{[p.year, p.tag].filter(Boolean).join(" · ")}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----------------------------------------------------------- project detail */
function Detail({ cat, i, go, openLb }) {
  const p = cat.projects[i];
  const n = cat.projects.length;
  const gallery = galleryOf(p);
  const [shot, setShot] = useState(0);
  useEffect(() => setShot(0), [p.id]);
  const prev = cat.projects[(i - 1 + n) % n];
  const next = cat.projects[(i + 1) % n];
  return (
    <div className="pad">
      <span className="tag">{p.tag}</span>
      <h2 className="title sm">{p.title}</h2>
      <p className="lede">{p.summary}</p>
      <dl className="meta">
        <div><dt>role</dt><dd>{p.role}</dd></div>
        <div><dt>timeline</dt><dd>{p.timeline}</dd></div>
        <div><dt>client</dt><dd>{p.client}</dd></div>
      </dl>

      <h3 className="h">Overview</h3>
      <p className="body">{p.overview}</p>

      {p.execution?.length > 0 && (
        <>
          <h3 className="h">Execution</h3>
          <ol className="steps">
            {p.execution.map((e, k) => <li key={k}><b>{pad(k + 1)}</b><span>{e}</span></li>)}
          </ol>
        </>
      )}
      {p.results?.length > 0 && (
        <>
          <h3 className="h">Key results</h3>
          <div className="results">
            {p.results.map((r) => (
              <div key={r.label}><strong>{r.value}</strong><span>{r.label}</span></div>
            ))}
          </div>
        </>
      )}

      {p.videos?.map((v, k) => (
        <figure key={k} className="video">
          {v.src ? (
            <video controls preload="none" playsInline poster={v.poster}><source src={v.src} type="video/mp4" /></video>
          ) : (
            <a href={v.href} target="_blank" rel="noreferrer" aria-label={`Watch: ${v.caption}`}>
              <img src={v.poster} alt="" /><span className="play">▶</span>
            </a>
          )}
          <figcaption>{v.caption}{!v.src && " ↗"}</figcaption>
        </figure>
      ))}

      <h3 className="h">Gallery</h3>
      <button className="hero" onClick={() => openLb({ items: gallery.map((g) => g.src), i: shot })} aria-label="Enlarge image">
        <img src={gallery[shot].src} alt={gallery[shot].caption} />
      </button>
      <p className="cap2">{gallery[shot].caption || p.title}</p>
      {gallery.length > 1 && (
        <div className="thumbs">
          {gallery.map((g, k) => (
            <button key={k} className={k === shot ? "on" : ""} onClick={() => setShot(k)} aria-label={`Image ${k + 1}`}>
              <img src={g.src} alt="" />
            </button>
          ))}
        </div>
      )}

      {p.docs?.map((d) => (
        <div key={d.title} className="doc">
          <div className="doc-top">
            <b>{d.title}</b>
            {d.href && <a href={d.href} target="_blank" rel="noreferrer">Open original ↗</a>}
          </div>
          <div className="doc-pages">
            {d.pages.map((src, k) => (
              <button key={src} onClick={() => openLb({ items: d.pages, i: k })} aria-label={`Page ${k + 1}`}>
                <img src={src} alt="" loading="lazy" /><i>{k + 1}</i>
              </button>
            ))}
          </div>
        </div>
      ))}

      {p.links?.length > 0 && (
        <ul className="chips">
          {p.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a></li>)}
        </ul>
      )}

      <nav className="pn">
        <button onClick={() => go((i - 1 + n) % n)} disabled={n < 2}><small>← previous</small><span>{prev.title}</span></button>
        <button onClick={() => go((i + 1) % n)} disabled={n < 2}><small>next →</small><span>{next.title}</span></button>
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------- about */
function About({ about }) {
  return (
    <div className="pad">
      <div className="about-head">
        {about.portrait && <img src={about.portrait} alt={about.name} className="portrait" />}
        <div>
          <h2 className="title sm">{about.name}</h2>
          <p className="th">{about.thaiName} · {about.nickname}</p>
          <p className="lede" style={{ marginTop: 8 }}>{about.role}</p>
        </div>
      </div>
      {about.school && <p className="small">{about.school}</p>}
      {about.quote && <blockquote>“{about.quote}”</blockquote>}
      {about.bio.map((t, i) => <p className="body" key={i}>{t}</p>)}

      {about.photos?.length > 0 && (
        <div className="mini-photos">
          {about.photos.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
        </div>
      )}

      <h3 className="h">Skills</h3>
      {about.skills.map((g) => (
        <div key={g.group} className="skill-group">
          <h4>{g.group}</h4>
          <ul>{g.items.map((s) => <li key={s.name}><b>{s.name}</b><span>{s.detail}</span></li>)}</ul>
        </div>
      ))}

      <h3 className="h">Languages</h3>
      <ul className="chips plain">{about.languages.map((l) => <li key={l}><span>{l}</span></li>)}</ul>

      <h3 className="h">Contact</h3>
      <ul className="chips">
        {about.links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>)}
      </ul>
      {about.closing && <p className="closing">{about.closing}</p>}
      {about.closingQuote && <p className="small">“{about.closingQuote}”</p>}
    </div>
  );
}
