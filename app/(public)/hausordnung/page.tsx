import type { Metadata } from "next";
import Link from "next/link";

import { legalInfo } from "@/lib/data/legal";
import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Hausordnung",
  description:
    "Trainings-, Sicherheits- und Verhaltensregeln von Strikebull MMA in Chur.",
  alternates: { canonical: "/hausordnung" },
};

const rules = [
  {
    title: "1. Geltungsbereich",
    intro:
      "Diese Hausordnung gilt für alle Mitglieder, Teilnehmenden am Probetraining und Gäste von Strikebull MMA in den Trainingsräumen sowie bei Vereinsveranstaltungen. Sie ergänzt die Statuten und die AGB des Vereins.",
  },
  {
    title: "2. Respekt und Fairplay",
    items: [
      "Behandle alle Teilnehmenden und das Trainerteam respektvoll, unabhängig von Herkunft, Geschlecht, Religion, Alter oder Trainingsniveau.",
      "Beleidigungen, Diskriminierung, Belästigung, Drohungen und absichtliche Verletzungen werden nicht toleriert.",
      "Trainiere partnerschaftlich und passe deine Intensität an Erfahrung, körperliche Voraussetzungen und Grenzen deines Gegenübers an.",
      "Melde Grenzverletzungen oder gefährliches Verhalten dem Trainerteam oder dem Vereinsvorstand.",
    ],
  },
  {
    title: "3. Teilnahme und Trainingsablauf",
    items: [
      "Erscheine rechtzeitig zum Training und halte dich an die Anweisungen des Trainerteams.",
      "Bei verspätetem Erscheinen klärst du mit dem Trainerteam, ob und wie du ins Training einsteigen kannst.",
      "Nutze Trainingsflächen und Geräte nur entsprechend ihrer Bestimmung und den erteilten Anweisungen.",
      "Kontaktübungen und Sparring finden nur mit Freigabe und angemessener Aufsicht des Trainerteams statt.",
      "Für Minderjährige gelten die Alters- und Zustimmungsvoraussetzungen der AGB.",
    ],
  },
  {
    title: "4. Trainingskleidung und Schutzausrüstung",
    items: [
      "Trage saubere, geeignete Sportkleidung, beispielsweise Shorts und ein T-Shirt oder Rashguard.",
      "Betritt die Matten barfuss oder ausschliesslich mit ausdrücklich zugelassenem, sauberem Trainingsschuhwerk. Strassenschuhe sind auf den Matten nicht erlaubt.",
      "Entferne vor dem Training Schmuck, Uhren und andere Gegenstände, die Verletzungen verursachen können.",
      "Verwende geeignete Handschuhe, Zahnschutz und weitere Schutzausrüstung entsprechend der Übung und den Anweisungen des Trainerteams.",
      "Beim Sparring mit Schlag- oder Tritttechniken ist ein Zahnschutz erforderlich. Weitere Schutzausrüstung, insbesondere Schienbeinschoner, richtet sich nach der Trainingsform.",
      "Beschädigte oder ungeeignete Ausrüstung darf nicht verwendet werden.",
    ],
  },
  {
    title: "5. Sparring und Sicherheit",
    items: [
      "Sparring ist freiwillig. Die Beteiligten stimmen der Trainingsform und Intensität zu; die Vorgaben des Trainerteams sind einzuhalten.",
      "Ein Abklopfen (Tap-out), ein verbales Stoppsignal oder ein anderes erkennbares Abbruchsignal ist sofort zu respektieren. Die Technik ist unverzüglich zu lösen.",
      "Unterbrich die Übung sofort, wenn eine Person Schmerzen, eine Verletzung oder Überforderung signalisiert.",
      "Unkontrollierte Techniken, übermässige Härte und bewusst gefährdendes Verhalten sind untersagt.",
      "Techniken werden dem Trainingsniveau und den Sicherheitsvorgaben entsprechend ausgeführt. Das Trainerteam kann Übungen untersagen oder das Training jederzeit unterbrechen.",
    ],
  },
  {
    title: "6. Gesundheit und Verletzungen",
    items: [
      "Trainiere nur, wenn dein Gesundheitszustand eine sichere Teilnahme erlaubt. Teile dem Trainerteam relevante Einschränkungen mit, ohne unnötige Gesundheitsdaten offenzulegen.",
      "Bei ansteckenden Erkrankungen, insbesondere ansteckenden Hautinfektionen, darfst du nicht am Training teilnehmen, solange eine Ansteckungsgefahr besteht.",
      "Offene Wunden müssen sicher abgedeckt sein. Bei Blutungen ist das Training sofort zu unterbrechen.",
      "Melde Unfälle und Verletzungen unverzüglich dem Trainerteam. Bei Verdacht auf eine Gehirnerschütterung ist das Training sofort zu beenden; eine Rückkehr am selben Tag ist nicht erlaubt. Die weitere Teilnahme setzt eine angemessene medizinische Abklärung voraus.",
      "Bei einem medizinischen Notfall ist Erste Hilfe zu leisten, soweit dies sicher und zumutbar ist. Bei Bedarf ist der Rettungsdienst unter 144 zu alarmieren.",
    ],
  },
  {
    title: "7. Hygiene und Sauberkeit",
    items: [
      "Achte auf Körperhygiene sowie saubere Trainingskleidung und Ausrüstung.",
      "Halte Finger- und Zehennägel kurz und sauber.",
      "Reinige persönliche Schutzausrüstung regelmässig. Zahnschutz und andere persönliche Hygieneartikel dürfen nicht geteilt werden.",
      "Reinige gemeinsam genutzte Geräte nach den Vorgaben des Vereins und hinterlasse Trainingsflächen, Garderoben und Sanitärbereiche sauber.",
      "Essen und Glasbehälter sind auf den Trainingsflächen nicht erlaubt. Getränke sind in geeigneten verschliessbaren Behältern ausserhalb der Mattenfläche aufzubewahren.",
    ],
  },
  {
    title: "8. Umgang mit Räumen und Material",
    items: [
      "Behandle Räume, Matten und Trainingsgeräte sorgfältig und räume benutztes Material an den vorgesehenen Platz zurück.",
      "Melde Schäden, defekte Geräte und Gefahrenstellen unverzüglich dem Trainerteam.",
      "Halte Fluchtwege, Notausgänge und Zugänge zu Erste-Hilfe-Material jederzeit frei.",
      "Die Haftung für verursachte Schäden richtet sich nach den gesetzlichen Bestimmungen.",
    ],
  },
  {
    title: "9. Alkohol, Drogen und Rauchen",
    items: [
      "Die Teilnahme am Training unter dem Einfluss von Alkohol, Drogen oder anderen Substanzen, welche die sichere Teilnahme beeinträchtigen, ist untersagt.",
      "Rauchen und der Gebrauch von E-Zigaretten sind in den Trainings- und Vereinsräumen nicht gestattet.",
      "Das Trainerteam kann Personen, deren Zustand die Sicherheit beeinträchtigt, vom Training ausschliessen.",
    ],
  },
  {
    title: "10. Persönliche Gegenstände",
    intro:
      "Bewahre persönliche Gegenstände sicher auf und lasse Wertsachen möglichst zu Hause. Melde verlorene oder gefundene Gegenstände dem Trainerteam. Die Haftung des Vereins richtet sich nach dem anwendbaren schweizerischen Recht.",
  },
  {
    title: "11. Fotos, Videos und Privatsphäre",
    items: [
      "Foto- und Videoaufnahmen während des Trainings bedürfen der vorherigen Freigabe des Trainerteams und der Zustimmung erkennbar aufgenommener Personen, soweit keine andere rechtliche Grundlage besteht.",
      "Aufnahmen in Garderoben, Duschen und Toiletten sind untersagt.",
      "Veröffentliche Aufnahmen anderer Personen nicht ohne die erforderliche Zustimmung. Bei Minderjährigen sind deren Persönlichkeitsrechte und gegebenenfalls die Zustimmung der gesetzlichen Vertretung besonders zu beachten.",
      "Für Aufnahmen durch den Verein gelten die gesetzlichen Datenschutz- und Persönlichkeitsrechtsbestimmungen.",
    ],
  },
  {
    title: "12. Versicherung und Verantwortung",
    intro:
      "Alle Teilnehmenden sind dafür verantwortlich, über einen angemessenen Unfallversicherungsschutz zu verfügen und dessen Deckung für ihre sportliche Tätigkeit zu prüfen. Eine private Haftpflichtversicherung wird empfohlen. Die gesetzlichen Sorgfalts- und Haftungspflichten des Vereins und der Teilnehmenden bleiben unberührt.",
  },
  {
    title: "13. Verstösse gegen die Hausordnung",
    intro:
      "Bei Verstössen kann das Trainerteam eine Ermahnung aussprechen oder eine Person aus Sicherheitsgründen vom laufenden Training ausschliessen. Weitere Massnahmen richten sich nach der Schwere des Verstosses, den Statuten, den AGB und dem anwendbaren Recht.",
    items: [
      "Bei unmittelbarer Gefahr kann die Teilnahme sofort unterbrochen werden.",
      "Über längerfristige Massnahmen und einen allfälligen Vereinsausschluss entscheidet das nach den Statuten zuständige Organ unter Beachtung des vorgesehenen Verfahrens.",
      "Gesetzliche Rechte, insbesondere das Recht zur Anfechtung von Vereinsbeschlüssen nach Art. 75 ZGB, bleiben unberührt.",
    ],
  },
  {
    title: "14. Änderungen und ergänzende Bestimmungen",
    intro:
      "Der Verein kann diese Hausordnung bei Bedarf durch das zuständige Organ anpassen. Änderungen werden den Mitgliedern in geeigneter Weise bekannt gegeben. Zwingendes Recht, die Statuten und bestehende vertragliche Rechte bleiben vorbehalten.",
  },
];

