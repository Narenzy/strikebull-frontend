import Link from "next/link";

import css from "./Footer.module.css";

const legalLinks = [
  {
    label: "Impressum",
    href: "/impressum",
  },
  {
    label: "Datenschutzerklärung",
    href: "/datenschutz",
  },
  {
    label: "AGB",
    href: "/agb",
  },
  {
    label: "Hausordnung",
    href: "/hausordnung",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={css.footer_section}>
      <div className={`container ${css.footer_container}`}>
        <div className={css.footer_brand}>
          <h2 className={css.footer_title}>STRIKEBULL MMA CLUB</h2>

          <div className={css.footer_socials}>
            <a
              className={css.footer_social_link}
              href="https://www.instagram.com/strikebull_mma_club_chur_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Strikebull MMA Club auf Instagram (öffnet in einem neuen Tab)"
            >
              <svg
                className={css.footer_social_icon}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="18"
                  cy="6"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </a>
          </div>
        </div>

        <nav className={css.footer_legal} aria-label="Rechtliche Informationen">
          <ul className={css.footer_legal_list}>
            {legalLinks.map(({ label, href }) => (
              <li key={href}>
                <Link className={css.footer_legal_link} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={css.footer_bottom}>
          <p className={css.footer_text}>
            © {currentYear} Strikebull MMA Club. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
