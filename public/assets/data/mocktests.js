// Original mock tests in the format of telc Deutsch B1 "Sprachbausteine".
// These are NOT real exam items – they are written for practice and follow the official task format:
//   Teil 1: a letter/e-mail with gaps 21–30, choose a, b or c (mostly grammar)
//   Teil 2: a text with gaps 31–40 and a box of 15 words; each word fits only once, 5 are not needed
// In the text, {21} marks a gap. "g" links a gap to a grammar lesson id.
export const MOCKTESTS = [
  {
    id: "test1",
    title: "Modelltest 1",
    teil1: {
      title: "Teil 1 – E-Mail an eine Freundin",
      text: `Liebe Maria,

vielen Dank für deine E-Mail! Ich habe mich sehr {21} gefreut. Entschuldige, {22} ich erst heute antworte, aber die letzten Wochen waren sehr stressig. Wir sind nämlich umgezogen! Die neue Wohnung ist viel größer {23} die alte und hat sogar einen Balkon.

Leider gibt es noch viel zu tun: Die Küche muss noch {24} werden, und im Wohnzimmer stehen überall Kartons. Gestern hat mir mein Nachbar geholfen, die Lampen {25}. Er ist sehr nett und hat zwei Kinder, {26} oft mit meinem Sohn im Hof spielen.

Nächsten Samstag machen wir eine kleine Einweihungsparty. Hast du Lust, {27}? Du kannst auch gern deinen Freund mitbringen. {28} ihr mit dem Auto kommt, könnt ihr direkt vor dem Haus parken. Sag mir bitte bis Mittwoch Bescheid, {29} du kommen kannst. Ich freue mich schon sehr {30} dich!

Viele Grüße
Lena`,
      gaps: [
        { n: 21, o: ["darüber", "darauf", "dafür"], a: 0, why: "sich freuen über + Akk. = be happy about something that already happened (the e-mail) → darüber.", g: "verbpraep" },
        { n: 22, o: ["weil", "dass", "wenn"], a: 1, why: "Entschuldige, dass … – the dass-clause says what you apologise for.", g: "nebensatz" },
        { n: 23, o: ["wie", "als", "dann"], a: 1, why: "Komparativ (größer) + als.", g: "komparativ" },
        { n: 24, o: ["renoviert", "renovieren", "renovierte"], a: 0, why: "Passiv with modal verb: muss + Partizip II + werden.", g: "passiv" },
        { n: 25, o: ["aufhängen", "aufzuhängen", "aufgehängt"], a: 1, why: "helfen, etwas zu tun → zu-infinitive; with a separable verb zu goes in the middle: aufzuhängen.", g: "infzu" },
        { n: 26, o: ["die", "denen", "deren"], a: 0, why: "Relative pronoun for „zwei Kinder“ (plural) as the subject of the clause → Nominativ Plural: die.", g: "relativ" },
        { n: 27, o: ["kommen", "zu kommen", "gekommen"], a: 1, why: "Lust haben + zu-infinitive.", g: "infzu" },
        { n: 28, o: ["Als", "Falls", "Ob"], a: 1, why: "Condition (in case) → falls. Als is only for one event in the past.", g: "nebensatz" },
        { n: 29, o: ["ob", "dass", "wann"], a: 0, why: "Bescheid sagen, ob … – a yes/no question (can you come or not?) → ob.", g: "indirekt" },
        { n: 30, o: ["über", "für", "auf"], a: 2, why: "sich freuen auf + Akk. = look forward to (future).", g: "verbpraep" },
      ],
    },
    teil2: {
      title: "Teil 2 – Information der Volkshochschule",
      words: ["allerdings", "auf", "bezahlt", "Ermäßigung", "mit", "nach", "ob", "seit", "um", "vorher", "von", "weil", "wenn", "zu", "zur"],
      text: `Liebe Kursteilnehmerinnen und Kursteilnehmer,

ab dem 1. November bieten wir an unserer Volkshochschule neue Abendkurse {31} Niveau B1 an. Die Kurse finden zweimal pro Woche statt, jeweils am Dienstag und Donnerstag {32} 18 bis 20 Uhr. {33} Sie sich anmelden möchten, kommen Sie bitte persönlich in unser Büro oder füllen Sie das Formular auf unserer Website aus.

Die Kursgebühr beträgt 240 Euro und muss vor Kursbeginn {34} werden. Für Studierende und Arbeitsuchende gibt es eine {35}. Bitte bringen Sie dafür zum ersten Termin einen Nachweis {36}.

Am Ende des Kurses haben Sie die Möglichkeit, die telc-Prüfung bei uns {37} machen. Die Prüfungsgebühr ist {38} nicht in der Kursgebühr enthalten. Wenn Sie nicht sicher sind, welcher Kurs für Sie der richtige ist, können Sie {39} einen kostenlosen Einstufungstest machen. Bei Fragen stehen wir Ihnen gern {40} Verfügung.

Ihr VHS-Team`,
      gaps: [
        { n: 31, a: "auf", why: "Kurse auf Niveau B1 – fixed expression (auf einem Niveau)." },
        { n: 32, a: "von", why: "von … bis … for a time span." },
        { n: 33, a: "wenn", why: "Condition: Wenn Sie sich anmelden möchten, … (verb at the end).", g: "nebensatz" },
        { n: 34, a: "bezahlt", why: "Passiv with modal verb: muss … bezahlt werden.", g: "passiv" },
        { n: 35, a: "Ermäßigung", why: "eine Ermäßigung = a reduced price; the article eine needs a feminine noun." },
        { n: 36, a: "mit", why: "mitbringen is a separable verb: Bitte bringen Sie … mit." },
        { n: 37, a: "zu", why: "die Möglichkeit haben, etwas zu machen → zu-infinitive.", g: "infzu" },
        { n: 38, a: "allerdings", why: "allerdings = however; it limits the positive information before." },
        { n: 39, a: "vorher", why: "vorher = before (the course starts)." },
        { n: 40, a: "zur", why: "Fixed phrase: jemandem zur Verfügung stehen." },
      ],
    },
  },

  {
    id: "test2",
    title: "Modelltest 2",
    teil1: {
      title: "Teil 1 – Beschwerde an einen Online-Shop",
      text: `Sehr geehrte Damen und Herren,

am 3. Mai habe ich in Ihrem Online-Shop eine Kaffeemaschine bestellt. Leider bin ich mit Ihrem Service gar nicht zufrieden. Die Lieferung sollte innerhalb {21} drei Tagen kommen, aber ich habe zwei Wochen {22} gewartet. Als das Paket endlich ankam, habe ich sofort gesehen, {23} die Maschine beschädigt war.

Ich habe {24} bei Ihrer Hotline angerufen, aber niemand konnte mir helfen. Die Mitarbeiterin, mit {25} ich gesprochen habe, war außerdem sehr unfreundlich. {26} ich schon viele Produkte bei Ihnen gekauft habe, bin ich jetzt sehr enttäuscht.

Ich bitte Sie, mir entweder eine neue Maschine zu schicken {27} mir das Geld zurückzuzahlen. Die kaputte Maschine {28} ich Ihnen gern zurück, wenn Sie mir ein Rücksendeetikett schicken. Ich erwarte Ihre Antwort {29} Ende der Woche.

Mit {30} Grüßen
Peter Schmidt`,
      gaps: [
        { n: 21, o: ["von", "vor", "seit"], a: 0, why: "innerhalb von + Dativ (when no article follows: innerhalb von drei Tagen).", g: "genitiv" },
        { n: 22, o: ["darauf", "dafür", "davon"], a: 0, why: "warten auf + Akk. → darauf.", g: "verbpraep" },
        { n: 23, o: ["ob", "dass", "was"], a: 1, why: "sehen, dass … – the clause states a fact.", g: "nebensatz" },
        { n: 24, o: ["deshalb", "obwohl", "weil"], a: 0, why: "Consequence of the damage; deshalb stands in the middle field here, the verb stays in position 2.", g: "konnektor" },
        { n: 25, o: ["die", "der", "dem"], a: 1, why: "die Mitarbeiterin (feminine), mit + Dativ → der.", g: "relativ" },
        { n: 26, o: ["Obwohl", "Weil", "Trotzdem"], a: 0, why: "Contrast (I'm a loyal customer, yet disappointed) + verb at the end → obwohl.", g: "nebensatz" },
        { n: 27, o: ["und", "oder", "aber"], a: 1, why: "entweder … oder.", g: "zweiteilig" },
        { n: 28, o: ["schicke", "schickt", "geschickt"], a: 0, why: "Subject ich → schicke (… zurück).", g: "satzbau" },
        { n: 29, o: ["bis", "seit", "um"], a: 0, why: "bis Ende der Woche = by the end of the week." },
        { n: 30, o: ["freundlich", "freundlichen", "freundlicher"], a: 1, why: "Mit freundlichen Grüßen – Dativ Plural without article → -en.", g: "adjektiv" },
      ],
    },
    teil2: {
      title: "Teil 2 – Rundschreiben in der Firma",
      words: ["auf", "bevor", "bis", "dass", "denn", "gekocht", "lange", "lassen", "rechtzeitig", "statt", "trotz", "über", "wegen", "wie", "worden"],
      text: `Liebe Kolleginnen und Kollegen,

am Freitag, dem 14. Juni, findet in unserer Firma zum ersten Mal ein Gesundheitstag {31}. Wir möchten Ihnen zeigen, {32} einfach es ist, auch im Büro etwas für die Gesundheit zu tun. Den ganzen Tag gibt es Vorträge {33} Themen wie Ernährung, Bewegung und Stress. In der Kantine wird an diesem Tag besonders gesund {34}. Außerdem können Sie kostenlos Ihren Blutdruck messen {35}.

Für die Kurse am Nachmittag müssen Sie sich {36} anmelden, da die Zahl der Plätze begrenzt ist. Die Anmeldung ist {37} Mittwoch möglich. Bitte sprechen Sie mit Ihrer Abteilungsleitung, {38} Sie an den Kursen teilnehmen.

Wir hoffen, {39} viele von Ihnen mitmachen, und freuen uns {40} Ihre Teilnahme.

Ihre Personalabteilung`,
      gaps: [
        { n: 31, a: "statt", why: "stattfinden is separable: … findet … statt." },
        { n: 32, a: "wie", why: "zeigen, wie einfach es ist = show how easy it is (indirect question).", g: "indirekt" },
        { n: 33, a: "über", why: "ein Vortrag über + Akk. = a talk about." },
        { n: 34, a: "gekocht", why: "Impersonal passive: Es wird gesund gekocht.", g: "passiv" },
        { n: 35, a: "lassen", why: "etwas messen lassen = have something measured (by someone else).", g: "lassen" },
        { n: 36, a: "rechtzeitig", why: "rechtzeitig = in good time; places are limited." },
        { n: 37, a: "bis", why: "bis Mittwoch = until/by Wednesday." },
        { n: 38, a: "bevor", why: "Talk to your manager before you take part → bevor + verb at the end.", g: "temporal" },
        { n: 39, a: "dass", why: "hoffen, dass …", g: "nebensatz" },
        { n: 40, a: "auf", why: "sich freuen auf + Akk. (the participation is in the future).", g: "verbpraep" },
      ],
    },
  },

  {
    id: "test3",
    title: "Modelltest 3",
    teil1: {
      title: "Teil 1 – E-Mail an einen Freund",
      text: `Lieber Daniel,

wie geht es dir? Ich habe lange nichts von dir gehört. Bei mir gibt es tolle Neuigkeiten: Ich habe eine neue Stelle gefunden! Seit dem 1. März arbeite ich {21} Mechaniker in einer großen Autowerkstatt. Die Arbeit macht mir viel Spaß, {22} ich muss jeden Tag sehr früh aufstehen. Meine Kollegen sind alle sehr nett und haben mir {23} Anfang an geholfen. Mein Chef hat gesagt, dass ich nach einem Jahr eine Weiterbildung machen {24}. Darauf freue ich mich sehr.

Das Einzige, {25} mir nicht so gut gefällt, ist der lange Arbeitsweg. Ich fahre jeden Tag 45 Minuten mit dem Bus. Deshalb überlege ich, {26} ich mir ein Fahrrad kaufen soll. {27} du mir vielleicht einen Tipp geben? Du kennst dich doch gut mit Fahrrädern aus.

Wenn ich mehr Zeit {28}, würde ich dich gern bald besuchen. Vielleicht klappt es im Sommer. Schreib mir doch mal, wie es {29} geht und was du gerade machst! Ich warte {30} deine Antwort.

Liebe Grüße
Marco`,
      gaps: [
        { n: 21, o: ["als", "wie", "für"], a: 0, why: "arbeiten als + job title." },
        { n: 22, o: ["aber", "denn", "obwohl"], a: 0, why: "Contrast between two main clauses, verb in position 2 after it → aber (position 0).", g: "konnektor" },
        { n: 23, o: ["seit", "von", "ab"], a: 1, why: "Fixed phrase: von Anfang an." },
        { n: 24, o: ["darf", "dürfte", "durfte"], a: 0, why: "Permission now/in future → Präsens: darf.", g: "modal" },
        { n: 25, o: ["das", "was", "dass"], a: 1, why: "After das Einzige (like alles, etwas) the relative pronoun is was.", g: "relativ" },
        { n: 26, o: ["dass", "ob", "wenn"], a: 1, why: "überlegen, ob … = think about whether (yes/no).", g: "indirekt" },
        { n: 27, o: ["Kannst", "Kann", "Könnt"], a: 0, why: "Subject du → kannst.", g: "modal" },
        { n: 28, o: ["habe", "hätte", "hatte"], a: 1, why: "Unreal condition with würde in the main clause → Konjunktiv II: hätte.", g: "konj2" },
        { n: 29, o: ["dich", "dir", "du"], a: 1, why: "Es geht + Dativ: Wie geht es dir?" },
        { n: 30, o: ["auf", "für", "an"], a: 0, why: "warten auf + Akk.", g: "verbpraep" },
      ],
    },
    teil2: {
      title: "Teil 2 – Zeitungsartikel: Arbeiten im Homeoffice",
      words: ["aber", "an", "aus", "einteilen", "konzentrieren", "machen", "Nachteil", "nämlich", "ob", "obwohl", "seit", "sondern", "sonst", "Vorteil", "weil"],
      text: `Seit einigen Jahren arbeiten in Deutschland immer mehr Menschen von zu Hause {31}. Viele Arbeitnehmer finden das sehr praktisch. Sie brauchen {32} keine Zeit für den Weg zur Arbeit. Außerdem können sie sich ihre Arbeitszeit oft selbst {33}. Für Eltern ist das ein großer {34}, denn sie können Familie und Beruf besser miteinander verbinden.

Es gibt {35} auch Nachteile. Manche Menschen fühlen sich allein, {36} sie ihre Kollegen nur noch selten sehen. Andere haben Probleme, sich zu Hause zu {37}, weil die Kinder laut sind oder der Fernseher läuft.

Expertinnen und Experten empfehlen deshalb, einen festen Arbeitsplatz einzurichten und regelmäßig Pausen zu {38}. Wichtig ist auch, nach Feierabend den Computer auszuschalten. {39} liest man oft noch den ganzen Abend E-Mails. Viele Firmen bieten ihren Mitarbeitern inzwischen eine Mischung {40}: Sie arbeiten zwei oder drei Tage im Büro und den Rest der Woche zu Hause.`,
      gaps: [
        { n: 31, a: "aus", why: "von zu Hause aus arbeiten – fixed expression." },
        { n: 32, a: "nämlich", why: "nämlich gives the reason for the sentence before (= you see, because)." },
        { n: 33, a: "einteilen", why: "sich die Zeit einteilen = organise one's time; modal verb + infinitive at the end.", g: "modal" },
        { n: 34, a: "Vorteil", why: "The rest of the sentence is positive (Familie und Beruf besser verbinden) → Vorteil." },
        { n: 35, a: "aber", why: "aber in the middle field shows the contrast to the advantages before." },
        { n: 36, a: "weil", why: "Reason for feeling alone; verb at the end.", g: "nebensatz" },
        { n: 37, a: "konzentrieren", why: "sich konzentrieren (reflexive) – Probleme haben, sich zu konzentrieren.", g: "reflexiv" },
        { n: 38, a: "machen", why: "Pausen machen – fixed verb–noun combination." },
        { n: 39, a: "sonst", why: "sonst = otherwise; it takes position 1, so the verb (liest) follows directly.", g: "konnektor" },
        { n: 40, a: "an", why: "anbieten is separable: Firmen bieten … an." },
      ],
    },
  },

  {
    id: "test4",
    title: "Modelltest 4",
    teil1: {
      title: "Teil 1 – Brief an die Hausverwaltung",
      text: `Sehr geehrte Frau Becker,

ich wohne seit zwei Jahren in der Wohnung im dritten Stock {21} Hauses Lindenstraße 12. Leider muss ich Ihnen mitteilen, dass die Heizung in meinem Schlafzimmer seit einer Woche nicht mehr {22}. Ich habe den Hausmeister schon zweimal {23} Hilfe gebeten, aber bis jetzt ist nichts passiert. Da es nachts schon sehr kalt ist, kann ich in diesem Zimmer nicht mehr schlafen.

Außerdem habe ich {24}, dass das Fenster im Bad nicht richtig schließt. {25} es regnet, kommt Wasser in die Wohnung. Ich {26} Sie deshalb, so schnell wie möglich einen Handwerker zu schicken.

Ich bin von Montag bis Freitag ab 16 Uhr zu Hause. Wenn der Handwerker vormittags kommen möchte, kann er den Schlüssel {27} meiner Nachbarin, Frau Kaya, abholen. Ich hoffe, dass die Reparatur noch diese Woche erledigt werden {28}. Könnten Sie mir bitte kurz {29}, wann der Handwerker kommt? Für Ihre Hilfe {30} ich mich im Voraus.

Mit freundlichen Grüßen
Ahmed Hassan`,
      gaps: [
        { n: 21, o: ["des", "dem", "der"], a: 0, why: "Possession: the flat of the house → Genitiv, das Haus → des Hauses.", g: "genitiv" },
        { n: 22, o: ["funktioniert", "funktionieren", "funktionierte"], a: 0, why: "Subject die Heizung (singular), present tense, verb at the end of the dass-clause.", g: "nebensatz" },
        { n: 23, o: ["um", "für", "nach"], a: 0, why: "jemanden um etwas bitten.", g: "verbpraep" },
        { n: 24, o: ["bemerkt", "bemerken", "bemerkte"], a: 0, why: "Perfekt: habe … bemerkt (no ge- because of the prefix be-).", g: "perfekt" },
        { n: 25, o: ["Als", "Wenn", "Ob"], a: 1, why: "Every time it rains (repeated, present) → wenn.", g: "nebensatz" },
        { n: 26, o: ["bitte", "frage", "danke"], a: 0, why: "jemanden bitten, etwas zu tun.", g: "infzu" },
        { n: 27, o: ["bei", "mit", "zu"], a: 0, why: "etwas bei jemandem abholen = collect something at someone's place." },
        { n: 28, o: ["kann", "können", "konnte"], a: 0, why: "Passiv with modal verb in a dass-clause: … erledigt werden kann (subject die Reparatur).", g: "passiv" },
        { n: 29, o: ["Bescheid geben", "Bescheid gibt", "Bescheid gegeben"], a: 0, why: "Modal verb (könnten) + infinitive at the end.", g: "konj2" },
        { n: 30, o: ["bedanke", "danke", "freue"], a: 0, why: "sich bedanken für – the reflexive pronoun mich needs a reflexive verb.", g: "reflexiv" },
      ],
    },
    teil2: {
      title: "Teil 2 – Information: Neu in der Stadt",
      words: ["anmelden", "anrufen", "aufbewahren", "bucht", "finden", "gefunden", "mit", "mitbringen", "ob", "per", "seit", "später", "Strafe", "vom", "wenn"],
      text: `Wer nach Deutschland oder in eine andere Stadt zieht, muss sich innerhalb von zwei Wochen beim Bürgeramt {31}. Dafür braucht man einen Termin, den man am besten online {32}. Zur Anmeldung muss man seinen Pass oder Personalausweis und die Wohnungsgeberbestätigung {33}. Dieses Dokument bekommt man {34} Vermieter.

Die Anmeldung selbst ist kostenlos. Wer sich nicht rechtzeitig anmeldet, muss mit einer {35} rechnen. Nach der Anmeldung bekommt man eine Meldebescheinigung. Diese sollte man gut {36}, denn man braucht sie zum Beispiel, {37} man ein Bankkonto eröffnen möchte. Die Steuer-Identifikationsnummer wird automatisch {38} Post geschickt.

Wenn man {39} innerhalb der Stadt umzieht, muss man sich wieder ummelden. Weitere Informationen {40} Sie auf der Website Ihrer Stadt.`,
      gaps: [
        { n: 31, a: "anmelden", why: "sich anmelden = register (reflexive); modal verb muss → infinitive at the end.", g: "reflexiv" },
        { n: 32, a: "bucht", why: "Relative clause (den man …) → conjugated verb at the end: man bucht.", g: "relativ" },
        { n: 33, a: "mitbringen", why: "muss … mitbringen – modal verb + infinitive.", g: "modal" },
        { n: 34, a: "vom", why: "etwas von jemandem bekommen; von + dem = vom." },
        { n: 35, a: "Strafe", why: "mit einer Strafe rechnen = expect a fine; einer needs a feminine noun." },
        { n: 36, a: "aufbewahren", why: "etwas gut aufbewahren = keep something safe; sollte + infinitive.", g: "modal" },
        { n: 37, a: "wenn", why: "Condition/situation: wenn man ein Konto eröffnen möchte.", g: "nebensatz" },
        { n: 38, a: "per", why: "per Post = by post." },
        { n: 39, a: "später", why: "später = later (after the first registration)." },
        { n: 40, a: "finden", why: "Subject Sie → finden (Präsens)." },
      ],
    },
  },
];

export const mockById = Object.fromEntries(MOCKTESTS.map((t) => [t.id, t]));
