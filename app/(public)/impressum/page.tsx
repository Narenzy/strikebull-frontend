import type { Metadata } from "next";
import Link from "next/link";

import { legalInfo } from "@/lib/data/legal";

import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Rechtliche Informationen zum Betreiber der Website des Strikebull MMA Clubs in Chur, Schweiz.",
  alternates: {
    canonical: "/impressum",
  },
};

export default function ImpressumPage() {
  const {
    clubName,
    legalName,
    legalForm,
    representative,
    address,
    email,
    phone,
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
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Websitebetreiber</h2>

            <address className={css.legal_address}>
              {clubName}
              <br />
              {legalName}
              <br />
              {legalForm && (
                <>
                  {legalForm}
                  <br />
                </>
              )}
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {address.country}
            </address>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Kontakt</h2>

            <p className={css.legal_text}>
              E-Mail:{" "}
              {email ? (
                <a className={css.legal_link} href={`mailto:${email}`}>
                  {email}
                </a>
              ) : (
                "[E-Mail-Adresse]"
              )}
            </p>

            {phone && (
              <p className={css.legal_text}>
                Telefon:{" "}
                <a
                  className={css.legal_link}
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                >
                  {phone}
                </a>
              </p>
            )}
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              Vertretungsberechtigte Person
            </h2>

            <p className={css.legal_text}>{representative}</p>
          </section>

          {(uid || commercialRegister) && (
            <section className={css.legal_block}>
              <h2 className={css.legal_subtitle}>Unternehmensinformationen</h2>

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

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Haftung für Inhalte</h2>

            <p className={css.legal_text}>
              Die Inhalte dieser Website werden mit Sorgfalt erstellt und
              gepflegt. Dennoch kann keine Gewähr für die Richtigkeit,
              Vollständigkeit und Aktualität sämtlicher Informationen übernommen
              werden.
            </p>

            <p className={css.legal_text}>
              Änderungen und Ergänzungen der veröffentlichten Informationen
              bleiben vorbehalten. Die gesetzliche Haftung bleibt unberührt.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Externe Links</h2>

            <p className={css.legal_text}>
              Diese Website kann Links zu externen Websites Dritter enthalten.
              Auf deren Inhalte haben wir keinen Einfluss. Für die Inhalte der
              verlinkten Websites sind die jeweiligen Betreiber verantwortlich.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Urheberrecht</h2>

            <p className={css.legal_text}>
              Die auf dieser Website veröffentlichten Texte, Bilder, Grafiken,
              Logos und sonstigen Inhalte unterliegen dem geltenden
              Urheberrecht. Die Rechte liegen bei den jeweiligen Rechteinhabern.
            </p>

            <p className={css.legal_text}>
              Eine Vervielfältigung, Bearbeitung, Verbreitung oder sonstige
              Nutzung ausserhalb der gesetzlich erlaubten Grenzen bedarf der
              Zustimmung des jeweiligen Rechteinhabers.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>Datenschutz</h2>

            <p className={css.legal_text}>
              Informationen über die Bearbeitung personenbezogener Daten sowie
              deine Rechte findest du in unserer{" "}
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
