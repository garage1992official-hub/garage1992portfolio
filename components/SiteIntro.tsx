"use client";

import { useEffect, useState } from "react";

type Phase = "entering" | "exiting" | "done";

/**
 * Editorial opening curtain for Garage 1992.
 * Mounted once in RootLayout so it plays exclusively on full page loads
 * (opening via URL or browser hard refresh), never on internal client navigation.
 */
export function SiteIntro() {
  const [phase, setPhase] = useState<Phase>("entering");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 800);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1350);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const handleSkip = () => {
    setPhase("exiting");
    window.setTimeout(() => setPhase("done"), 550);
  };

  if (phase === "done") return null;

  return (
    <div
      className="site-intro"
      data-phase={phase}
      role="region"
      aria-label="Garage 1992 introduction"
    >
      <div className="site-intro-glow" aria-hidden="true" />

      <div className="site-intro-center">
        <p className="site-intro-eyebrow">Trusted Through Generations</p>

        <div className="site-intro-title-mask">
          <strong className="site-intro-title">GARAGE</strong>
        </div>

        <span className="site-intro-rule" aria-hidden="true" />

        <em className="site-intro-est">EST 1992</em>

        <p className="site-intro-motto">
          One Man · Three Decades · Utmost Trust
        </p>
      </div>

      <button
        type="button"
        className="site-intro-skip"
        onClick={handleSkip}
        aria-label="Skip introduction"
      >
        Skip
      </button>
    </div>
  );
}
