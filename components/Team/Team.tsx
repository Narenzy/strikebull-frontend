"use client";

import { motion, useReducedMotion } from "motion/react";

import css from "./Team.module.css";

const experience = [
  {
    value: "MMA",
    label: "Training & Wettkampf",
  },
  {
    value: "01",
    label: "Cheftrainer",
  },
  {
    value: "100%",
    label: "Praxisorientiert",
  },
];

export default function Team() {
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
      id="team"
      className={css.team_section}
      aria-labelledby="team-title"
    >
      <div className={`container ${css.team_container}`}>
        <div className={css.team_heading}>
          <p className={css.team_label}>DAS TEAM HINTER STRIKEBULL</p>

          <h2 className={css.team_title} id="team-title">
            UNSER TEAM
          </h2>
        </div>

        <article
          className={css.team_profile}
          aria-labelledby="team-member-name"
        >
          <picture className={css.team_image_wrapper}>
            <img
              className={css.team_image}
              src="/img/team/chernenko-treiner.webp"
              alt="Dmytro Chernenko, Cheftrainer beim Strikebull MMA Club"
              loading="lazy"
              decoding="async"
              width={800}
              height={1000}
            />
          </picture>

          <div className={css.team_content}>
            <div className={css.team_content_header}>
              <p className={css.team_role}>CHEFTRAINER / MMA TRAINER</p>

              <h3 className={css.team_member_name} id="team-member-name">
                DMYTRO CHERNENKO
              </h3>
            </div>

            <div className={css.team_text_block}>
              <p className={css.team_description}>
                Dmytro Chernenko verfügt über umfangreiche Erfahrung im
                Kampfsport und im Wettkampfumfeld, sowohl als Trainer als auch
                als Ringrichter und Punktrichter. Als Cheftrainer des Strikebull
                MMA Clubs begleitet er Athleten auf unterschiedlichen
                Leistungsstufen und verbindet technische Präzision mit einem
                strukturierten, praxisorientierten Trainingsansatz. Seine
                Erfahrung als Ringrichter und Punktrichter ermöglicht ihm ein
                tiefgreifendes Verständnis von Wettkampfregeln, taktischen
                Entscheidungen und der Bewertung sportlicher Leistungen.
              </p>

              <p className={css.team_description}>
                Sein Fokus liegt auf der Entwicklung von Technik, Disziplin,
                körperlicher Vorbereitung und taktischem Verständnis. Dadurch
                schafft er ein professionelles Trainingsumfeld für Einsteiger
                und fortgeschrittene Sportler.
              </p>
            </div>

            <div className={css.team_stats}>
              {experience.map((item) => (
                <div className={css.team_stat} key={item.label}>
                  <span className={css.team_stat_value}>{item.value}</span>

                  <span className={css.team_stat_label}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </motion.section>
  );
}
