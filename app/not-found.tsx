import Link from "next/link";

import css from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={css.not_found_section}>
      <div className={`container ${css.not_found_container}`}>
        <div className={css.not_found_content}>
          <p className={css.not_found_code}>404</p>

          <h1 className={css.not_found_title}>Seite nicht gefunden</h1>

          <p className={css.not_found_text}>
            Die von dir gesuchte Seite existiert nicht oder wurde verschoben.
            Vielleicht findest du über die Startseite oder den Trainingsplan
            schneller zurück.
          </p>

          <div className={css.not_found_actions}>
            <Link href="/" className={css.not_found_primary}>
              ZUR STARTSEITE
            </Link>

            <Link href="/#classes" className={css.not_found_secondary}>
              TRAININGSPLAN ANSEHEN
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
