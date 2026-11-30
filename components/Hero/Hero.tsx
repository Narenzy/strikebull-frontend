"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { useContactRequestStore } from "@/lib/store/contactRequestStore";

import css from "./Hero.module.css";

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
        initial={shouldReduceMotion ? false : { scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 1.2,
          ease: "easeOut",
        }}
      >
        <source
          media="(min-width: 1280px)"
          srcSet="/img/hero/strikebull-hero-desktop1x.webp 1x, /img/hero/strikebull-hero-desktop2x.webp 2x"
        />

        <source
          media="(min-width: 768px)"
          srcSet="/img/hero/strikebull-tablet1x.webp 1x, /img/hero/strikebull-tablet2x.webp 2x"
        />

        <img
          className={css.hero_background_image}
          src="/img/hero/strikebull-mobile1x.webp"
          srcSet="/img/hero/strikebull-mobile1x.webp 1x, /img/hero/strikebull-mobile2x.webp 2x"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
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
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 36,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: shouldReduceMotion ? 0 : 0.5,
              ease: "easeOut",
            }}
          >
            <motion.a
              href="#contacts"
              className={css.hero_btn_book}
              onClick={handleFreeTrialClick}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              GRATIS PROBETRAINING
            </motion.a>

            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            >
              <Link href="/more-info" className={css.hero_btn_learn}>
                CLUB ENTDECKEN
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
