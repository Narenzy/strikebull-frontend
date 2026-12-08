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
      <motion.picture
        className={css.hero_background}
        initial={shouldReduceMotion ? false : { opacity: 0.3 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.5,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      >
        <source
          media="(min-width: 1280px)"
          srcSet={desktop.srcSet ?? desktop.src}
          sizes={desktop.sizes}
          width={desktop.width}
          height={desktop.height}
        />

        <source
          media="(min-width: 768px)"
          srcSet={tablet.srcSet ?? tablet.src}
          sizes={tablet.sizes}
          width={tablet.width}
          height={tablet.height}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...mobile}
          className={css.hero_background_image}
          aria-hidden="true"
          alt=""
        />
      </motion.picture>

      <div className={css.hero_overlay} aria-hidden="true" />

      <div className={`container ${css.hero_container}`}>
        <div className={css.hero_content}>
          <h1 className={css.hero_title} id="hero-title">
            Strikebull MMA Club Chur
          </h1>

          <motion.div
            className={css.hero_action}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 1.6,
              delay: shouldReduceMotion ? 0 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <a
              href="#contacts"
              className={css.hero_btn_book}
              onClick={handleFreeTrialClick}
            >
              GRATIS PROBETRAINING
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
