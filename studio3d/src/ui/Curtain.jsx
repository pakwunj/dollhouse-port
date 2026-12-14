import { motion } from "framer-motion";

/* Red velvet curtain. `closed` = covering the screen. The first time it is closed it also
   shows the title card (from site.curtain* in portfolioData.js) and an "Enter" prompt. */
export default function Curtain({ closed, intro, site, onEnter }) {
  const ease = [0.7, 0, 0.25, 1];
  const t = { duration: 0.85, ease };
  return (
    <div className={`curtain ${closed ? "shut" : ""}`} aria-hidden={!closed}>
      <motion.div className="drape-half l" initial={false} animate={{ x: closed ? "0%" : "-102%" }} transition={t} />
      <motion.div className="drape-half r" initial={false} animate={{ x: closed ? "0%" : "102%" }} transition={t} />
      <motion.div className="pelmet" initial={false} animate={{ y: closed ? 0 : "-110%" }} transition={{ ...t, delay: closed ? 0 : 0.25 }} />
      {intro && closed && (
        <motion.button className="card" onClick={onEnter} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}>
          <span className="pre">{site.curtainPre}</span>
          <span className="ttl">{site.curtainTitle}</span>
          <span className="with">{site.curtainWith}</span>
          <span className="enter">{site.curtainPrompt} →</span>
        </motion.button>
      )}
    </div>
  );
}
