"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

import css from "./Header.module.css";

const navigation = [
  { label: "Startseite", id: "hero" },
  { label: "Über uns", id: "about" },
  { label: "Programme", id: "programs" },
  { label: "Trainingsplan", id: "classes" },
  { label: "Kontakt", id: "contacts" },
];

export default function Header() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const mobileMedia = window.matchMedia("(max-width: 767px)");

    const updateBodyScroll = () => {
      document.body.style.overflow =
        isMenuOpen && mobileMedia.matches ? "hidden" : "";
    };

    updateBodyScroll();

    mobileMedia.addEventListener("change", updateBodyScroll);

    return () => {
      document.body.style.overflow = "";

      mobileMedia.removeEventListener("change", updateBodyScroll);
    };
  }, [isMenuOpen]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    setIsMenuOpen(false);

    document.body.style.overflow = "";

    if (pathname !== "/") return;

    const section = document.getElementById(sectionId);

    if (!section) return;

    event.preventDefault();

    requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (sectionId === "hero") {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "instant" : "smooth",
        });
      } else {
        section.scrollIntoView({
          behavior: prefersReducedMotion ? "instant" : "smooth",
          block: "start",
        });
      }

      window.history.replaceState(null, "", `/#${sectionId}`);
    });
  };

  return (
    <header className={css.header} id="home">
      <div className={`container ${css.header_container}`}>
        <Link
          href="/#hero"
          className={css.logo}
          onClick={(event) => handleNavClick(event, "hero")}
          aria-label="Strikebull MMA Club Startseite"
        >
          <Image
            src="/svg/bull-mark.svg"
            alt="Strikebull MMA Club"
            width={120}
            height={60}
            className={css.header_logo}
            priority
          />
        </Link>

        <nav
          id="main-navigation"
          className={`${css.nav} ${isMenuOpen ? css.open : ""}`}
          aria-label="Hauptnavigation"
        >
          {isMenuOpen && (
            <button
              type="button"
              className={css.close_button}
              aria-label="Navigation schliessen"
              onClick={() => setIsMenuOpen(false)}
            >
              ✕
            </button>
          )}

          {navigation.map(({ label, id }) => (
            <Link
              key={id}
              href={`/#${id}`}
              className={css.header_link}
              onClick={(event) => handleNavClick(event, id)}
            >
              {label}
            </Link>
          ))}
        </nav>

        {!isMenuOpen && (
          <button
            type="button"
            className={css.burger_button}
            aria-label="Navigation öffnen"
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen(true)}
          >
            <svg
              className={css.burger_button_img}
              width="32"
              height="32"
              aria-hidden="true"
            >
              <use href="/svg/sprite.svg#icon-burger" />
            </svg>
          </button>
        )}
      </div>
    </header>
  );
}
