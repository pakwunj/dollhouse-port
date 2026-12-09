import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "./portfolioData.js";
import Curtains from "./scenes/Curtains.jsx";
import Stage from "./scenes/Stage.jsx";
import CategoryIndex from "./scenes/CategoryIndex.jsx";
import ProjectDetail from "./scenes/ProjectDetail.jsx";
import AboutModal from "./scenes/AboutModal.jsx";

/* ----------------------------------------------------------------------------
   App = the scene controller.
   scene: "curtain" → "stage" → "category"  (+ project detail & about overlays)
   ------------------------------------------------------------------------- */
export default function App() {
  const data = PORTFOLIO_DATA;
  const [scene, setScene] = useState("curtain");
  const [categoryId, setCategoryId] = useState(data.categories[0].id);
  const [projectId, setProjectId] = useState(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const category = data.categories.find((c) => c.id === categoryId);
  const projectIndex = category.projects.findIndex((p) => p.id === projectId);

  const openCategory = (id, origin = "50% 50%") => {
    setZoomOrigin(origin);
    setCategoryId(id);
    setScene("category");
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-velvet-950">
      <AnimatePresence mode="wait">
        {scene === "category" ? (
          <CategoryIndex
            key="category"
            data={data}
            category={category}
            categories={data.categories}
            onSelectCategory={setCategoryId}
            onBack={() => setScene("stage")}
            onOpenProject={setProjectId}
            onOpenAbout={() => setAboutOpen(true)}
          />
        ) : (
          <motion.div
            key="stage"
            className="absolute inset-0"
            style={{ transformOrigin: zoomOrigin }}
            initial={false}
            exit={{ scale: 2.4, filter: "blur(8px)", transition: { duration: 0.6, ease: [0.5, 0, 0.9, 0.4] } }}
          >
            <Stage
              data={data}
              categories={data.categories}
              interactive={scene === "stage"}
              onOpenCategory={openCategory}
              onOpenAbout={() => setAboutOpen(true)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Curtains
        data={data.site}
        state={scene === "curtain" ? "closed" : scene === "stage" ? "open" : "hidden"}
        onOpen={() => setScene("stage")}
      />

      <AnimatePresence>
        {aboutOpen && <AboutModal key="about" about={data.about} onClose={() => setAboutOpen(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {projectIndex >= 0 && (
          <ProjectDetail
            key="detail"
            category={category}
            index={projectIndex}
            onClose={() => setProjectId(null)}
            onGo={(i) => setProjectId(category.projects[i].id)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
