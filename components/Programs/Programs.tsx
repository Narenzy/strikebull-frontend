"use client";

import { motion, useReducedMotion } from "motion/react";

import css from "./Programs.module.css";

export default function Programs() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { y: 30 }}
      whileInView={{ y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: "easeInOut",
      }}
      viewport={{ once: true }}
      className={css.programs_section}
      id="programs"
      aria-labelledby="programs-title"
    >
      <div className={`container ${css.programs_container}`}>
        <div className={css.programs_heading}>
          <p className={css.programs_label}>TRAINING BEI STRIKEBULL</p>

          <h2 className={css.programs_title} id="programs-title">
            MMA TRAINING
          </h2>
        </div>

        <article
          className={css.programs_content}
          aria-labelledby="programs-subtitle"
        >
          <picture className={css.programs_image_wrapper}>
            <source
              media="(min-width: 1280px)"
              srcSet="/img/programs/program-mma-desktop.webp"
              type="image/webp"
            />

            <source
              media="(min-width: 768px)"
              srcSet="/img/programs/program-mma-tablet.webp"
              type="image/webp"
            />

            <img
              className={css.programs_image}
              src="/img/programs/program-mma-mobile.webp"
              alt="MMA-Training beim Strikebull MMA Club"
              loading="lazy"
              decoding="async"
            />
          </picture>

          <div className={css.programs_info}>
            <p className={css.programs_category}>MIXED MARTIAL ARTS</p>

            <h3 className={css.programs_subtitle} id="programs-subtitle">
              KOMPLETTES TRAINING FÜR KÖRPER UND TECHNIK
            </h3>

            <p className={css.programs_description}>
              MMA verbindet verschiedene Kampfsportdisziplinen zu einem
              vielseitigen und anspruchsvollen Training. Bei Strikebull in Chur
              lernst du Schlagtechniken, Tritte, Clinch, Takedowns und
              Bodenkampf strukturiert und praxisnah.
            </p>

            <p className={css.programs_description}>
              Das MMA-Training eignet sich sowohl für Einsteiger als auch für
              Fortgeschrittene. Neben Technik und Koordination entwickelst du
              Kraft, Ausdauer, Beweglichkeit und mentale Belastbarkeit.
            </p>

            <ul className={css.programs_list}>
              <li>Standkampf und Kombinationen</li>
              <li>Clinch und Takedowns</li>
              <li>Grappling und Bodenkampf</li>
              <li>Kondition und funktionelle Fitness</li>
            </ul>

            <a className={css.programs_link} href="#classes">
              TRAININGSPLAN ANSEHEN
            </a>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
