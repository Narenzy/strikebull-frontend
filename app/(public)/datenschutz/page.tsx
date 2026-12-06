import type { Metadata } from "next";
import Link from "next/link";

import { legalInfo } from "@/lib/data/legal";
import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Informationen zur Bearbeitung und zum Schutz von Personendaten beim Strikebull MMA Club in Chur, Schweiz.",
  alternates: {
    canonical: "/datenschutz",
  },
};

export default function DatenschutzPage() {
  const { address, privacy, website } = legalInfo;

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
              Mit dieser Datenschutzerklärung informieren wir dich darüber,
              welche Personendaten wir im Zusammenhang mit unserer Website
              bearbeiten, zu welchen Zwecken dies geschieht, wem Daten bekannt
              gegeben werden und welche Rechte dir zustehen.
            </p>
            <p className={css.legal_text}>
              Massgebend sind das schweizerische Bundesgesetz über den
              Datenschutz (DSG), die Verordnung über den Datenschutz (DSV) sowie
              gegebenenfalls weitere anwendbare Datenschutzvorschriften. Diese
              Erklärung betrifft unsere Website {website} und die damit
              verbundenen Kontaktmöglichkeiten sowie die nachfolgend
              beschriebenen Bearbeitungen im Rahmen des Vereinslebens. Die
              Statuten vom 9. Oktober 2026 bilden den organisatorischen Rahmen.
            </p>
          </section>

          {/* Verantwortlicher */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              2. Verantwortlicher für die Datenbearbeitung
            </h2>
            <address className={css.legal_address}>
              STRIKEBULL MMA CLUB
              <br />
              Rechtsform: Verein gemäss Art. 60 ff. ZGB
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {address.country}
            </address>
            <p className={css.legal_text}>
              Verantwortlicher im Sinne des DSG ist der Verein selbst. Der
              Vorstand führt gemäss Art. 9 der Statuten die laufenden Geschäfte
              und ist für die Organisation der gesetzeskonformen
              Datenbearbeitung zuständig.
            </p>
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
              3. Kontaktstelle für Datenschutzanfragen
            </h2>
            <p className={css.legal_text}>
              Bei Fragen zur Bearbeitung deiner Personendaten oder zur Ausübung
              deiner Datenschutzrechte kannst du dich an den Verein über die
              folgenden Kontaktdaten wenden. Der Vorstand organisiert die
              Bearbeitung der Anfragen:
            </p>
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
              Wir bearbeiten Angaben, die du uns freiwillig zur Verfügung
              stellst, sowie technische Daten, die bei der Nutzung der Website
              anfallen. Dazu gehören insbesondere:
            </p>
            <ul className={css.legal_list}>
              <li>Vorname, Nachname und E-Mail-Adresse</li>
              <li>Inhalt von Nachrichten und Angaben zur Anfrage</li>
              <li>
                Art der Anfrage und gegebenenfalls ausgewähltes Abonnement
              </li>
              <li>Technische Zugriffs-, Geräte- und Verbindungsdaten</li>
              <li>Technische Angaben zum Versand von E-Mails</li>
            </ul>
            <p className={css.legal_text}>
              Die Bearbeitung dient dem Betrieb und der Sicherheit der Website,
              der Beantwortung von Anfragen sowie der Organisation von
              Probetrainings und der Vorbereitung von Mitgliedschaften.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              5. Grundsätze der Datenbearbeitung
            </h2>
            <p className={css.legal_text}>
              Wir bearbeiten Personendaten nach Art. 6 DSG rechtmässig, nach
              Treu und Glauben, verhältnismässig und für einen erkennbaren
              Zweck. Soweit eine Rechtfertigung einer Persönlichkeitsverletzung
              erforderlich ist, richtet sich diese nach Art. 31 DSG,
              insbesondere nach einer Einwilligung, einem überwiegenden privaten
              oder öffentlichen Interesse oder dem Gesetz.
            </p>
            <p className={css.legal_text}>
              Für den Einsatz von Auftragsbearbeitern gelten die Voraussetzungen
              von Art. 9 DSG.
            </p>
          </section>

          {/* Frontend-Hosting */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>6. Hosting – Vercel</h2>
            <p className={css.legal_text}>
              Das Frontend unserer Website wird über Vercel Inc. (USA)
              bereitgestellt. Vercel betreibt eine international verteilte
              Infrastruktur zur Auslieferung von Websites.
            </p>
            <p className={css.legal_text}>
              Bei einem Zugriff können insbesondere die IP-Adresse, der
              Zeitpunkt des Zugriffs, die angeforderte Ressource, Browser- und
              Geräteinformationen, HTTP-Statuscodes sowie die Referrer-URL,
              sofern übermittelt, technisch bearbeitet werden.
            </p>
            <p className={css.legal_text}>
              Diese Daten dienen der Auslieferung der Website, der technischen
              Fehlerbehebung und der Abwehr missbräuchlicher Zugriffe. Die
              Bearbeitung kann auch in den USA stattfinden.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
              <a
                className={css.legal_link}
                href="https://vercel.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzhinweise von Vercel
              </a>
              .
            </p>
            {/* TODO vor Veröffentlichung: Hobby-Tarif, Auftragsbearbeitung,
                tatsächliche Bearbeitungsländer und Log-Aufbewahrung prüfen. */}
          </section>

          {/* Backend */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>7. Backend - Render</h2>
            <p className={css.legal_text}>
              Für den Betrieb unserer serverseitigen Anwendung (Backend) nutzen
              wir Render. Die Anwendung wird in Frankfurt am Main, Deutschland,
              betrieben und verarbeitet die über das Kontaktformular
              übermittelten Angaben.
            </p>
            <p className={css.legal_text}>
              Das Backend dient der Entgegennahme und Verarbeitung von Anfragen,
              der Speicherung in unserer Datenbank und der Auslösung der
              zugehörigen E-Mail-Benachrichtigungen. Dabei können auch
              technische Verbindungs- und Fehlerdaten anfallen.
            </p>
            <p className={css.legal_text}>
              Render ist ein Anbieter aus den USA. Unabhängig vom gewählten
              Serverstandort können im Zusammenhang mit Betrieb und Support
              weitere internationale Datenbearbeitungen stattfinden.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
              <a
                className={css.legal_link}
                href="https://render.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Datenschutzhinweise von Render
              </a>
              .
            </p>
          </section>

          {/* Datenbank */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>8. Datenbank - MongoDB Atlas</h2>
            <p className={css.legal_text}>
              Kontaktanfragen werden in einer Datenbank des Dienstes MongoDB
              Atlas gespeichert. Der gewählte Standort der Datenbank befindet
              sich in Frankfurt am Main, Deutschland.
            </p>
            <p className={css.legal_text}>
              Gespeichert werden die übermittelten Kontaktdaten, der Inhalt der
              Nachricht, die Art der Anfrage und gegebenenfalls das ausgewählte
              Abonnement. Die Speicherung dient der Bearbeitung und
              Nachverfolgung der Anfrage.
            </p>
            <p className={css.legal_text}>
              MongoDB ist ein Anbieter aus den USA. Eine zusätzliche Bearbeitung
              ausserhalb Deutschlands, etwa im Rahmen von Support und
              Administration, ist nicht ausgeschlossen.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
              <a
                className={css.legal_link}
                href="https://www.mongodb.com/legal/data-processing-agreement"
                target="_blank"
                rel="noopener noreferrer"
              >
                MongoDB - Data Processing Agreement
              </a>
              .
            </p>
          </section>

          {/* Kontaktformular */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              9. Kontaktformular und Kontaktaufnahme
            </h2>
            <p className={css.legal_text}>
              Wenn du uns über das Kontaktformular, per E-Mail oder telefonisch
              kontaktierst, bearbeiten wir deine Angaben zur Beantwortung und
              weiteren Bearbeitung deiner Anfrage.
            </p>
            <p className={css.legal_text}>
              Über das Kontaktformular werden folgende Angaben an unser Backend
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
              Die Wiederholung der E-Mail-Adresse dient der Eingabeprüfung im
              Browser und wird nicht als separates Feld an unser Backend
              übermittelt.
            </p>
            <p className={css.legal_text}>
              Die Anfrage wird in unserer Datenbank gespeichert. Zudem werden
              eine Bestätigung an deine E-Mail-Adresse und eine Benachrichtigung
              an die zuständigen Personen des Vereins versendet.
            </p>
            <p className={css.legal_text}>
              Ohne die erforderlichen Kontaktangaben können wir eine Anfrage
              unter Umständen nicht beantworten. Bitte übermittle über das
              Kontaktformular keine Gesundheitsdaten oder sonstigen besonders
              schützenswerten Personendaten, sofern dies nicht erforderlich und
              zuvor mit uns abgestimmt ist.
            </p>
          </section>

          {/* E-Mail-Versand */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>10. E-Mail-Versand - Brevo</h2>
            <p className={css.legal_text}>
              Für den automatisierten Versand von E-Mails verwenden wir Brevo.
              Der Dienst übermittelt Bestätigungen an Personen, die das
              Kontaktformular absenden, sowie Benachrichtigungen an den Verein.
            </p>
            <p className={css.legal_text}>
              Dabei werden insbesondere Empfängeradressen, die für die jeweilige
              Nachricht erforderlichen Angaben und der Nachrichteninhalt
              verarbeitet. Zur technischen Abwicklung können auch Versandstatus,
              Zustellzeitpunkte und Fehlermeldungen gespeichert werden.
            </p>
            <p className={css.legal_text}>
              Nach Angaben von Brevo befinden sich die primären
              Hosting-Standorte in Frankreich und Deutschland. Weitere
              Bearbeitungen durch verbundene Unternehmen und Dienstleister sind
              möglich.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
              <a
                className={css.legal_link}
                href="https://help.brevo.com/hc/en-us/articles/360001005510-Data-storage-location"
                target="_blank"
                rel="noopener noreferrer"
              >
                Brevo - Datenspeicherung
              </a>
              .
            </p>
            {/* TODO vor Veröffentlichung: Open-/Click-Tracking, Versandprotokolle,
                Nachrichteninhalte, Aufbewahrung und Unterauftragsbearbeiter prüfen. */}
          </section>

          {/* E-Mail-Hosting */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              11. E-Mail-Hosting – Infomaniak
            </h2>
            <p className={css.legal_text}>
              Für unsere Vereins-E-Mail-Adresse nutzen wir den Schweizer
              E-Mail-Dienstleister Infomaniak. Über diesen Dienst empfangen,
              speichern und bearbeiten wir E-Mails im Zusammenhang mit der
              Kommunikation des Vereins.
            </p>
            <p className={css.legal_text}>
              Dabei werden unter anderem E-Mail-Adressen, Nachrichteninhalte,
              gegebenenfalls Anhänge sowie technische Versand- und Empfangsdaten
              bearbeitet. Die Bearbeitung dient der Kommunikation und der
              Organisation unserer Vereinsangebote.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
              <a
                className={css.legal_link}
                href="https://www.infomaniak.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Infomaniak
              </a>
              .
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              12. Trainingsangebote und Vereinsmitgliedschaft
            </h2>
            <p className={css.legal_text}>
              Eine Anfrage über die Website oder die Teilnahme an einem
              kostenlosen Schnuppertraining begründet für sich allein keine
              Vereinsmitgliedschaft. Über die Aufnahme aktiver Mitglieder und
              Kämpfer entscheidet der Vorstand gemäss Art. 5 der Statuten.
            </p>
            <p className={css.legal_text}>
              Gemäss Art. 4 der Statuten unterscheidet der Verein zwischen
              Aktivmitgliedern mit Stimmrecht, Aktivmitgliedern ohne Stimmrecht
              und Passivmitgliedern. Zur Mitgliederverwaltung, Organisation des
              Trainings und Wahrnehmung der statutarischen Rechte und Pflichten
              können je nach konkreter Tätigkeit folgende Daten erforderlich
              sein:
            </p>
            <ul className={css.legal_list}>
              <li>Name, Kontaktdaten und gegebenenfalls Geburtsdatum</li>
              <li>Mitgliederkategorie, Eintritts- und Austrittsdatum</li>
              <li>
                Angaben zu Beiträgen, Zahlungen und gegebenenfalls Stimmrecht
              </li>
              <li>
                Bei Minderjährigen gegebenenfalls Angaben zur gesetzlichen
                Vertretung
              </li>
              <li>
                Bei Wettkampfteilnahme gegebenenfalls sportliche Leistungen und
                Lizenzdaten
              </li>
            </ul>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              13. Sport, Ethik und besonders schützenswerte Personendaten
            </h2>
            <p className={css.legal_text}>
              Gemäss Art. 2 und 3 der Statuten fördert der Verein MMA und
              verwandte Kampfsportarten und anerkennt die Ethik-Charta sowie das
              Doping-Statut von Swiss Olympic. Soweit für die konkrete
              Wettkampfteilnahme, Lizenzierung oder die Anwendung dieser Regeln
              erforderlich und rechtlich zulässig, können notwendige Daten an
              zuständige Sportverbände, Veranstalter oder Swiss Sport Integrity
              bekannt gegeben werden.
            </p>
            <p className={css.legal_text}>
              Gesundheitsdaten, Angaben zu Verletzungen und andere besonders
              schützenswerte Personendaten werden nur bearbeitet, soweit dies
              für einen konkreten Zweck erforderlich und rechtlich zulässig ist.
              Soweit eine Einwilligung erforderlich ist, wird sie ausdrücklich
              eingeholt. Solche Angaben sollen nicht über das allgemeine
              Kontaktformular übermittelt werden.
            </p>
            <p className={css.legal_text}>
              Vor zusätzlichen, hier nicht hinreichend beschriebenen
              Bearbeitungen informieren wir die betroffenen Personen über die
              konkreten Zwecke, Daten, Empfänger und gegebenenfalls die
              Bekanntgabe ins Ausland.
            </p>
          </section>

          {/* Cookies */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              14. Cookies und ähnliche Technologien
            </h2>
            <p className={css.legal_text}>
              Cookies und vergleichbare Technologien können Informationen auf
              deinem Endgerät speichern oder auslesen. Technisch erforderliche
              Technologien können der Bereitstellung, Sicherheit und Funktion
              der Website dienen.
            </p>
            <p className={css.legal_text}>
              Die Auswahl eines Abonnements und die Art der Kontaktanfrage
              werden im dafür vorgesehenen Anwendungszustand vorübergehend im
              Arbeitsspeicher des Browsers gehalten. Dieser Zustand wird nicht
              durch unsere entsprechende Speicherfunktion dauerhaft in Local
              Storage oder Session Storage abgelegt.
            </p>
            <p className={css.legal_text}>
              Nach dem Aktivieren der eingebundenen Google-Maps-Karte können
              Cookies oder vergleichbare Technologien von Google eingesetzt
              werden. Du kannst die Aktivierung der Karte unterlassen und
              gespeicherte Cookies über die Browsereinstellungen verwalten oder
              löschen.
            </p>
            {/* TODO vor Veröffentlichung: Produktionswebsite auf Cookies,
                Browser-Speicher, Analytics, Tracking und externe Anfragen prüfen. */}
          </section>

          {/* Google Maps */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>15. Google Maps</h2>
            <p className={css.legal_text}>
              Zur Darstellung unseres Trainingsstandorts bieten wir eine
              eingebundene Karte von Google Maps an. Für Nutzerinnen und Nutzer
              in der Schweiz ist grundsätzlich Google Ireland Limited (Irland)
              der zuständige Anbieter.
            </p>
            <p className={css.legal_text}>
              Die Karte wird erst geladen, wenn du die dafür vorgesehene
              Schaltfläche betätigst. Vor dieser Aktivierung wird die
              eingebundene Karte nicht von Google geladen.
            </p>
            <p className={css.legal_text}>
              Beim Laden werden technische Verbindungsdaten, insbesondere deine
              IP-Adresse, an Google übermittelt. Google kann weitere Geräte- und
              Nutzungsdaten bearbeiten und Cookies oder vergleichbare
              Technologien einsetzen. Eine Bearbeitung in Irland, den USA und
              weiteren Ländern ist möglich.
            </p>
            <p className={css.legal_text}>
              Du kannst auf die Aktivierung verzichten oder die Karte jederzeit
              deaktivieren. Die Deaktivierung entfernt die eingebundene Karte,
              löscht aber keine bereits bei Google bearbeiteten Daten oder
              gespeicherten Cookies. Unsere Kontaktdaten und die Adresse bleiben
              unabhängig von der Aktivierung verfügbar.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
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

          {/* Externe Links */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              16. Social Media und externe Links
            </h2>
            <p className={css.legal_text}>
              Unsere Website enthält externe Links, unter anderem zu Instagram
              und Google Maps. Diese Links sind keine eingebundenen
              Social-Media-Plugins. Beim Öffnen eines externen Links wechselst
              du zur Website des jeweiligen Anbieters.
            </p>
            <p className={css.legal_text}>
              Dort können Personendaten nach den Datenschutzbestimmungen des
              jeweiligen Anbieters bearbeitet werden. Die eingebundene Karte
              wird gesondert im Abschnitt Google Maps beschrieben.
            </p>
            <p className={css.legal_text}>
              Weitere Informationen:{" "}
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

          {/* Foto- und Videoaufnahmen */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>17. Foto- und Videoaufnahmen</h2>

            <p className={css.legal_text}>
              Im Rahmen von Trainings, Veranstaltungen und Vereinsaktivitäten
              können Foto- und Videoaufnahmen erstellt werden.
            </p>

            <p className={css.legal_text}>
              Diese Aufnahmen können zur Dokumentation des Vereinslebens, zur
              Öffentlichkeitsarbeit sowie zur Präsentation unseres
              Trainingsangebots verwendet werden.
            </p>

            <p className={css.legal_text}>
              Die Veröffentlichung von Aufnahmen, auf denen Personen erkennbar
              sind, erfolgt grundsätzlich mit deren Einwilligung, sofern kein
              anderer gesetzlicher Rechtfertigungsgrund vorliegt.
            </p>

            <p className={css.legal_text}>
              Die Veröffentlichung kann insbesondere auf unserer Website und
              unserem Instagram-Profil erfolgen. Bei einer Veröffentlichung auf
              Instagram können Personendaten auch im Ausland bearbeitet werden.
            </p>

            <p className={css.legal_text}>
              Bei minderjährigen Teilnehmenden holen wir zusätzlich die
              Zustimmung der gesetzlichen Vertretung ein.
            </p>

            <p className={css.legal_text}>
              Die Einwilligung ist freiwillig und kann jederzeit mit Wirkung für
              die Zukunft widerrufen werden. Eine Verweigerung der Einwilligung
              hat keinen Einfluss auf die Mitgliedschaft oder die Teilnahme am
              Training.
            </p>

            <p className={css.legal_text}>
              Bei einem Widerruf entfernen wir die betreffenden Aufnahmen aus
              den von uns kontrollierten Kanälen, soweit keine gesetzlichen
              Rechtfertigungsgründe für eine weitere Verwendung bestehen.
            </p>
          </section>

          {/* Schriftarten */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>18. Schriftarten</h2>
            <p className={css.legal_text}>
              Die Schriftarten Inter und Roboto werden über unsere Website
              bereitgestellt. Beim Laden dieser Schriftarten durch deinen
              Browser wird keine separate Verbindung zu Google Fonts benötigt.
            </p>
          </section>

          {/* Empfänger */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              19. Bekanntgabe von Personendaten
            </h2>
            <p className={css.legal_text}>
              Innerhalb des Vereins erhalten diejenigen Personen Zugang zu den
              Daten, die diese für die Bearbeitung der Anfrage und ihre
              jeweiligen Aufgaben benötigen.
            </p>
            <p className={css.legal_text}>
              Zur Erfüllung der beschriebenen Zwecke werden Personendaten je
              nach Bearbeitung insbesondere folgenden Empfängern bekannt
              gegeben:
            </p>
            <ul className={css.legal_list}>
              <li>Vercel – Bereitstellung des Frontends</li>
              <li>Render – Betrieb des Backends</li>
              <li>MongoDB Atlas – Speicherung von Kontaktanfragen</li>
              <li>Brevo – Versand von Bestätigungen und Benachrichtigungen</li>
              <li>Infomaniak – E-Mail-Kommunikation</li>
              <li>Google – bei Aktivierung der eingebundenen Karte</li>
              <li>
                Meta/Instagram – bei Veröffentlichung freigegebener Aufnahmen
              </li>
              <li>
                Sportverbände, Wettkampfveranstalter und zuständige
                Integritätsstellen, soweit erforderlich und rechtlich zulässig
              </li>
              <li>
                Behörden und andere berechtigte Empfänger, soweit erforderlich
                und rechtlich zulässig
              </li>
            </ul>
          </section>

          {/* Ausland */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              20. Datenbekanntgabe ins Ausland
            </h2>
            <p className={css.legal_text}>
              Unser Backend und unsere Atlas-Datenbank befinden sich in
              Deutschland. Brevo nennt Frankreich und Deutschland als primäre
              Hosting-Standorte. Unsere übrigen technischen Dienstleister können
              Daten auch in Irland, den USA und weiteren Ländern bearbeiten,
              insbesondere bei internationalem Betrieb und Support.
            </p>
            <p className={css.legal_text}>
              Deutschland, Frankreich und Irland verfügen nach schweizerischem
              Datenschutzrecht über ein anerkannt angemessenes
              Datenschutzniveau. Für Übermittlungen in die USA kann bei
              entsprechend zertifizierten Empfängern und erfassten Bearbeitungen
              das Swiss-U.S. Data Privacy Framework zur Anwendung kommen.
            </p>
            <p className={css.legal_text}>
              Die Anwendbarkeit des Swiss-U.S. Data Privacy Framework hängt vom
              konkreten Empfänger und dessen gültiger Zertifizierung ab. Soweit
              kein anerkannt angemessener Schutz besteht, sind die
              Voraussetzungen von Art. 16 oder 17 DSG zu erfüllen, etwa durch
              geeignete vertragliche Garantien oder eine gesetzlich zulässige
              Ausnahme.
            </p>
            <p className={css.legal_text}>
              Informationen zu den Datenschutzrahmen und Vertragsbedingungen der
              Anbieter findest du hier:
            </p>
            <ul className={css.legal_list}>
              <li>
                <a
                  className={css.legal_link}
                  href="https://vercel.com/legal/dpa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel - Data Processing Addendum
                </a>
              </li>
              <li>
                <a
                  className={css.legal_link}
                  href="https://render.com/dpa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Render - Data Processing Addendum
                </a>
              </li>
              <li>
                <a
                  className={css.legal_link}
                  href="https://www.mongodb.com/legal/data-processing-agreement"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  MongoDB - Data Processing Agreement
                </a>
              </li>
              <li>
                <a
                  className={css.legal_link}
                  href="https://policies.google.com/privacy/frameworks?hl=de"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google - Datenschutzrahmen
                </a>
              </li>
            </ul>
            {/* TODO vor Veröffentlichung: tatsächliche Empfänger, alle weiteren
                Bearbeitungsländer, Zertifizierungsumfang und wirksame vertragliche
                Garantien je Anbieter und Tarif dokumentieren. */}
          </section>

          {/* Aufbewahrung */}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              21. Aufbewahrungsdauer und Löschung
            </h2>

            <p className={css.legal_text}>
              Personendaten werden nur so lange aufbewahrt, wie dies für den
              jeweiligen Bearbeitungszweck erforderlich ist.
            </p>

            <p className={css.legal_text}>
              Kommt nach einer Kontaktanfrage oder einem Probetraining keine
              Mitgliedschaft zustande, werden die Personendaten gelöscht, sobald
              sie nicht mehr benötigt werden.
            </p>

            <p className={css.legal_text}>
              Personendaten von Vereinsmitgliedern werden während der
              Mitgliedschaft und danach nur so lange aufbewahrt, wie dies
              insbesondere für gesetzliche Pflichten, offene Beitragsforderungen
              oder die Geltendmachung bzw. Abwehr von Rechtsansprüchen
              erforderlich ist. Das Ende eines Trainingsabonnements ist nicht
              zwingend mit dem Ende der Vereinsmitgliedschaft gemäss Art. 5 und
              6 der Statuten gleichzusetzen. Nicht mehr benötigte Daten werden
              gelöscht oder anonymisiert. Dies gilt auch für E-Mails, Protokolle
              und Sicherungskopien unter Berücksichtigung ihrer jeweiligen
              Löschzyklen.
            </p>
          </section>

          {/* Sicherheit */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>22. Datensicherheit</h2>
            <p className={css.legal_text}>
              Zum Schutz von Personendaten vor unberechtigtem Zugriff, Verlust,
              Missbrauch und unbeabsichtigter Veränderung sind angemessene
              technische und organisatorische Massnahmen erforderlich. Diese
              richten sich nach Art, Umfang und Risiken der Datenbearbeitung.
            </p>
            <p className={css.legal_text}>
              Bei der Übermittlung von Informationen über das Internet lässt
              sich ein vollständiger Schutz vor sämtlichen Sicherheitsrisiken
              nicht gewährleisten.
            </p>
            {/* TODO vor Veröffentlichung: HTTPS, Backend-Validierung, Zugriffsschutz,
                Berechtigungen, Rate-Limiting und tatsächliche Schutzmassnahmen prüfen. */}
          </section>

          {/* Rechte */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              23. Rechte der betroffenen Personen
            </h2>
            <p className={css.legal_text}>
              Nach Massgabe des anwendbaren Datenschutzrechts stehen dir
              insbesondere folgende Rechte zu:
            </p>
            <ul className={css.legal_list}>
              <li>Auskunft über die Bearbeitung deiner Personendaten</li>
              <li>Berichtigung unrichtiger Personendaten</li>
              <li>
                Löschung oder Einschränkung einer Bearbeitung, soweit die
                gesetzlichen Voraussetzungen erfüllt sind
              </li>
              <li>Widerspruch gegen bestimmte Datenbearbeitungen</li>
              <li>
                Datenherausgabe oder Datenübertragung unter den gesetzlichen
                Voraussetzungen
              </li>
              <li>
                Widerruf einer erteilten Einwilligung mit Wirkung für die
                Zukunft
              </li>
            </ul>
            <p className={css.legal_text}>
              Zur Ausübung deiner Rechte kannst du dich an{" "}
              <a className={css.legal_link} href={`mailto:${privacy.email}`}>
                {privacy.email}
              </a>{" "}
              wenden. Falls erforderlich, können wir zusätzliche Angaben zur
              Überprüfung deiner Identität verlangen.
            </p>
          </section>

          {/* Aufsichtsbehörde */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              24. Datenschutzaufsichtsbehörde
            </h2>
            <p className={css.legal_text}>
              Wenn du der Ansicht bist, dass die Bearbeitung deiner
              Personendaten gegen das Datenschutzrecht verstösst, kannst du dich
              an den Eidgenössischen Datenschutz- und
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
              .
            </p>
          </section>

          {/* Änderungen */}
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              25. Änderungen der Datenschutzerklärung
            </h2>
            <p className={css.legal_text}>
              Wir können diese Datenschutzerklärung anpassen, wenn sich unsere
              Website, unsere Datenbearbeitungen, die eingesetzten Dienstleister
              oder die rechtlichen Anforderungen ändern. Es gilt die jeweils auf
              unserer Website veröffentlichte Fassung.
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
