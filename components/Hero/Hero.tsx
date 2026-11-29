"use client";

import Link from "next/link";
import { motion } from "motion/react";

import { useContactRequestStore } from "@/lib/store/contactRequestStore";

import css from "./Hero.module.css";

export default function Hero() {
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
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 1,
        ease: "easeInOut",
      }}
      className={css.hero_section}
      id="hero"
    >
      <div className={`container ${css.hero_container}`}>
        <div className={css.hero_content}>
          <motion.h1
            className={css.hero_title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className={css.hero_title_left}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              }}
            >
              STRIKEBULL
            </motion.span>

            <motion.span
              className={css.hero_title_right}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              }}
            >
              MMA CLUB
            </motion.span>
          </motion.h1>

          <motion.div
            className={css.hero_action}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: "easeOut",
            }}
          >
            <a
              href="#contacts"
              className={css.hero_btn_book}
              onClick={handleFreeTrialClick}
            >
              GRATIS PROBETRAINING
            </a>

            <Link href="/more-info" className={css.hero_btn_learn}>
              CLUB ENTDECKEN
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
