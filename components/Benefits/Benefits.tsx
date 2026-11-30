"use client";

import { motion, useReducedMotion } from "motion/react";

import css from "./Benefits.module.css";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    y: 20,
  },
  visible: {
    y: 0,
  },
};

const benefits = [
  {
    title: "PROFESSIONELLE TRAINER",
    text: "Erfahrene MMA-Coaches",
  },
  {
    title: "MODERNE AUSSTATTUNG",
    text: "Hochwertige Trainingsgeräte",
  },
  {
    title: "COMMUNITY",
    text: "Gemeinsam trainieren",
  },
  {
    title: "ECHTE ERGEBNISSE",
    text: "Selbstvertrauen aufbauen",
  },
];

export default function Benefits() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className={css.benefits_section}
      id="benefits"
      aria-labelledby="benefits-title"
    >
      <div className={`container ${css.benefits_container}`}>
        <p className={css.benefits_label}>UNSERE VORTEILE</p>

        <h2 className={css.benefits_title} id="benefits-title">
          WARUM STRIKEBULL?
        </h2>

        <p className={css.benefits_description}>
          Professionelles MMA-Coaching, hochwertige Ausstattung und eine
          Community, die dich motiviert und voranbringt.
        </p>

        <motion.ul
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          className={css.benefits_list}
        >
          {benefits.map((benefit) => (
            <motion.li
              key={benefit.title}
              variants={shouldReduceMotion ? undefined : itemVariants}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                ease: "easeOut",
              }}
              className={css.benefits_item}
            >
              <div className={css.benefits_svg_wrapper} aria-hidden="true">
                <svg
                  className={css.benefits_svg_circle}
                  width="32"
                  height="32"
                  aria-hidden="true"
                  focusable="false"
                >
                  <use href="/svg/sprite.svg#icon-ellipse" />
                </svg>

                <svg
                  className={css.benefits_svg_check}
                  width="32"
                  height="32"
                  aria-hidden="true"
                  focusable="false"
                >
                  <use href="/svg/sprite.svg#icon-check-benefits" />
                </svg>
              </div>

              <div className={css.benefits_description_container}>
                <h3 className={css.benefits_subtitle}>{benefit.title}</h3>

                <p className={css.benefits_text}>{benefit.text}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
