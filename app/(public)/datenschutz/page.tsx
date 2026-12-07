import type { Metadata } from "next";
import Link from "next/link";

import { legalInfo } from "@/lib/data/legal";
import css from "@/components/Legal/Legal.module.css";

/*
 * Grundlage: DSG (SR 235.1), DSV (SR 235.11), Art. 45c FMG,
 * Statuten des Vereins vom 9. Oktober 2026.
 * https://www.fedlex.admin.ch/eli/cc/2022/491/de
 * https://www.edoeb.admin.ch/de/datenschutz-in-vereinen
 * https://www.edoeb.admin.ch/de/bekanntgabe-von-personendaten-ins-ausland
 *
 * Vor Veröffentlichung: tatsächliche Verarbeitungsländer inkl. Support
 * und Unterauftragsbearbeiter sowie anwendbare Garantien konkret bestätigen.
 * DPA, Cookie-/E-Mail-Tracking, Löschpraxis und Fotoeinwilligungen prüfen.
 * Die Erklärung ersetzt keine internen Datenschutzmassnahmen.
 */

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Informationen zum Datenschutz beim Strikebull MMA Club in Chur.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  const { address, privacy } = legalInfo;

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
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>1. Verantwortlicher</h2>
            <p className={css.legal_text}>
              Diese Erklärung informiert dich über die Bearbeitung von
              Personendaten auf unserer Website und im Vereinsbetrieb nach
              schweizerischem Datenschutzrecht (DSG und DSV).
            </p>
            <address className={css.legal_address}>
              {legalInfo.legalName}
              <br />
              Verein gemäss Art. 60 ff. ZGB
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}, {address.country}
              <br />
              <a className={css.legal_link} href={`mailto:${privacy.email}`}>
                {privacy.email}
              </a>
              <br />
              <a className={css.legal_link} href={`tel:${privacy.phone.replace(/[^\d+]/g, "")}`}>
                {privacy.phone}
              </a>
            </address>
            <p className={css.legal_text}>
              Verantwortlich ist der Verein. Der Vorstand führt die laufenden
              Geschäfte gemäss Art. 9 der Statuten vom 9. Oktober 2026.
              Datenschutzanfragen kannst du an die genannten Kontaktdaten richten.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>2. Website und Kontaktanfragen</h2>
            <p className={css.legal_text}>
              Beim Besuch der Website können IP-Adresse, Zugriffszeit,
              angeforderte Seiten, Browser- und Geräteinformationen sowie
              technische Protokolldaten bearbeitet werden. Dies dient dem
              Betrieb, der Sicherheit und der Fehlerbehebung.
            </p>
            <p className={css.legal_text}>
              Bei Kontaktanfragen bearbeiten wir Vorname, Nachname, E-Mail-Adresse,
              Nachrichteninhalt, Anfrageart und gegebenenfalls den ausgewählten
              Tarif. Wir speichern die Anfrage zur Bearbeitung und Nachverfolgung
              und versenden Bestätigungen sowie interne E-Mail-Benachrichtigungen.
              Bei E-Mails können auch Anhänge und Zustelldaten bearbeitet werden.
              Die Daten dienen der Kommunikation, der Organisation von
              Probetrainings und der Vorbereitung einer Mitgliedschaft.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>3. Mitgliedschaft und Sportbetrieb</h2>
            <p className={css.legal_text}>
              Ein kostenloses Schnuppertraining oder eine Anfrage begründet
              noch keine Mitgliedschaft. Über die Aufnahme aktiver Mitglieder
              und Kämpfer entscheidet der Vorstand (Art. 5 und 13 der Statuten).
              Der Verein unterscheidet Aktivmitglieder mit und ohne Stimmrecht
              sowie Passivmitglieder (Art. 4).
            </p>
            <p className={css.legal_text}>
              Für die Mitgliederverwaltung, Beitragsabrechnung, Einladungen zur
              Vereinsversammlung, Prüfung des Stimmrechts und Organisation des
              Trainings bearbeiten wir die jeweils erforderlichen Angaben,
              etwa Kontaktdaten, Alter, Mitgliederkategorie, Eintritt und Austritt,
              Beitragsstatus und gegebenenfalls Angaben zur gesetzlichen Vertretung.
              Bei Wettkämpfen können zudem Lizenz- und Leistungsdaten anfallen.
              Gesundheitsdaten bearbeiten wir nur bei konkretem Bedarf und
              rechtlicher Zulässigkeit; soweit erforderlich, holen wir eine
              ausdrückliche Einwilligung ein.
            </p>
            <p className={css.legal_text}>
              Der Verein anerkennt gemäss Art. 3 der Statuten die Ethik-Charta
              und das Doping-Statut von Swiss Olympic. Mutmassliche Verstösse
              werden durch Swiss Sport Integrity untersucht. Soweit erforderlich
              und rechtlich zulässig, können dafür notwendige Angaben an die
              zuständigen Stellen übermittelt werden.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>4. Cookies und Google Maps</h2>
            <p className={css.legal_text}>
              Technisch erforderliche Funktionen dienen der Bereitstellung
              und Sicherheit unserer Website. Die Auswahl eines Tarifs wird
              vorübergehend im Anwendungszustand des Browsers gehalten.
              Cookies kannst du über deine Browsereinstellungen ablehnen oder
              löschen; dadurch können einzelne Funktionen eingeschränkt sein.
            </p>
            <p className={css.legal_text}>
              Die eingebundene Google-Maps-Karte wird erst nach deiner
              Aktivierung geladen. Dabei können IP-Adresse, Geräte- und
              Nutzungsdaten an Google übermittelt und Cookies eingesetzt werden.
              Du kannst die Karte deaktivieren oder auf ihre Aktivierung
              verzichten. Bereits übermittelte Daten werden dadurch nicht gelöscht.
              Weitere Informationen:{" "}
              <a className={css.legal_link} href="https://policies.google.com/privacy?hl=de"
                target="_blank" rel="noopener noreferrer">
                Datenschutz bei Google
              </a>.
            </p>
            <p className={css.legal_text}>
              Externe Links, etwa zu Instagram, führen zu den jeweiligen
              Anbietern. Für deren eigene Datenbearbeitung gelten ihre
              Datenschutzhinweise.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>5. Foto- und Videoaufnahmen</h2>
            <p className={css.legal_text}>
              Bei Trainings und Veranstaltungen können Aufnahmen zur Dokumentation
              und Öffentlichkeitsarbeit entstehen. Erkennbare Personen
              veröffentlichen wir grundsätzlich mit ihrer Einwilligung,
              insbesondere auf unserer Website und auf Instagram, sofern
              kein anderer gesetzlicher Rechtfertigungsgrund vorliegt.
              Bei Minderjährigen holen wir zusätzlich die Zustimmung der
              gesetzlichen Vertretung ein.
            </p>
            <p className={css.legal_text}>
              Die Einwilligung ist freiwillig und jederzeit für die Zukunft
              widerrufbar. Eine Verweigerung beeinträchtigt die Mitgliedschaft
              oder Trainingsteilnahme nicht. Nach einem Widerruf entfernen wir
              die Aufnahmen aus den von uns kontrollierten Kanälen, soweit
              keine rechtlichen Gründe für die weitere Verwendung bestehen.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>6. Empfänger von Personendaten</h2>
            <p className={css.legal_text}>
              Zugriff erhalten nur Personen, die die Daten für ihre Aufgaben
              benötigen. Soweit erforderlich, arbeiten wir mit Dienstleistern
              für Hosting, IT-Infrastruktur, Datenbankspeicherung und E-Mail
              zusammen. Weitere Empfänger können Sportverbände, Veranstalter,
              Integritätsstellen, Revisionsstelle, Behörden sowie Karten- und
              Social-Media-Anbieter sein, jeweils im Zusammenhang mit den
              beschriebenen Zwecken und soweit rechtlich zulässig.
              Auftragsbearbeiter werden nach Art. 9 DSG eingesetzt.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>7. Datenbekanntgabe ins Ausland</h2>
            <p className={css.legal_text}>
              Unsere serverseitige Anwendung und Datenbank werden in Deutschland
              (Frankfurt am Main) betrieben. Für Hosting, Kommunikation und
              externe Dienste kommen insbesondere die Schweiz, Deutschland,
              Frankreich, Irland und die USA als Bearbeitungsländer in Betracht.
              Internationale Infrastruktur und Support können weitere
              Bearbeitungsstandorte bedingen.
            </p>
            <p className={css.legal_text}>
              Deutschland, Frankreich und Irland verfügen über ein anerkannt
              angemessenes Datenschutzniveau. Bei US-Empfängern kann dieses
              durch eine gültige, einschlägige Zertifizierung nach dem
              Swiss-U.S. Data Privacy Framework gewährleistet sein.
              Fehlt ein anerkannt angemessener Schutz, sind vor einer
              Bekanntgabe geeignete Garantien nach Art. 16 DSG, etwa
              anerkannte Standarddatenschutzklauseln, oder eine zulässige
              Ausnahme nach Art. 17 DSG erforderlich.
              Auskünfte zu den konkret eingesetzten Garantien können bei uns
              angefragt werden.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>8. Aufbewahrung und Datensicherheit</h2>
            <p className={css.legal_text}>
              Wir bewahren Personendaten nur so lange auf, wie sie für den
              jeweiligen Zweck benötigt werden. Entsteht nach einer Anfrage
              oder einem Probetraining keine Mitgliedschaft, löschen wir
              die Daten, sobald sie nicht mehr erforderlich sind.
              Mitgliederdaten bleiben während der Mitgliedschaft und danach
              nur bei fortbestehendem Bedarf gespeichert, etwa aufgrund
              gesetzlicher Aufbewahrungspflichten oder offener Ansprüche.
              Das Ende eines Trainingsabonnements ist nicht automatisch
              das Ende der Vereinsmitgliedschaft (Art. 5 und 6 der Statuten).
            </p>
            <p className={css.legal_text}>
              Nicht mehr erforderliche Daten werden gelöscht oder anonymisiert.
              Dies gilt unter Berücksichtigung der jeweiligen Löschzyklen auch
              für E-Mails, Protokolle und Sicherungskopien. Angemessene technische
              und organisatorische Schutzmassnahmen richten sich nach den
              Risiken der Bearbeitung (Art. 8 DSG).
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>9. Deine Rechte</h2>
            <p className={css.legal_text}>
              Nach Massgabe des Datenschutzrechts kannst du Auskunft,
              Berichtigung, Löschung, Unterlassung oder Einschränkung einer
              Bearbeitung sowie die Herausgabe oder Übertragung deiner Daten
              verlangen. Du kannst bestimmten Bearbeitungen widersprechen
              und erteilte Einwilligungen für die Zukunft widerrufen.
              Zur Ausübung deiner Rechte wende dich an{" "}
              <a className={css.legal_link} href={`mailto:${privacy.email}`}>
                {privacy.email}
              </a>.
              Bei Bedarf prüfen wir deine Identität.
            </p>
            <p className={css.legal_text}>
              Du kannst dich auch an den Eidgenössischen Datenschutz- und
              Öffentlichkeitsbeauftragten (EDÖB) wenden:{" "}
              <a className={css.legal_link} href="https://www.edoeb.admin.ch"
                target="_blank" rel="noopener noreferrer">
                www.edoeb.admin.ch
              </a>.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>10. Änderungen</h2>
            <p className={css.legal_text}>
              Wir passen diese Erklärung bei Änderungen der Datenbearbeitung
              oder der rechtlichen Anforderungen an. Massgebend ist die
              jeweils veröffentlichte Fassung.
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