export default function HausordnungPage() {
  return (
    <article className={css.legal_section} aria-labelledby="hausordnung-title">
      <div className={`container ${css.legal_container}`}>
        <header className={css.legal_heading}>
          <p className={css.legal_label}>RECHTLICHE INFORMATIONEN</p>
          <h1 className={css.legal_title} id="hausordnung-title">
            Hausordnung
          </h1>
        </header>

        <div className={css.legal_content}>
          {rules.map((rule) => (
            <section className={css.legal_block} key={rule.title}>
              <h2 className={css.legal_subtitle}>{rule.title}</h2>
              {rule.intro && <p className={css.legal_text}>{rule.intro}</p>}
              {rule.items && (
                <ul className={css.legal_list}>
                  {rule.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>
              15. Kontakt und weitere Informationen
            </h2>
            <p className={css.legal_text}>
              Bei Fragen oder Anliegen kannst du dich an das Trainerteam oder
              den Vereinsvorstand wenden.
            </p>
            <p className={css.legal_text}>
              E-Mail:{" "}
              <a className={css.legal_link} href={`mailto:${legalInfo.email}`}>
                {legalInfo.email}
              </a>
            </p>
            <p className={css.legal_text}>
              Ergänzende Informationen findest du in unseren{" "}
              <Link className={css.legal_link} href="/agb">
                AGB
              </Link>{" "}
              und in unserer{" "}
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
