"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const INTRO_EVENT = "portfolio:intro-complete";
const FLOW_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fragments = [
  {
    id: "spatial-01",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/interior-designing-and-furnitures-using-ai/furniture-breakdown/1.png",
    label: "SPATIAL",
    width: "clamp(94px, 12vw, 170px)",
    aspectRatio: "1.22",
    x: -56,
    y: -43,
    driftX: 9,
    driftY: 5,
    rotate: -8,
  },
  {
    id: "spatial-02",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/interior-designing-and-furnitures-using-ai/furniture-breakdown/3.png",
    label: "SPATIAL",
    width: "clamp(88px, 10vw, 144px)",
    aspectRatio: "1.48",
    x: 55,
    y: -46,
    driftX: -8,
    driftY: 6,
    rotate: 7,
  },
  {
    id: "foundation-environment",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/cosmetics-foundation-catalogue-asset-creations-per-skus/aof-dewy-shade-05/foundation-05-environment-1.png",
    label: "STUDIO",
    width: "clamp(82px, 9vw, 126px)",
    aspectRatio: "0.82",
    x: -52,
    y: 45,
    driftX: 7,
    driftY: -6,
    rotate: 6,
  },
  {
    id: "foundation-model",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/cosmetics-foundation-catalogue-asset-creations-per-skus/aof-dewy-shade-05/foundation-05-model-1.png",
    label: "STUDIO",
    width: "clamp(84px, 10vw, 138px)",
    aspectRatio: "0.76",
    x: 53,
    y: 43,
    driftX: -9,
    driftY: -5,
    rotate: -7,
  },
  {
    id: "cad-draft",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/cad-conversion/1-1.png",
    label: "CAD",
    width: "clamp(102px, 14vw, 190px)",
    aspectRatio: "1.4",
    x: -59,
    y: 2,
    driftX: 9,
    driftY: -5,
    rotate: 5,
  },
  {
    id: "cad-render",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/cad-conversion/1.png",
    label: "CAD",
    width: "clamp(90px, 11vw, 150px)",
    aspectRatio: "1.08",
    x: 57,
    y: -3,
    driftX: -8,
    driftY: 6,
    rotate: -6,
  },
  {
    id: "motion-story",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/motion-graphics-using-claude/story-1.png",
    label: "MOTION",
    width: "clamp(86px, 10vw, 140px)",
    aspectRatio: "0.92",
    x: -28,
    y: -56,
    driftX: 7,
    driftY: 6,
    rotate: 8,
  },
  {
    id: "motion-frame-01",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/motion-graphics-using-claude/thumbnail.png",
    label: "MOTION",
    width: "clamp(104px, 13vw, 178px)",
    aspectRatio: "1.5",
    x: 30,
    y: 55,
    driftX: -7,
    driftY: -6,
    rotate: -5,
  },
  {
    id: "motion-frame-02",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/motion-graphics-using-claude/thumbnail3.png",
    label: "MOTION",
    width: "clamp(80px, 9vw, 126px)",
    aspectRatio: "0.78",
    x: 1,
    y: -60,
    driftX: -8,
    driftY: 5,
    rotate: 6,
  },
  {
    id: "foundation-hand",
    src: "https://jfizwpruwrjmsnoytucw.supabase.co/storage/v1/object/public/portfolio-assets/cosmetics-foundation-catalogue-asset-creations-per-skus/aof-dewy-shade-05/foundation-05-hand.png",
    label: "STUDIO",
    width: "clamp(82px, 9vw, 126px)",
    aspectRatio: "0.88",
    x: -3,
    y: 58,
    driftX: 8,
    driftY: -5,
    rotate: -8,
  },
] as const;

