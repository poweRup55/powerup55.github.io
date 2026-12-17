"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Collage from "@/components/Collage";
import Intro from "@/components/Intro";

// The intro plays every time the site opens.
export default function Home() {
  // null = not decided yet (server render / first paint stays black)
  const [playIntro, setPlayIntro] = useState<boolean | null>(null);
  // true once the site should start fading in (while the head is still eating)
  const [revealed, setRevealed] = useState(false);
  const [blend, setBlend] = useState(false);

  useEffect(() => {
    setPlayIntro(true);
    // Left in the browser by an older version of the site; the privacy page no longer lists it.
    localStorage.removeItem("intro-seen");
  }, []);

  const done = () => {
    setPlayIntro(false);
  };

  return (
    <>
      <AnimatePresence>
        {playIntro !== false && (
          <motion.div
            key="intro"
            // Once revealing, blend in "screen" mode: the black of the clip turns
            // see-through, so the site appears inside the mouth as it closes in.
            className="fixed inset-0 z-50"
            style={{ mixBlendMode: revealed && blend ? "screen" : "normal" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {playIntro ? (
              <Intro
                onReveal={(b) => {
                  setBlend(b);
                  setRevealed(true);
                }}
                onDone={done}
              />
            ) : (
              <div className="fixed inset-0 bg-black" />
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        // Keyboard and screen readers stay on the intro until it is over.
        inert={playIntro !== false}
        initial={{ opacity: 0, filter: "blur(12px)" }}
        // Drop the filter once the fade is over: even blur(0px) traps the fixed category
        // menu inside this wrapper, under the nav's gradient and scrolling with the page.
        animate={revealed ? { opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } } : {}}
        transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
      >
        <Collage show={revealed} />
      </motion.div>
    </>
  );
}
