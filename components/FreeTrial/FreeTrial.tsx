"use client";

import { motion, useReducedMotion } from "motion/react";

import { useContactRequestStore } from "@/lib/store/contactRequestStore";

import css from "./FreeTrial.module.css";

export default function FreeTrial() {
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

    document.getElementById("contacts")?.scrollIntoView({
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { y: 30 }}
      whileInView={{ y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.8,
        ease: "easeInOut",
      }}
      viewport={{ once: true }}
      className={css.freetrial_section}
      id="free-trial"
      aria-labelledby="free-trial-title"
    >
      <picture className={css.freetrial_background}>
        <source
          media="(min-width: 1280px)"
          srcSet="/img/free-trial/free-trial-desktop.webp"
        />

        <source
          media="(min-width: 768px)"
          srcSet="/img/free-trial/free-trial-tablet.webp"
        />

        <img
          className={css.freetrial_background_image}
          src="/img/free-trial/free-trial-mobile.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
      </picture>

      <div className={css.freetrial_overlay} aria-hidden="true" />

      <div className={`container ${css.freetrial_container}`}>
        <div className={css.freetrial_content}>
          <p className={css.freetrial_label}>JETZT STARTEN</p>

          <h2 className={css.freetrial_title} id="free-trial-title">
            GRATIS PROBETRAINING
          </h2>

          <p className={css.freetrial_description}>
            Entdecke unser MMA-Training in Chur bei einem kostenlosen
            Probetraining. Lerne unsere Trainer kennen, erlebe die Atmosphäre
            und finde das passende Training für dich.
          </p>

          <button
            className={css.freetrial_btn}
            type="button"
            onClick={handleFreeTrialClick}
            aria-controls="contacts"
          >
            GRATIS PROBETRAINING
          </button>
        </div>
      </div>
    </motion.section>
  );
}
