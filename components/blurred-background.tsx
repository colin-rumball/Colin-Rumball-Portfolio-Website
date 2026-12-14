"use client";

import useProjectSelector from "@/lib/hooks/useProjectSelector";
import { AnimatePresence, motion } from "framer-motion";

const BlurredBackground = () => {
  const { selectedProject, setSelectedProject } = useProjectSelector(
    (state) => state,
  );

  return (
    <AnimatePresence>
      {selectedProject !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6, transition: { duration: 0.4, delay: 0.1 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          onClick={() => {
            document.body.style.overflow = "";
            setSelectedProject(null);
          }}
          className="fixed inset-0 z-blurred-background bg-slate-800"
        />
      )}
    </AnimatePresence>
  );
};

export default BlurredBackground;
