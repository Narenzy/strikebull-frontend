import type { Metadata } from "next";
import Link from "next/link";
import { legalInfo } from "@/lib/data/legal";
import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen (AGB)",
  description:
    "Bedingungen für Mitgliedschaft, Abonnemente und Training bei Strikebull MMA in Chur.",
  alternates: { canonical: "/agb" },
};

// ENTWURF: Vor Veröffentlichung durch das zuständige Vereinsorgan genehmigen.
// Statuten, Altersgrenze, Tarifberechtigung, Rückerstattung, Sistierung und
// Ausschlussverfahren mit dem Mitgliedschaftsformular abgleichen.

export default function AgbPage() {
  const { legalName, address, email } = legalInfo;

  return (
    <article className={css.legal_section} aria-labelledby="agb-title">
      <div className={`container ${css.legal_container}`}>
        <header className={css.legal_heading}>
          <p className={css.legal_label}>RECHTLICHE INFORMATIONEN</p>
          <h1 className={css.legal_title} id="agb-title">
            Allgemeine Geschäftsbedingungen (AGB)
          </h1>
        </header>

        <div className={css.legal_content}>
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              1. Geltungsbereich und Verein
            </h2>
            <p className={css.legal_text}>
              Diese AGB regeln die Teilnahme am Training, den Abschluss von
              Trainingsabonnementen und die damit verbundenen vertraglichen
              Beziehungen mit dem Verein {legalName}. Für die vereinsrechtliche
              Mitgliedschaft gelten ergänzend die Statuten des Vereins.
              Zwingendes Recht und die Statuten gehen diesen AGB vor, soweit die
              vereinsrechtlichen Angelegenheiten betroffen sind.
            </p>
            <address className={css.legal_address}>
              {legalName}
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <br />
              {address.country}
              <br />
              <a className={css.legal_link} href={`mailto:${email}`}>
                {email}
              </a>
            </address>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              2. Aufnahme und Vertragsabschluss
            </h2>
            <p className={css.legal_text}>
              Eine Anfrage über die Website ist unverbindlich und begründet
              weder eine Mitgliedschaft noch eine Zahlungspflicht. Nach einem
              Probetraining kannst du dich freiwillig für eine Mitgliedschaft
              entscheiden. Dazu reichst du den ausgefüllten und unterzeichneten
              Mitgliedschaftsantrag bei einer bevollmächtigten Person ein.
            </p>
            <p className={css.legal_text}>
              Die Aufnahme erfolgt durch das gemäss Statuten zuständige Organ.
              Ein Trainingsabonnement kommt durch die gegenseitige Zustimmung zu
              den vereinbarten Konditionen zustande. Vor Vertragsabschluss
              erhältst du Gelegenheit, die AGB, Statuten und Hausordnung
              einzusehen. Die Aufnahme und das Abonnement werden bestätigt.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>3. Probetraining</h2>
            <p className={css.legal_text}>
              Das Probetraining ist kostenlos und unverbindlich. Die Teilnahme
              erfolgt nach Absprache und im Rahmen der verfügbaren Kapazitäten.
              Bring geeignete Sportkleidung (T-Shirt und Shorts) sowie, soweit
              für das Training erforderlich, geeignete Schuhe mit. Handschuhe,
              Mundschutz und weitere Schutzausrüstung sind entsprechend der
              Trainingsform und den Anweisungen der Trainingsleitung zu
              verwenden. Auf der Trainingsmatte gelten die Hygiene- und
              Schuhregeln des Vereins.
            </p>
            <p className={css.legal_text}>
              Ohne erforderliche Schutzausrüstung oder bei Sicherheitsbedenken
              kann die Trainingsleitung einzelne Übungen oder die Teilnahme
              untersagen. Eine Verpflichtung zum Kauf eines Abonnements entsteht
              durch das Probetraining nicht.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>4. Abonnemente und Preise</h2>
            <p className={css.legal_text}>
              Die angebotenen Abonnemente kosten:
            </p>
            <ul className={css.legal_list}>
              <li>Studierende, 6 Monate: CHF 200</li>
              <li>Studierende, 12 Monate: CHF 400</li>
              <li>Regulärer Tarif, 6 Monate: CHF 250</li>
              <li>Regulärer Tarif, 12 Monate: CHF 450</li>
            </ul>
            <p className={css.legal_text}>
              Für den Studierendentarif ist ein gültiger Nachweis des
              Studierendenstatus bei Abschluss oder Verlängerung erforderlich.
              Der reguläre Tarif gilt auch für zugelassene Minderjährige, sofern
              keine andere Tarifberechtigung vereinbart wurde. Der Gesamtpreis
              und allfällige weitere statutarisch geschuldete Beiträge werden
              vor Vertragsabschluss transparent offengelegt. Preisänderungen
              gelten nur für künftig abgeschlossene oder verlängerte
              Abonnemente, nicht rückwirkend.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>5. Zahlungsbedingungen</h2>
            <p className={css.legal_text}>
              Zahlungsart und Fälligkeit werden vor dem Abschluss des
              Abonnements mit der zuständigen Person vereinbart und
              festgehalten. Eine Ratenzahlung ist nur bei entsprechender
              Vereinbarung möglich. Mitgliederbeiträge richten sich nach den
              Statuten und den darauf gestützten Beschlüssen des zuständigen
              Vereinsorgans.
            </p>
            <p className={css.legal_text}>
              Bei ausbleibender Zahlung erfolgt eine schriftliche Mahnung mit
              angemessener Nachfrist. Die gesetzlichen Regeln über den
              Schuldnerverzug bleiben vorbehalten (Art. 102 ff. OR).
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>6. Laufzeit und Verlängerung</h2>
            <p className={css.legal_text}>
              Das Abonnement gilt ab dem vereinbarten Startdatum für sechs oder
              zwölf Monate. Es endet ohne automatische Verlängerung mit Ablauf
              der vereinbarten Laufzeit, vorbehaltlich einer vereinbarten
              Sistierung. Eine Verlängerung setzt deine ausdrückliche Zustimmung
              voraus. Bei lückenloser Verlängerung beginnt das neue Abonnement
              unmittelbar nach Ablauf des bisherigen Abonnements.
            </p>
            <p className={css.legal_text}>
              Ohne Verlängerung endet die Trainingsberechtigung aus dem
              Abonnement. Das Ende eines Abonnements ist nicht automatisch mit
              dem Ende der vereinsrechtlichen Mitgliedschaft gleichzusetzen.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              7. Austritt und vorzeitige Beendigung
            </h2>
            <p className={css.legal_text}>
              Du kannst die vorzeitige Beendigung deines Trainingsabonnements
              schriftlich oder per E-Mail erklären. Der Verein bestätigt das
              Beendigungsdatum. Das Abonnement endet frühestens mit Eingang der
              Erklärung, sofern kein früheres Datum vereinbart wird oder ein
              gesetzlicher Anspruch besteht.
            </p>
            <p className={css.legal_text}>
              Der Austritt aus dem Verein richtet sich nach den Statuten und
              Art. 70 ZGB. Ein einvernehmlicher früherer Austritt bleibt
              möglich. Eine blosse Abwesenheit vom Training gilt nicht als
              Austritt. Gesetzliche Kündigungs- und Austrittsrechte bleiben
              unberührt.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>8. Rückerstattung</h2>
            <p className={css.legal_text}>
              Bei vorzeitiger Beendigung eines vorausbezahlten Abonnements wird
              der Preis der bis zum Beendigungsdatum verstrichenen nutzbaren
              Vertragsdauer anteilig berechnet. Die Differenz zum bezahlten
              Betrag wird zurückerstattet. Volle Abonnementmonate werden mit dem
              vereinbarten Gesamtpreis geteilt durch die Anzahl der
              Vertragsmonate berechnet; angebrochene Abonnementmonate werden
              nach dem Anteil der Kalendertage des jeweiligen Abonnementmonats
              berechnet. Das Ergebnis wird auf Rappen gerundet. Genehmigte
              Sistierungszeiten werden nicht als nutzbare Dauer angerechnet.
              Eine pauschale Kündigungsgebühr wird nicht erhoben.
            </p>
            <p className={css.legal_text}>
              Beispiel: Bei einem vollständig bezahlten Abonnement von CHF 250
              für sechs Monate beträgt die Rückerstattung nach zwei vollen
              nutzbaren Monaten CHF 166.67. Die Rückerstattung erfolgt nach
              Abrechnung. Gesetzliche Ansprüche, insbesondere bei nicht
              erbrachten Leistungen des Vereins, bleiben vorbehalten. Rein
              statutarische Mitgliederbeiträge sind davon zu unterscheiden.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              9. Krankheit, Verletzung und Sistierung
            </h2>
            <p className={css.legal_text}>
              Bei krankheits- oder verletzungsbedingter Trainingsunfähigkeit von
              mindestens 14 aufeinanderfolgenden Tagen kannst du eine kostenlose
              Sistierung des Abonnements beantragen. Informiere den Verein
              möglichst frühzeitig und reiche einen geeigneten Nachweis der
              Trainingsunfähigkeit und ihrer Dauer ein. Eine Diagnose ist
              grundsätzlich nicht erforderlich.
            </p>
            <p className={css.legal_text}>
              Bei bestätigter Sistierung verlängert sich die Laufzeit um den
              anerkannten Zeitraum. Bei längerfristiger Trainingsunfähigkeit ist
              eine vorzeitige Beendigung mit anteiliger Rückerstattung möglich.
              Weitergehende gesetzliche Rechte bleiben vorbehalten.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              10. Mindestalter und Minderjährige
            </h2>
            <p className={css.legal_text}>
              Die Teilnahme am Training ist ab dem vollendeten 16. Lebensjahr
              möglich. Bei Personen unter 18 Jahren verlangt der Verein vor dem
              Probetraining und vor Abschluss einer Mitgliedschaft oder eines
              Abonnements die schriftliche Zustimmung der gesetzlichen
              Vertretung. Die Trainingsleitung berücksichtigt Alter, Erfahrung
              und körperliche Voraussetzungen bei der Auswahl der Übungen. Die
              gesetzlichen Regeln über die Handlungsfähigkeit bleiben
              vorbehalten (Art. 14, 19 und 19a ZGB).
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              11. Trainingsregeln und Gesundheit
            </h2>
            <p className={css.legal_text}>
              Alle Teilnehmenden behandeln einander respektvoll, halten sich an
              die Sicherheits- und Hygienevorschriften und befolgen die
              Anweisungen der Trainingsleitung. Sie nehmen Rücksicht auf das
              eigene Wohlbefinden und auf die Gesundheit der Trainingspartner.
              Gefährdungen, absichtliche Verletzungen, Diskriminierung und
              Gewalt ausserhalb der erlaubten Trainingsübungen sind untersagt.
            </p>
            <p className={css.legal_text}>
              Bei gesundheitlichen Bedenken ist die Teilnahme an den
              betreffenden Übungen zu unterlassen und die Trainingsleitung über
              notwendige Einschränkungen zu informieren. Bei Bedarf ist
              vorgängig medizinischer Rat einzuholen. Weitere Regeln findest du
              in unserer{" "}
              <Link className={css.legal_link} href="/hausordnung">
                Hausordnung
              </Link>
              .
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>12. Haftung</h2>
            <p className={css.legal_text}>
              MMA ist eine Kontaktsportart mit sporttypischen
              Verletzungsrisiken. Der Verein und die Trainingsleitung haben die
              ihnen obliegenden Sorgfalts- und Sicherheitspflichten einzuhalten.
              Die Teilnehmenden sind verpflichtet, die Sicherheitsregeln zu
              beachten und keine vermeidbaren Risiken für andere zu schaffen.
            </p>
            <p className={css.legal_text}>
              Die Haftung des Vereins, seiner Organe, Hilfspersonen und der
              Teilnehmenden richtet sich nach den anwendbaren gesetzlichen
              Bestimmungen, insbesondere Art. 41 und 97 ff. OR. Es erfolgt kein
              pauschaler Haftungsausschluss. Die Haftung für Absicht und grobe
              Fahrlässigkeit sowie zwingende Haftungsansprüche bleiben
              unberührt. Dies gilt auch für Schäden an persönlichen
              Gegenständen.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>13. Versicherung</h2>
            <p className={css.legal_text}>
              Die Teilnehmenden sorgen selbst für einen ausreichenden Kranken-
              und Unfallversicherungsschutz und prüfen, ob die ausgeübten
              Trainings- und gegebenenfalls Wettkampfformen versichert sind.
              Eine Privathaftpflichtversicherung wird empfohlen. Die
              gesetzlichen Pflichten und die Haftung des Vereins bleiben hiervon
              unberührt.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              14. Zahlungsverzug und Ausschluss
            </h2>
            <p className={css.legal_text}>
              Bei ausstehenden fälligen Zahlungen kann der Verein nach
              schriftlicher Mahnung und erfolglosem Ablauf einer angemessenen
              Nachfrist den Trainingszugang verhältnismässig vorübergehend
              einschränken, soweit dies rechtlich und vertraglich zulässig ist.
              Besteht der Rückstand nach zwei Monaten ab Fälligkeit weiterhin,
              kann das zuständige Vereinsorgan ein Ausschlussverfahren nach
              Massgabe der Statuten einleiten. Ein automatischer Ausschluss
              findet nicht statt.
            </p>
            <p className={css.legal_text}>
              Bei erheblichen Sicherheits- oder Verhaltensverstössen kann die
              Trainingsleitung zur unmittelbaren Gefahrenabwehr die Teilnahme am
              Training untersagen. Ein Ausschluss aus dem Verein erfolgt
              ausschliesslich nach den Statuten und den anwendbaren gesetzlichen
              Bestimmungen. Vor einem Ausschluss wird dem Mitglied Gelegenheit
              zur Stellungnahme gegeben. Der Entscheid wird mitgeteilt.
              Gesetzliche Anfechtungsrechte, insbesondere Art. 75 ZGB, bleiben
              vorbehalten. Offene Forderungen und allfällige Rückerstattungen
              werden separat nach den anwendbaren Regeln abgerechnet.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              15. Trainingsangebot und Änderungen
            </h2>
            <p className={css.legal_text}>
              Organisatorisch notwendige Änderungen des Trainingsplans werden
              möglichst frühzeitig bekannt gegeben. Wesentliche Einschränkungen
              vereinbarter Leistungen werden angemessen berücksichtigt.
              Gesetzliche Ansprüche auf Anpassung, Rückerstattung oder
              Beendigung bleiben bestehen. Änderungen dieser AGB gelten für neue
              Verträge; für bestehende Verträge gelten sie nur bei wirksamer
              Vereinbarung oder aufgrund einer gesetzlichen Grundlage.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>16. Datenschutz</h2>
            <p className={css.legal_text}>
              Personendaten werden nach dem anwendbaren schweizerischen
              Datenschutzrecht bearbeitet. Informationen zur Bearbeitung von
              Daten über die Website findest du in unserer{" "}
              <Link className={css.legal_link} href="/datenschutz">
                Datenschutzerklärung
              </Link>
              . Informationen zur Datenbearbeitung im Rahmen der Mitgliedschaft
              werden bei der Aufnahme bereitgestellt. Gesundheitsdaten werden
              nur im erforderlichen Umfang bearbeitet und besonders geschützt.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              17. Anwendbares Recht und Gerichtsstand
            </h2>
            <p className={css.legal_text}>
              Es gilt schweizerisches Recht, unter Vorbehalt zwingender
              gesetzlicher Vorschriften. Der Gerichtsstand richtet sich nach den
              gesetzlichen Bestimmungen. Zwingende und teilzwingende
              Gerichtsstände, insbesondere bei anwendbaren Konsumentenverträgen
              nach Art. 32 und 35 ZPO, bleiben vorbehalten.
            </p>
          </section>

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>18. Kontakt</h2>
            <p className={css.legal_text}>
              Bei Fragen zu Mitgliedschaft, Abonnement, Kündigung oder
              Rückerstattung kannst du dich an den Verein wenden:{" "}
              <a className={css.legal_link} href={`mailto:${email}`}>
                {email}
              </a>
              . Weitere Angaben findest du im{" "}
              <Link className={css.legal_link} href="/impressum">
                Impressum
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