export default function Preloader() {
  const finishRef = useRef<() => void>(() => {});
  const [mounted, setMounted] = useState(true);
  const [nameVisible, setNameVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const exitDuration = reducedMotion ? 200 : 700;
    let nameTimer = 0;
    let finishTimer = 0;
    let fadeTimer = 0;
    let safetyTimer = 0;
    let finished = false;

    const releaseScrollLock = () => {
      root.classList.remove("portfolio-preloader-lock");
      body.classList.remove("portfolio-preloader-lock");
    };

    root.classList.add("portfolio-preloader-lock");
    body.classList.add("portfolio-preloader-lock");

    const finish = () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(nameTimer);
      setExiting(true);
      root.dataset.portfolioIntroComplete = "true";
      window.dispatchEvent(new Event(INTRO_EVENT));
      fadeTimer = window.setTimeout(() => {
        releaseScrollLock();
        setMounted(false);
      }, exitDuration);
    };

    finishRef.current = finish;
    nameTimer = window.setTimeout(
      () => setNameVisible(true),
      reducedMotion ? 0 : 1100,
    );
    finishTimer = window.setTimeout(
      finish,
      reducedMotion ? 450 : 1800,
    );
    safetyTimer = window.setTimeout(finish, 5000);

    return () => {
      window.clearTimeout(nameTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(safetyTimer);
      finishRef.current = () => {};
      releaseScrollLock();
    };
  }, [reducedMotion]);

  if (!mounted) return null;

  return (
    <div
      className={`portfolio-preloader fixed inset-0 z-[9999] overflow-hidden bg-[#0A0A0A] font-sans text-[#F5F5F3] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]${exiting ? " portfolio-preloader--exiting opacity-0 -translate-y-4 pointer-events-none" : ""}`}
      role="status"
      aria-label="Loading Arshath Farwyz portfolio"
      onClick={() => finishRef.current()}
    >
      <div className="portfolio-preloader__fragments" aria-hidden="true">
        {fragments.map((fragment, index) => (
          <motion.div
            animate={{
              x: [
                `${fragment.x}vw`,
                `${fragment.x * 0.52 + fragment.driftX}vw`,
                `${fragment.x * 0.14 - fragment.driftX}vw`,
                "0vw",
              ],
              y: [
                `${fragment.y}vh`,
                `${fragment.y * 0.54 - fragment.driftY}vh`,
                `${fragment.y * 0.12 + fragment.driftY}vh`,
                "0vh",
              ],
              rotate: [
                fragment.rotate,
                fragment.rotate * 0.62,
                fragment.rotate * -0.24,
                0,
              ],
              scale: [0.95, 0.9, 0.74, 0.5],
              opacity: [0, 0.82, 0.74, 0],
            }}
            className="portfolio-preloader__fragment"
            key={fragment.id}
            initial={{
              x: `${fragment.x}vw`,
              y: `${fragment.y}vh`,
              rotate: fragment.rotate,
              scale: 0.95,
              opacity: 0,
            }}
            style={{
              width: fragment.width,
              aspectRatio: fragment.aspectRatio,
            }}
            transition={{
              duration: 1.2,
              delay: index * 0.012,
              times: [0, 0.28, 0.74, 1],
              ease: [FLOW_EASE, FLOW_EASE, FLOW_EASE],
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={fragment.src} alt="" loading="eager" decoding="async" />
            <span className="portfolio-preloader__fragment-tag">
              {fragment.label}
            </span>
          </motion.div>
        ))}
      </div>

      <div className="portfolio-preloader__identity">
        <div className="portfolio-preloader__name-clip">
          <motion.h1
            animate={
              nameVisible
                ? { y: 0, opacity: 1 }
                : { y: 16, opacity: 0 }
            }
            className="font-sans text-3xl font-medium tracking-tight text-[#F5F5F3] md:text-5xl"
            initial={{ y: 16, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.32,
              ease: FLOW_EASE,
            }}
          >
            Arshath Farwyz
          </motion.h1>
        </div>
        <motion.div
          animate={nameVisible ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          className="portfolio-preloader__rule"
          initial={{ scaleX: 0, opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.32,
            delay: reducedMotion ? 0 : 0.08,
            ease: FLOW_EASE,
          }}
        />
        <motion.p
          animate={nameVisible ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }}
          className="portfolio-preloader__caption font-mono text-xs tracking-[0.25em] text-[#8E8E93]"
          initial={{ y: 8, opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.32,
            delay: reducedMotion ? 0 : 0.12,
            ease: FLOW_EASE,
          }}
        >
          AI CREATIVE ENGINEER • 2026
        </motion.p>
      </div>

      <span className="sr-only">Arshath Farwyz — AI Creative Engineer</span>
      <button
        className="portfolio-preloader__skip font-mono"
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          finishRef.current();
        }}
      >
        Skip intro
      </button>
    </div>
  );
}
