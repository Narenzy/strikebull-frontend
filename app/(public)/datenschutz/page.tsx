import type { Metadata } from "next";
import Link from "next/link";

import { legalInfo } from "@/lib/data/legal";

import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Informationen zur Bearbeitung und zum Schutz von Personendaten bei Strikebull MMA in Chur, Schweiz.",
  alternates: {
    canonical: "/datenschutz",
  },
};

export default function DatenschutzPage() {
  const { legalName, legalForm, address, privacy, website } = legalInfo;

  return (
    <article className={css.legal_section} aria-labelledby="datenschutz-title">
      <div className={`container ${css.legal_container}`}>
        <header className={css.legal_heading}>
          <p className={css.legal_label}>RECHTLICHE INFORMATIONEN</p>

          <h1 className={css.legal_title} id="datenschutz-title">
            Datenschutzerklärung
          </h1>
        </header>

        <div className={css.legal_content}>
          {/* Allgemeine Informationen */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>1. Allgemeine Informationen</h2>

            <p className={css.legal_text}>
              Der Schutz deiner Privatsphäre und deiner Personendaten ist
              Strikebull MMA wichtig. Mit dieser Datenschutzerklärung
              informieren wir dich darüber, welche Personendaten wir erheben, zu
              welchen Zwecken wir diese bearbeiten und welche Rechte dir
              zustehen.
            </p>

            <p className={css.legal_text}>
              Die Bearbeitung von Personendaten erfolgt nach den geltenden
              Bestimmungen des schweizerischen Bundesgesetzes über den
              Datenschutz (DSG) und der Verordnung über den Datenschutz (DSV).
            </p>

            <p className={css.legal_text}>
              Diese Datenschutzerklärung gilt für unsere Website {website} und
              die damit verbundenen Kontaktmöglichkeiten.
            </p>
          </section>

          {/* Verantwortlicher */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              2. Verantwortlicher für die Datenbearbeitung
            </h2>

            <address className={css.legal_address}>
              {legalName}
              <br />
              Rechtsform: {legalForm}
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {address.country}
            </address>

            <p className={css.legal_text}>
              E-Mail:{" "}
              <a className={css.legal_link} href={`mailto:${privacy.email}`}>
                {privacy.email}
              </a>
            </p>
          </section>

          {/* Datenschutzkontakt */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              3. Kontaktperson für Datenschutzanfragen
            </h2>

            <p className={css.legal_text}>
              Bei Fragen zum Datenschutz oder zur Ausübung deiner
              Datenschutzrechte kannst du dich an folgende Kontaktperson wenden:
            </p>

            <p className={css.legal_text}>{privacy.contactPerson}</p>

            <p className={css.legal_text}>
              E-Mail:{" "}
              <a className={css.legal_link} href={`mailto:${privacy.email}`}>
                {privacy.email}
              </a>
            </p>

            <p className={css.legal_text}>
              Telefon:{" "}
              <a
                className={css.legal_link}
                href={`tel:${privacy.phone.replace(/[^\d+]/g, "")}`}
              >
                {privacy.phone}
              </a>
            </p>
          </section>

          {/* Personendaten */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              4. Bearbeitung von Personendaten
            </h2>

            <p className={css.legal_text}>
              Wir bearbeiten Personendaten, die du uns zur Verfügung stellst
              oder die bei der Nutzung unserer Website technisch anfallen.
            </p>

            <ul className={css.legal_list}>
              <li>Vorname und Nachname</li>
              <li>E-Mail-Adresse</li>
              <li>Inhalt deiner Nachricht</li>
              <li>Art deiner Anfrage</li>
              <li>Ausgewähltes Abonnement</li>
              <li>Technische Zugriffs- und Verbindungsdaten</li>
            </ul>

            <p className={css.legal_text}>
              Die Bearbeitung dient der Bereitstellung unserer Website, der
              Kommunikation mit Interessenten sowie der Organisation unserer
              Vereins- und Trainingsangebote.
            </p>
          </section>

          {/* Hosting */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              5. Hosting und Server-Logfiles
            </h2>

            <p className={css.legal_text}>
              Unsere Website wird über die Hosting-Plattform der Vercel Inc.,
              USA, bereitgestellt.
            </p>

            <p className={css.legal_text}>
              Beim Besuch unserer Website können technisch erforderliche
              Zugriffsdaten bearbeitet werden. Dazu gehören insbesondere:
            </p>

            <ul className={css.legal_list}>
              <li>IP-Adresse</li>
              <li>Datum und Uhrzeit des Zugriffs</li>
              <li>Aufgerufene Seiten und Ressourcen</li>
              <li>Browser- und Geräteinformationen</li>
              <li>HTTP-Statuscodes</li>
              <li>Referrer-URL, sofern übermittelt</li>
            </ul>

            <p className={css.legal_text}>
              Diese Daten dienen der technischen Bereitstellung, Stabilität und
              Sicherheit unserer Website sowie der Erkennung und Behebung
              technischer Fehler.
            </p>

            <p className={css.legal_text}>
              Weitere Informationen findest du in der{" "}
              <a
                className={css.legal_link}
                href="https://vercel.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzerklärung von Vercel
              </a>
              .
            </p>
          </section>

          {/* Kontaktformular */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              6. Kontaktformular und Kontaktaufnahme
            </h2>

            <p className={css.legal_text}>
              Wenn du uns über das Kontaktformular, per E-Mail oder telefonisch
              kontaktierst, bearbeiten wir die von dir übermittelten
              Personendaten.
            </p>

            <p className={css.legal_text}>
              Über unser Kontaktformular werden folgende Daten an unseren Server
              übermittelt:
            </p>

            <ul className={css.legal_list}>
              <li>Vorname</li>
              <li>Nachname</li>
              <li>E-Mail-Adresse</li>
              <li>Inhalt der Nachricht</li>
              <li>Art der Anfrage</li>
              <li>Ausgewähltes Abonnement, falls zutreffend</li>
            </ul>

            <p className={css.legal_text}>
              Die Wiederholung der E-Mail-Adresse dient ausschliesslich der
              Überprüfung der Eingabe und wird nicht separat an unseren Server
              übermittelt.
            </p>

            <p className={css.legal_text}>
              Diese Daten werden zur Bearbeitung deiner Anfrage, zur
              Beantwortung von Rückfragen und zur weiteren Kommunikation
              verwendet. Dies umfasst gegebenenfalls auch die Organisation eines
              Probetrainings oder die Vorbereitung einer Vereinsmitgliedschaft.
            </p>

            <p className={css.legal_text}>
              Zur technischen Übermittlung und Bearbeitung deiner Anfrage können
              Hosting-, IT- und E-Mail-Dienstleister eingesetzt werden.
            </p>

            <p className={css.legal_text}>
              Bitte übermittle über das Kontaktformular keine vertraulichen
              Gesundheitsdaten oder andere besonders schützenswerte
              Personendaten, sofern dies nicht ausdrücklich erforderlich und mit
              uns abgestimmt ist.
            </p>

            {/* TODO:
                Backend, Datenbank und E-Mail-Dienstleister
                nach technischer Prüfung konkretisieren.
            */}
          </section>

          {/* Trainingsangebote */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              7. Trainingsangebote und Mitgliedschaft
            </h2>

            <p className={css.legal_text}>
              Auf unserer Website informieren wir über unsere Trainingsangebote,
              Mitgliedschaften, Abonnemente und die entsprechenden Preise.
            </p>

            <p className={css.legal_text}>
              Wenn du ein Abonnement auswählst und uns eine Anfrage sendest,
              bearbeiten wir die Angaben zum ausgewählten Angebot zusammen mit
              deinen Kontaktdaten.
            </p>

            <p className={css.legal_text}>
              Diese Daten dienen der Beratung, der Bearbeitung deiner Anfrage
              und der Vorbereitung einer möglichen Vereinsmitgliedschaft.
            </p>

            <p className={css.legal_text}>
              Weitere Datenbearbeitungen im Rahmen einer tatsächlichen
              Vereinsmitgliedschaft werden in den entsprechenden Informationen
              und Unterlagen des Vereins erläutert.
            </p>
          </section>

          {/* Cookies */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              8. Cookies und ähnliche Technologien
            </h2>

            <p className={css.legal_text}>
              Cookies sind kleine Textdateien, die auf deinem Endgerät
              gespeichert werden können. Vergleichbare Technologien können
              ebenfalls zur Speicherung technischer Informationen eingesetzt
              werden.
            </p>

            <p className={css.legal_text}>
              Soweit technisch erforderliche Cookies oder vergleichbare
              Technologien eingesetzt werden, dienen diese der Bereitstellung,
              Sicherheit und Funktionsfähigkeit unserer Website.
            </p>

            <p className={css.legal_text}>
              Du kannst die Speicherung von Cookies über die Einstellungen
              deines Browsers einschränken oder bereits gespeicherte Cookies
              löschen.
            </p>

            <p className={css.legal_text}>
              Beim Aktivieren externer Dienste wie Google Maps können durch den
              jeweiligen Anbieter zusätzliche Cookies oder vergleichbare
              Technologien eingesetzt werden.
            </p>

            {/* TODO:
                Cookies, Local Storage und mögliche
                Analyse- oder Trackingdienste prüfen.
            */}
          </section>

          {/* Google Maps */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>9. Google Maps</h2>

            <p className={css.legal_text}>
              Unsere Website bietet eine interaktive Karte von Google Maps an,
              um unseren Trainingsstandort darzustellen und die Anreise zu
              erleichtern.
            </p>

            <p className={css.legal_text}>
              Der Dienst wird von Google Ireland Limited, Gordon House, Barrow
              Street, Dublin 4, Irland, angeboten.
            </p>

            <p className={css.legal_text}>
              Die eingebundene Karte wird erst geladen, nachdem du sie durch
              Anklicken der entsprechenden Schaltfläche aktiviert hast. Vor der
              Aktivierung wird durch die Karte keine Verbindung zu Google
              hergestellt.
            </p>

            <p className={css.legal_text}>
              Beim Laden der Karte können insbesondere deine IP-Adresse,
              Browserinformationen und weitere technische Nutzungsdaten an
              Google übermittelt werden. Google kann dabei Cookies und
              vergleichbare Technologien einsetzen.
            </p>

            <p className={css.legal_text}>
              Eine Bearbeitung von Personendaten in Irland, den USA und weiteren
              Ländern, in denen Google seine Infrastruktur betreibt, ist
              möglich.
            </p>

            <p className={css.legal_text}>
              Du kannst die Karte deaktivieren oder auf ihre Aktivierung
              verzichten. Unsere Kontaktinformationen und die Adresse des
              Trainingsstandorts bleiben auch ohne Aktivierung der Karte
              verfügbar.
            </p>

            <p className={css.legal_text}>
              Weitere Informationen findest du in der{" "}
              <a
                className={css.legal_link}
                href="https://policies.google.com/privacy?hl=de"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzerklärung von Google
              </a>
              .
            </p>
          </section>

          {/* Social Media */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              10. Social Media und externe Links
            </h2>

            <p className={css.legal_text}>
              Unsere Website enthält externe Links, insbesondere zu unserem
              Instagram-Profil.
            </p>

            <p className={css.legal_text}>
              Die Verlinkung zu Instagram erfolgt über einen gewöhnlichen
              externen Link. Durch diesen Link allein werden beim Besuch unserer
              Website keine Instagram-Plugins geladen.
            </p>

            <p className={css.legal_text}>
              Wenn du einen externen Link öffnest, verlässt du unsere Website.
              Für die anschliessende Bearbeitung deiner Personendaten gelten die
              Datenschutzbestimmungen des jeweiligen Anbieters.
            </p>

            <p className={css.legal_text}>
              Weitere Informationen findest du in der{" "}
              <a
                className={css.legal_link}
                href="https://privacycenter.instagram.com/policy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzrichtlinie von Instagram
              </a>
              .
            </p>
          </section>

          {/* Schriftarten */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>11. Schriftarten</h2>

            <p className={css.legal_text}>
              Die auf unserer Website verwendeten Schriftarten Inter und Roboto
              werden lokal über unsere Website bereitgestellt.
            </p>

            <p className={css.legal_text}>
              Beim Laden dieser Schriftarten wird keine separate Verbindung zu
              den Servern von Google Fonts hergestellt.
            </p>
          </section>

          {/* Bekanntgabe von Personendaten */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              12. Bekanntgabe von Personendaten
            </h2>

            <p className={css.legal_text}>
              Innerhalb des Vereins erhalten diejenigen Personen Zugang zu
              Personendaten, die diese zur Erfüllung ihrer Aufgaben benötigen.
            </p>

            <p className={css.legal_text}>
              Personendaten können insbesondere an folgende Kategorien von
              Empfängern bekannt gegeben werden:
            </p>

            <ul className={css.legal_list}>
              <li>Hosting- und IT-Dienstleister</li>
              <li>E-Mail- und Kommunikationsdienstleister</li>
              <li>
                Anbieter eingebundener externer Dienste, sofern diese aktiviert
                werden
              </li>
              <li>
                Zuständige Behörden, sofern eine gesetzliche Verpflichtung
                besteht
              </li>
            </ul>

            <p className={css.legal_text}>
              Die Bekanntgabe erfolgt im Rahmen der geltenden
              datenschutzrechtlichen Voraussetzungen.
            </p>
          </section>

          {/* Ausland */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              13. Datenbekanntgabe ins Ausland
            </h2>

            <p className={css.legal_text}>
              Aufgrund der Nutzung internationaler technischer Dienstleister
              können Personendaten ausserhalb der Schweiz bearbeitet werden.
            </p>

            <p className={css.legal_text}>
              Dies betrifft insbesondere die Bereitstellung unserer Website
              durch Vercel sowie die Nutzung von Google Maps nach dessen
              Aktivierung.
            </p>

            <p className={css.legal_text}>
              Vercel und Google informieren über ihre Teilnahme am Swiss-U.S.
              Data Privacy Framework. Dieses dient dem Schutz von Personendaten
              bei Übermittlungen an entsprechend zertifizierte Organisationen in
              den USA.
            </p>

            <p className={css.legal_text}>
              Weitere Informationen zu den Datenschutzgarantien der Anbieter
              findest du unter:
            </p>

            <ul className={css.legal_list}>
              <li>
                <a
                  className={css.legal_link}
                  href="https://vercel.com/legal/dpa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel – Data Processing Addendum
                </a>
              </li>

              <li>
                <a
                  className={css.legal_link}
                  href="https://policies.google.com/privacy/frameworks?hl=de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google – Datenschutzrahmen für internationale
                  Datenübermittlungen
                </a>
              </li>
            </ul>

            {/* TODO:
                Tatsächliche Bearbeitungsländer aller
                Dienstleister und anwendbare Garantien
                nach Prüfung des Backends ergänzen.
            */}
          </section>

          {/* Aufbewahrungsdauer */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>14. Aufbewahrungsdauer</h2>

            <p className={css.legal_text}>
              Wir bewahren Personendaten grundsätzlich nur so lange auf, wie
              dies für den jeweiligen Bearbeitungszweck erforderlich ist oder
              gesetzliche Aufbewahrungspflichten bestehen.
            </p>

            <p className={css.legal_text}>
              Die Aufbewahrung von Daten aus Kontaktanfragen richtet sich nach
              dem Zweck der Anfrage und allfälligen anschliessenden
              Rechtsverhältnissen.
            </p>

            <p className={css.legal_text}>
              Nach Wegfall des Bearbeitungszwecks werden die betreffenden
              Personendaten gelöscht oder anonymisiert, soweit keine
              gesetzlichen Pflichten oder überwiegenden berechtigten Interessen
              entgegenstehen.
            </p>
          </section>

          {/* Datensicherheit */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>15. Datensicherheit</h2>

            <p className={css.legal_text}>
              Wir treffen angemessene technische und organisatorische
              Massnahmen, um Personendaten vor unberechtigtem Zugriff, Verlust,
              Missbrauch und unbeabsichtigter Veränderung zu schützen.
            </p>

            <p className={css.legal_text}>
              Trotz angemessener Sicherheitsmassnahmen kann bei der Übertragung
              von Daten über das Internet kein vollständiger Schutz vor
              sämtlichen Risiken gewährleistet werden.
            </p>
          </section>

          {/* Rechte */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              16. Rechte der betroffenen Personen
            </h2>

            <p className={css.legal_text}>
              Im Rahmen des anwendbaren Datenschutzrechts stehen dir
              insbesondere folgende Rechte zu:
            </p>

            <ul className={css.legal_list}>
              <li>
                Recht auf Auskunft über die Bearbeitung deiner Personendaten
              </li>

              <li>Recht auf Berichtigung unrichtiger Personendaten</li>

              <li>
                Recht auf Löschung von Personendaten, soweit die gesetzlichen
                Voraussetzungen erfüllt sind
              </li>

              <li>Recht auf Widerspruch gegen bestimmte Datenbearbeitungen</li>

              <li>
                Recht auf Datenherausgabe oder Datenübertragung, sofern die
                gesetzlichen Voraussetzungen erfüllt sind
              </li>

              <li>
                Recht auf Widerruf einer erteilten Einwilligung mit Wirkung für
                die Zukunft
              </li>
            </ul>

            <p className={css.legal_text}>
              Zur Ausübung deiner Rechte kannst du dich an unsere Kontaktperson
              für Datenschutzanfragen wenden:
            </p>

            <p className={css.legal_text}>
              <a className={css.legal_link} href={`mailto:${privacy.email}`}>
                {privacy.email}
              </a>
            </p>
          </section>

          {/* Datenschutzaufsichtsbehörde */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              17. Datenschutzaufsichtsbehörde
            </h2>

            <p className={css.legal_text}>
              Wenn du der Ansicht bist, dass die Bearbeitung deiner
              Personendaten gegen geltende Datenschutzbestimmungen verstösst,
              kannst du dich an den Eidgenössischen Datenschutz- und
              Öffentlichkeitsbeauftragten (EDÖB) wenden.
            </p>

            <p className={css.legal_text}>
              Website:{" "}
              <a
                className={css.legal_link}
                href="https://www.edoeb.admin.ch"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.edoeb.admin.ch
              </a>
            </p>
          </section>

          {/* Änderungen */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              18. Änderungen der Datenschutzerklärung
            </h2>

            <p className={css.legal_text}>
              Wir behalten uns vor, diese Datenschutzerklärung bei Änderungen
              unserer Website, unserer Dienstleistungen oder der gesetzlichen
              Anforderungen anzupassen.
            </p>

            <p className={css.legal_text}>
              Es gilt die jeweils auf unserer Website veröffentlichte Fassung.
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
