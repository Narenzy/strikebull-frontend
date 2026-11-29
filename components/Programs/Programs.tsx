"use client";

import { motion } from "motion/react";

import css from "./Programs.module.css";

export default function Programs() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: "easeInOut",
      }}
      viewport={{ once: true }}
      className={css.programs_section}
      id="programs"
    >
      <div className={`container ${css.programs_container}`}>
        <div className={css.programs_heading}>
          <p className={css.programs_label}>TRAINING BEI STRIKEBULL</p>

          <h2 className={css.programs_title}>MMA TRAINING</h2>
        </div>

        <article className={css.programs_content}>
          <picture className={css.programs_image_wrapper}>
            <img
              className={css.programs_image}
              src="/img/programs/programs-training.webp"
              alt="MMA-Training beim Strikebull MMA Club"
            />
          </picture>

          <div className={css.programs_info}>
            <p className={css.programs_category}>MIXED MARTIAL ARTS</p>

            <h3 className={css.programs_subtitle}>
              KOMPLETTES TRAINING FÜR KÖRPER UND TECHNIK
            </h3>

            <p className={css.programs_description}>
              MMA verbindet verschiedene Kampfsportdisziplinen zu einem
              vielseitigen und anspruchsvollen Training. Bei Strikebull lernst
              du Schlagtechniken, Tritte, Clinch, Takedowns und Bodenkampf
              strukturiert und praxisnah.
            </p>

            <p className={css.programs_description}>
              Das Training eignet sich sowohl für Einsteiger als auch für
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
