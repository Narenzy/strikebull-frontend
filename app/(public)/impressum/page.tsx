import type { Metadata } from "next";
import Link from "next/link";

import { legalInfo } from "@/lib/data/legal";

import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Rechtliche Informationen, Vereinsvorstand und Kontaktdaten von Strikebull MMA in Chur, Schweiz.",

  alternates: {
    canonical: "/impressum",
  },
};

export default function ImpressumPage() {
  const {
    legalName,
    legalForm,
    address,
    email,
    phone,
    website,
    board,
    representatives,
    uid,
    commercialRegister,
  } = legalInfo;

  return (
    <article className={css.legal_section} aria-labelledby="impressum-title">
      <div className={`container ${css.legal_container}`}>
        <header className={css.legal_heading}>
          <p className={css.legal_label}>RECHTLICHE INFORMATIONEN</p>

          <h1 className={css.legal_title} id="impressum-title">
            Impressum
          </h1>
        </header>

        <div className={css.legal_content}>
          {/* Websitebetreiber */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Websitebetreiber</h2>

            <address className={css.legal_address}>
              {legalName}
              <br />
              Rechtsform: {legalForm}
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {address.canton}, {address.country}
            </address>
          </section>

          {/* Kontakt */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Kontakt</h2>

            <p className={css.legal_text}>
              E-Mail:{" "}
              <a className={css.legal_link} href={`mailto:${email}`}>
                {email}
              </a>
            </p>

            <p className={css.legal_text}>
              Telefon:{" "}
              <a
                className={css.legal_link}
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              >
                {phone}
              </a>
            </p>

            <p className={css.legal_text}>
              Website:{" "}
              <Link className={css.legal_link} href="/">
                {website}
              </Link>
            </p>
          </section>

          {/* Vereinsvorstand */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Vereinsvorstand</h2>

            <dl className={css.legal_board}>
              {board.map(({ name, role }) => (
                <div className={css.legal_board_member} key={role}>
                  <dt className={css.legal_role}>{role}</dt>

                  <dd className={css.legal_text}>{name}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Vertretungsberechtigte Personen */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Zeichnungsberechtigung</h2>

            <p className={css.legal_text}>
              Die Zeichnungsberechtigung richtet sich nach Art. 11 der
              Vereinsstatuten.
            </p>

            <ul className={css.legal_list}>
              <li>Andreas Louis Imhof (Präsident): Einzelunterschrift.</li>

              <li>
                Dmytro Chernenko (Vizepräsident): Bei Verhinderung des
                Präsidenten Kollektivunterschrift zu zweien mit der Kassierin.
              </li>

              <li>
                Siuzanna Chernenko (Kassierin): Kollektivunterschrift zu zweien
                mit dem Vizepräsidenten bei Verhinderung des Präsidenten sowie
                Einzelunterschrift für die laufende Kasse und das
                Bankkontokorrent des Vereins.
              </li>
            </ul>
          </section>
          {/* Registerinformationen */}

          {(uid || commercialRegister) && (
            <section className={css.legal_block}>
              <h2 className={css.legal_subtitle}>Registerinformationen</h2>

              {uid && (
                <p className={css.legal_text}>
                  Unternehmens-Identifikationsnummer (UID): {uid}
                </p>
              )}

              {commercialRegister && (
                <p className={css.legal_text}>
                  Handelsregister: {commercialRegister}
                </p>
              )}
            </section>
          )}

          {/* Haftung für Inhalte */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Haftung für Inhalte</h2>

            <p className={css.legal_text}>
              Die Inhalte dieser Website werden mit Sorgfalt erstellt und
              regelmässig überprüft. Dennoch kann keine Gewähr für die
              Richtigkeit, Vollständigkeit und Aktualität sämtlicher
              Informationen übernommen werden.
            </p>

            <p className={css.legal_text}>
              Strikebull MMA behält sich vor, Inhalte dieser Website jederzeit
              zu ändern, zu ergänzen oder zu entfernen. Die gesetzliche Haftung
              bleibt unberührt.
            </p>
          </section>

          {/* Externe Links */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Externe Links</h2>

            <p className={css.legal_text}>
              Diese Website kann Verweise und Links zu externen Websites Dritter
              enthalten. Auf deren Inhalte hat Strikebull MMA keinen
              unmittelbaren Einfluss.
            </p>

            <p className={css.legal_text}>
              Für die Inhalte der verlinkten Websites sind grundsätzlich deren
              jeweilige Betreiber verantwortlich. Die gesetzliche Haftung bleibt
              unberührt.
            </p>
          </section>

          {/* Urheberrecht */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Urheberrecht</h2>

            <p className={css.legal_text}>
              Die auf dieser Website veröffentlichten Texte, Bilder, Videos,
              Grafiken, Logos und sonstigen Inhalte unterliegen dem geltenden
              Urheberrecht.
            </p>

            <p className={css.legal_text}>
              Die Rechte liegen bei Strikebull MMA oder den jeweiligen
              Rechteinhabern. Eine Vervielfältigung, Bearbeitung, Verbreitung
              oder sonstige Nutzung ausserhalb der gesetzlich erlaubten Grenzen
              bedarf der Zustimmung des jeweiligen Rechteinhabers.
            </p>
          </section>

          {/* Datenschutz */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Datenschutz</h2>

            <p className={css.legal_text}>
              Informationen zur Bearbeitung von Personendaten und zu deinen
              Rechten findest du in unserer{" "}
              <Link className={css.legal_link} href="/datenschutz">
                Datenschutzerklärung
              </Link>
              .
            </p>
          </section>
        </div>

        <Link className={css.legal_back} href="/">
          ZURÜCK ZUR STARTSEITE
        </Link>
      </div>
    </article>
  );
}
