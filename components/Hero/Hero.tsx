"use client";

import { getImageProps } from "next/image";
import { motion, useReducedMotion } from "motion/react";

import { useContactRequestStore } from "@/lib/store/contactRequestStore";

import css from "./Hero.module.css";

const common = {
  alt: "",
  sizes: "100vw",
  quality: 75,
  loading: "eager",
  fetchPriority: "high",
} as const;

const { props: desktop } = getImageProps({
  ...common,
  src: "/img/hero/strikebull-desktop.webp",
  width: 2560,
  height: 1440,
});

const { props: tablet } = getImageProps({
  ...common,
  src: "/img/hero/strikebull-tablet.webp",
  width: 1600,
  height: 1200,
});

const { props: mobile } = getImageProps({
  ...common,
  src: "/img/hero/strikebull-mobile.webp",
  width: 1080,
  height: 1920,
});

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const setSelectedPlanId = useContactRequestStore(
    (state) => state.setSelectedPlanId,
  );

  const setRequestType = useContactRequestStore(
    (state) => state.setRequestType,
  );

  const handleFreeTrialClick = () => {
    setSelectedPlanId(null);
    setRequestType("trial");
  };

  return (
    <section
      className={css.hero_section}
      id="hero"
      aria-labelledby="hero-title"
    >
      <picture className={css.hero_background}>
        <source
          media="(min-width: 1280px)"
          srcSet={desktop.srcSet}
          sizes={desktop.sizes}
          width={desktop.width}
          height={desktop.height}
        />

        <source
          media="(min-width: 768px)"
          srcSet={tablet.srcSet}
          sizes={tablet.sizes}
          width={tablet.width}
          height={tablet.height}
        />

        <img
          {...mobile}
          className={css.hero_background_image}
          aria-hidden="true"
        />
      </picture>

      <div className={css.hero_overlay} aria-hidden="true" />

      <div className={`container ${css.hero_container}`}>
        <div className={css.hero_content}>
          <h1 className={css.hero_title} id="hero-title">
            Strikebull MMA Club Chur
          </h1>

          <div className={css.hero_action}>
            <motion.a
              href="#contacts"
              className={css.hero_btn_book}
              onClick={handleFreeTrialClick}
              initial={false}
              animate={shouldReduceMotion ? { y: 0 } : { y: [12, 0] }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                ease: "easeOut",
              }}
            >
              GRATIS PROBETRAINING
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
