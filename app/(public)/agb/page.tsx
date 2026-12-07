import type { Metadata } from "next";
import Link from "next/link";
import css from "@/components/Legal/Legal.module.css";

export const metadata: Metadata = {
  title: "Statuten",
  description: "Statuten des Vereins STRIKEBULL MMA CLUB in Chur.",
  alternates: { canonical: "/agb" },
  robots: { index: false, follow: true },
};

// Entwurf: Erst nach gültigem Beschluss der Vereinsversammlung veröffentlichen.
// Danach Beschlussdatum im Hinweis ergänzen und robots.index auf true setzen.
const articles = [
  {
    "title": "ART. 1 NAME UND SITZ",
    "paragraphs": [
      "Unter dem Namen STRIKEBULL MMA CLUB besteht ein Verein im Sinne von Art. 60 ff. ZGB.",
      "Der Verein ist parteipolitisch und konfessionell neutral.",
      "Der Sitz des Vereins befindet sich in Chur (GR)."
    ]
  },
  {
    "title": "ART. 2 ZWECK",
    "paragraphs": [
      "Der Verein bezweckt:",
      "Die Förderung und Verbreitung von Mixed Martial Arts (MMA) sowie verwandten Kampfsportdisziplinen (wie Boxen, Kickboxen, Grappling und Ringen) als Breitensport sowie als Leistungssport in Graubünden und Umgebung.",
      "Die Bereitstellung einer professionellen und sicheren Trainingsumgebung für die Athletinnen und Athleten mit optimalen Ausbildungs-, Wettkampf- und Fördermöglichkeiten.",
      "Die Unterstützung der physischen, psychischen und sozialen Entwicklung von Mitgliedern und insbesondere jungen Athleten unter Berücksichtigung pädagogischer und sportwissenschaftlicher Erkenntnisse.",
      "Die Wahrung und Vermittlung ethischer Werte, Disziplin, Respekt und die Prinzipien des Fairplay innerhalb und ausserhalb der sportlichen Gemeinschaft."
    ]
  },
  {
    "title": "ART. 3 ETHIK UND ANTIDOPING",
    "paragraphs": [
      "Der Verein setzt sich für einen gesunden, respektvollen, fairen und erfolgreichen Sport ein. Er anerkennt die aktuelle Ethik-Charta von Swiss Olympic (9-Prinzipien, vgl. https://www.swissolympic.ch/verbaende/werte-ethik/ethik-charta.html) und macht deren Prinzipien bei seinen Mitgliedern bekannt.",
      "Der Verein unterstellt sich dem Doping-Statut von Swiss Olympic. Die entsprechenden Bestimmungen sind namentlich für seine Organe, Mitarbeitenden, Mitglieder, Athleten, Coaches und Funktionäre anwendbar.",
      "Mutmassliche Verstösse werden im Rahmen ihrer Zuständigkeit von Swiss Sport Integrity (SSI) untersucht."
    ]
  },
  {
    "title": "ART. 4 MITGLIEDERKATEGORIEN",
    "paragraphs": [
      "Der Verein umfasst folgende Mitgliederkategorien:",
      "Aktivmitglieder mit Stimmrecht: Personen (Vorstand Trainer:innen, verdiente Mitglieder), welche sich in der operativen/strategischen Führung des Vereins engagieren (unter Vorbehalt von Art.8.4).",
      "Aktivmitglieder ohne Stimmrecht: Personen (Athleten:innen, Kämpfer:innen, Trainingsteilnehmer:innen), welche aktiv am Trainingsbetrieb und/oder am Vereinsleben teilnehmen.",
      "Passivmitglieder: Personen, welche den Verein finanziell oder ideell unterstützen, jedoch nicht aktiv trainieren."
    ]
  },
  {
    "title": "ART. 5 VEREINSEINTRITT UND-AUSTRITT",
    "paragraphs": [
      "Über den Eintritt von aktiven Mitgliedern und Kämpfern entscheidet der Vorstand.",
      "Der ordentliche Austritt aus dem Verein ist dem Vorstand schriftlich mitzuteilen. Er ist jeweils auf Ende Juni oder Ende Dezember möglich (1. Semester: Januar - Juni; 2. Semester: Juli - Dezember).",
      "Das zwingende gesetzliche Austrittsrecht nach Art. 70 Abs. 2 ZGB und ein Austritt aus wichtigem Grund bleiben vorbehalten.",
      "Bei einem Austritt während des laufenden Semesters wird der Mitgliederbeitrag für das gesamte Semester geschuldet. Massgebend sind die nach Art. 13 vereinbarten und geschuldeten Beiträge; zwingende gesetzliche Ansprüche und Austrittsrechte bleiben vorbehalten."
    ]
  },
  {
    "title": "ART. 6 AUSSCHLUSS",
    "paragraphs": [
      "Ein Mitglied kann jederzeit durch den Vorstand ohne Angabe von Gründen ausgeschlossen werden.",
      "Ein Ausschluss erfolgt insbesondere bei:",
      "Grob unsportlichem Verhalten oder unzulässiger Gewaltanwendung ausserhalb des Gyms (z.B. Strassenkämpfe).",
      "Vorsätzlicher Verletzung der Statuten, des in Art. 3 erwähnten Doping-Statuts oder der Ethik-Charta von Swiss Olympic sowie bei Nichtbezahlung der Beiträge.",
      "Das gesetzliche Anfechtungsrecht wegen Verletzung des Gesetzes oder der Statuten nach Art. 75 ZGB bleibt unter Beachtung von Art. 72 ZGB vorbehalten."
    ]
  },
  {
    "title": "ART. 7 VERSICHERUNG UND HAFTUNG",
    "paragraphs": [
      "Die Athletinnen und Athleten (Kämpfer) sind für ihren Versicherungsschutz (Unfall- und Haftpflichtversicherung) selber verantwortlich.",
      "Die Teilnahme am Training, Sparring und an Wettkämpfen ist mit sporttypischen Risiken verbunden. Der Verein haftet für Verletzungen, Sachschäden und Diebstähle nach den gesetzlichen Bestimmungen. Ein Haftungsausschluss gilt nur im gesetzlich zulässigen Umfang; insbesondere bleiben die Haftung für Vorsatz und grobe Fahrlässigkeit sowie zwingende Haftungsvorschriften unberührt."
    ]
  },
  {
    "title": "ART. 8 DIE VEREINSVERSAMMLUNG (VV)",
    "paragraphs": [
      "1. Vereinsversammlung (VV) und Anträge: Das oberste Organ des Vereins ist die Vereinsversammlung (VV). Die ordentliche VV findet jährlich, in der Regel im Frühjahr statt. Die Einladung erfolgt mindestens 21 Tage im Voraus schriftlich oder per E-Mail unter Angabe der Traktanden. Anträge von Mitgliedern zu den Traktanden müssen mindestens 10 Tage vor der Versammlung schriftlich und begründet beim Vorstand eingereicht werden. Nachträgliche Anträge sowie Anträge auf Abänderung der Traktandenliste oder die Behandlung nicht traktandierter Geschäfte an der VV sind ausgeschlossen. Fristgerecht eingereichte Anträge sind den Mitgliedern vor der Versammlung mitzuteilen und gehörig anzukündigen.",
      "2. Ausserordentliche Vereinsversammlung (a.o. VV): Eine ausserordentliche Vereinsversammlung wird auf Beschluss des Vorstandes oder auf schriftliches, begründetes Begehren von mindestens einem Fünftel (1/5) der Aktivmitglieder mit Stimmrecht oder von mindestens einem Fünftel sämtlicher Vereinsmitglieder (Art. 64 Abs. 3 ZGB) einberufen. An einer a.o. VV können ausschliesslich diejenigen Geschäfte behandelt und beschlossen werden, die in der Einladung gehörig angekündigt wurden; bei einem Mitgliederbegehren sind dessen Gegenstände aufzunehmen.",
      "3. Wahl und Amtsdauer des Vorstands: Die Mitglieder des Vorstands ( einschliesslich des Präsidenten ) werden von der VV für eine Amtszeit von vier Jahren gewählt. Eine Wiederwahl ist unbegrenzt zulässig. Die Amtszeit endet erst mit der rechtsgültigen Wahl eines Nachfolgers. Der Vorstand bleibt bis zu diesem Zeitpunkt vollumfänglich im Amt. Die vorzeitige Abberufung eines Vorstandsmitglieds durch die VV ist nur aus wichtigen Gründen zulässig (gemäss Art. 65 Abs. 2 und 3 ZGB).",
      "4. Stimmberechtigung: Stimm- und wahlberechtigt sind ausschliesslich Aktivmitglieder mit Stimmrecht ab dem vollendeten 18. Altersjahr (Volljährigkeit), sofern sie dem Verein seit mindestens 12 Monaten ununterbrochen angehören und alle fälligen Mitgliederbeiträge vollständig bezahlt haben. Aktivmitglieder ohne Stimmrecht, minderjährige Mitglieder sowie Passivmitglieder haben eine beratende Stimme, jedoch kein Stimm- und Wahlrecht.",
      "5. Beschlussfassung: Die VV fasst ihre Beschlüsse mit dem einfachen Mehr der abgegebenen Stimmen, sofern das Gesetz oder diese Statuten nichts anderes vorschreiben. Für Statutenänderungen ist eine Zwei-Drittel-Mehrheit (2/3) der anwesenden stimmberechtigten Mitglieder erforderlich. Für die vorzeitige Abberufung eines Vorstandsmitglieds ist eine Zwei-Drittel-Mehrheit (2/3) der anwesenden stimmberechtigten Mitglieder des Vereins erforderlich (vorbehaltlich des zwingenden Abberufungsrechts gemäss Art. 65 Abs. 3 ZGB).",
      "6. Ausstand: Bei Rechtsgeschäften und Rechtsstreitigkeiten im Sinne von Art. 68 ZGB gilt der gesetzliche Stimmrechtsausschluss.",
      "7. Aufsicht: Die VV beaufsichtigt die Vereinsorgane und entscheidet über die ihr nach Gesetz oder Statuten vorbehaltenen Geschäfte. Die gesetzliche Abberufungsbefugnis bleibt gewahrt."
    ]
  },
  {
    "title": "ART. 9 DER VORSTAND (VS)",
    "paragraphs": [
      "Der Vorstand führt die laufenden Geschäfte, bestimmt den Cheftrainer (Headcoach), kann sportliche Kommissionen (wie das Trainer-Komitee) einsetzen und vertritt den Verein gegen aussen.",
      "Trainer - Komitee: Der Vorstand setzt ein ständiges oder temporäres Fachorgan names “Trainer - Komitee” ein, welches sich aus dem Cheftrainer (Headcoach) und weiteren vom Vorstand ernannten Trainern:innen zusammensetzt.",
      "Er besteht aus mindestens drei Mitgliedern: Präsident/in, Vizepräsident/in, Kassier/in (Finanzen).",
      "Der Vorstand ist befugt, über alle Ausgaben zu entscheiden, die im Rahmen des genehmigten Budgets liegen, sowie über ausserordentliche Ausgaben bis zu einem Betrag von CHF 5'000.",
      "Der Vorstand führt die Buchhaltung nach Art. 69a ZGB. Soweit eine gesetzliche Handelsregisterpflicht besteht, sind insbesondere die Vorschriften über Mitgliederverzeichnis und Vertretung nach Art. 61a und 69 ZGB einzuhalten."
    ]
  },
  {
    "title": "ART. 10 REVISIONSSTELLE",
    "paragraphs": [
      "Die VV wählt jährlich einen Rechnungsrevisor, welcher nicht dem Vorstand angehören darf. Der Revisor prüft die Jahresrechnung und den Kassenbericht des Kassiers und stellt der VV schriftlich Antrag auf Decharge-Erteilung (Entlastung) des Vorstands.",
      "Eine gesetzlich vorgeschriebene Revision nach Art. 69b ZGB bleibt vorbehalten."
    ]
  },
  {
    "title": "ART. 11 ZEICHNUNGSBERECHTIGUNG",
    "paragraphs": [
      "Der/die Präsident/in besitzt das Recht zur Einzelunterschrift und zeichnet für den Verein rechtsverbindlich.",
      "Im Falle seiner/ihrer Verhinderung zeichnet der/die Vizepräsident/in kollektiv zu zweien mit dem/der Kassierer/in.",
      "Für die laufende Kasse und das Bankkontokorrent des Vereins hat  Kassier/in Einzelunterschrift."
    ]
  },
  {
    "title": "ART. 12 VEREINSJAHR",
    "paragraphs": [
      "Das Vereinsjahr entspricht dem Kalenderjahr und dauert vom 1. Januar bis zum 31. Dezember."
    ]
  },
  {
    "title": "ART. 13 EINNAHMEN",
    "paragraphs": [
      "Die Einnahmen des Vereins setzen sich vor allem zusammen aus:",
      "Mitglieder-, Trainings- und Semesterbeiträgen. Die Jahresmitgliedschaft für Aktivmitglieder (Erwachsene) beträgt 450.- CHF, eine Halbjahresmitgliedschaft 250.- CHF, eine Monatsmitgliedschaft 60.- CHF. Einzeltrainings kosten 15 CHF pro Trainingseinheit, Studenten, Schüler und Lehrlinge erhalten 50.- Rabatt auf das Jahresabonnement (400.- CHF). Schnuppertrainings sind gratis.",
      "Einnahmen aus der Organisation von Kampfsport-Veranstaltungen, Galas, Seminaren und Interclub-Sparrings.",
      "Sponsorenbeiträgen, Gönnergeldern und Spenden.",
      "Öffentlichen Fördergeldern."
    ]
  },
  {
    "title": "ART. 14 AUSGABEN",
    "paragraphs": [
      "Die Finanzen werden insbesondere verwendet für:",
      "Miete für den Trainingsbetrieb und Unterhalt der Trainingsinfrastruktur.",
      "Personalkosten und Entschädigungen für Trainer und Instruktoren.",
      "Anschaffung von Teamausrüstung und Lizenzen für Kämpfer bei Verbänden.",
      "Veranstaltungen des Vereins."
    ]
  },
  {
    "title": "ART. 15 HAFTUNG",
    "paragraphs": [
      "Für die Verbindlichkeiten des Vereins haftet ausschliesslich das Vereinsvermögen (Art. 75a ZGB). Eine persönliche Haftung allein aufgrund der Mitgliedschaft oder Vorstandsfunktion besteht nicht. Die gesetzliche persönliche Verantwortlichkeit für eigenes schuldhaftes Handeln, insbesondere nach Art. 55 Abs. 3 ZGB, bleibt vorbehalten."
    ]
  },
  {
    "title": "ART. 16 AUFLÖSUNG DES VEREINS",
    "paragraphs": [
      "Die Auflösung des Vereins kann nur an einer zu diesem Zweck einberufenen ausserordentlichen VV mit einer Mehrheit von 3/4 der Stimmen aller anwesenden stimmberechtigten Mitglieder beschlossen werden.",
      "Bei einer Auflösung fällt das verbleibende Vermögen an eine steuerbefreite juristische Person in der Schweiz mit ähnlichem Zweck.",
      "Die gesetzlichen Auflösungsgründe nach Art. 77 und 78 ZGB bleiben vorbehalten."
    ]
  }
];

export default function StatutenPage() {
  return (
    <article className={css.legal_section} aria-labelledby="statuten-title">
      <div className={`container ${css.legal_container}`}>
        <header className={css.legal_heading}>
          <p className={css.legal_label}>RECHTLICHE INFORMATIONEN</p>
          <h1 className={css.legal_title} id="statuten-title">Statuten</h1>
        </header>
        <div className={css.legal_content}>
          <section className={css.legal_block}>
            <h2 className={css.legal_subtitle}>STRIKEBULL MMA CLUB</h2>
            <p className={css.legal_text}>Entwurf einer Teilrevision der am 9. Oktober 2026 beschlossenen Statuten. Inkrafttreten erst nach gültigem Beschluss der Vereinsversammlung.</p>
          </section>
          {articles.map(({ title, paragraphs }) => (
            <section className={css.legal_block} key={title}>
              <h2 className={css.legal_subtitle}>{title}</h2>
              {paragraphs.map((paragraph, index) => (
                <p className={css.legal_text} key={index}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        <Link className={css.legal_back} href="/">ZURÜCK ZUR STARTSEITE</Link>
      </div>
    </article>
  );
}
