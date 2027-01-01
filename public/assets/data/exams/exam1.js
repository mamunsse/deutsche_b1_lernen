// Complete mock exam 1 in the format of telc Deutsch B1.
// Every text here is original practice material – nothing is copied from telc or a publisher.
//
// key:  lv1 = heading letter · lv2 = option index · lv3 = advert letter or "x" · hv = true/false
// why:  explanation in English (why it is right, and why the tempting alternative is wrong)
// grammar: [lesson id, note]   vocab: [German, English]
export const EXAM_1 = {
  id: "exam1",
  title: "Prüfung 1",
  topics: "Stadtleben, Mobilität und Beruf",

  // ------------------------------------------------------------------ Leseverstehen
  lv1: {
    headings: {
      a: ["Bibliothek sucht freiwillige Helfer für das Wochenende", "Library seeks volunteers for the weekend"],
      b: ["Bücher und Spiele jetzt auch am Sonntag ausleihen", "Borrow books and games on Sundays too"],
      c: ["Weniger Autos vor der Grundschule", "Fewer cars outside the primary school"],
      d: ["Sicherer Schulweg: Eltern sollen Kinder mit dem Auto bringen", "Safe way to school: parents should bring children by car"],
      e: ["Reparieren statt wegwerfen: Treffen einmal im Monat", "Repair instead of throwing away: a meeting once a month"],
      f: ["Neues Geschäft verkauft gebrauchte Elektrogeräte", "New shop sells second-hand electrical appliances"],
      g: ["Kochkurs für Berufstätige startet im Herbst", "Cookery course for working people starts in autumn"],
      h: ["Kantine kocht mit Produkten aus der Region", "Canteen cooks with regional products"],
      i: ["Mehr Züge fahren in der Nacht", "More trains run at night"],
      j: ["Reisen im Schlafwagen wird teurer", "Travelling by sleeper car is getting more expensive"],
    },
    items: [
      {
        n: 1, key: "b",
        text: "Ab März öffnet die Stadtbibliothek am Markt auch sonntags von 13 bis 18 Uhr. Besucher können dann wie an anderen Tagen Romane, Filme und Brettspiele mitnehmen oder zurückbringen. Beratung gibt es an diesem Tag allerdings nicht, denn statt der Bibliothekare ist nur ein Sicherheitsdienst im Haus. Das Projekt läuft zunächst ein Jahr. Danach will die Stadt entscheiden, ob das Angebot bleibt.",
        en: "From March, the city library on the market square will also open on Sundays from 1 to 6 pm. As on other days, visitors can then take home or return novels, films and board games. However, there is no advice on that day, because instead of librarians only a security service is in the building. The project will run for one year at first. After that, the city will decide whether the offer stays.",
        why: "„sonntags“ + „mitnehmen“ = am Sonntag ausleihen. Heading a is the trap: the library and the weekend appear, but nobody is looking for volunteers.",
      },
      {
        n: 2, key: "c",
        text: "Jeden Morgen das gleiche Bild: Vor der Lindenschule stehen Autos in zweiter Reihe, und Kinder laufen zwischen ihnen über die Straße. Damit soll jetzt Schluss sein. Ab Montag ist die Straße vor der Schule zwischen 7.30 und 8.15 Uhr für den Verkehr gesperrt. Die Schulleiterin hofft, dass nun mehr Kinder zu Fuß oder mit dem Fahrrad kommen. Wenn die Idee funktioniert, wollen zwei weitere Schulen mitmachen.",
        en: "Every morning the same picture: outside the Linden school, cars are double-parked and children cross the street between them. That is now supposed to end. From Monday, the street in front of the school will be closed to traffic between 7.30 and 8.15. The head teacher hopes that more children will now come on foot or by bike. If the idea works, two more schools want to join in.",
        why: "„für den Verkehr gesperrt“ = no cars. Heading d says the opposite: the school wants children to walk or cycle, not to be driven.",
      },
      {
        n: 3, key: "e",
        text: "Der Toaster funktioniert nicht mehr, die Lampe bleibt dunkel? Im Nachbarschaftshaus Süd muss deshalb niemand gleich etwas Neues kaufen. An jedem ersten Samstag im Monat helfen dort Hobbybastler dabei, kaputte Geräte wieder in Ordnung zu bringen. Die Hilfe kostet nichts, über eine kleine Spende freut sich der Verein aber. Wer Kaffee und Kuchen mag, kann auch ohne kaputtes Gerät vorbeikommen.",
        en: "The toaster no longer works, the lamp stays dark? At the Süd community centre, nobody has to buy something new straight away because of that. On the first Saturday of every month, hobby tinkerers there help to get broken appliances working again. The help is free, but the association is happy about a small donation. If you like coffee and cake, you can also drop by without a broken appliance.",
        why: "„wieder in Ordnung bringen“ = reparieren, „an jedem ersten Samstag im Monat“ = einmal im Monat. Heading f is wrong because nothing is sold there.",
      },
      {
        n: 4, key: "h",
        text: "Die Mitarbeiter der Firma Brandt essen seit einigen Wochen anders zu Mittag. Das Gemüse kommt von einem Bauernhof im Nachbardorf, das Brot von einer Bäckerei um die Ecke. „Die Zutaten sind etwas teurer, aber wir werfen viel weniger weg, weil es den Leuten besser schmeckt“, sagt Küchenchef Tarek Aydin. Der Preis für ein Mittagessen ist deshalb gleich geblieben.",
        en: "For some weeks now, the employees of the company Brandt have been having a different kind of lunch. The vegetables come from a farm in the neighbouring village, the bread from a bakery round the corner. “The ingredients are a bit more expensive, but we throw away much less because people like the food better,” says head chef Tarek Aydin. That is why the price of a lunch has stayed the same.",
        why: "A farm in the next village and a bakery round the corner = aus der Region. The word Kantine is never used: you infer it from Mitarbeiter, zu Mittag and Küchenchef.",
      },
      {
        n: 5, key: "i",
        text: "Abends einsteigen, schlafen und am nächsten Morgen in einer anderen Stadt aufwachen: Diese Art zu reisen wird wieder beliebter. Das Unternehmen Nordbahn reagiert darauf und fährt ab Dezember auf drei zusätzlichen Strecken über Nacht. Die Preise bleiben unverändert. Wer einen Platz im Schlafwagen möchte, sollte aber früh buchen, denn an Wochenenden sind die Züge oft voll.",
        en: "Get on in the evening, sleep, and wake up in another city the next morning: this way of travelling is becoming popular again. The company Nordbahn is reacting to this and will run overnight on three additional routes from December. The prices stay the same. But if you want a place in the sleeper car, you should book early, because the trains are often full at weekends.",
        why: "„drei zusätzliche Strecken über Nacht“ = more night trains. Heading j is wrong: „Die Preise bleiben unverändert.“",
      },
    ],
    grammar: [
      ["indirekt", "„… entscheiden, ob das Angebot bleibt“ – ob = whether; the verb goes to the end."],
      ["infzu", "„helfen dabei, kaputte Geräte wieder in Ordnung zu bringen“ – zu stands directly before the infinitive."],
      ["konnektor", "„denn“ does not change the word order: denn an Wochenenden sind die Züge voll. Compare weil: weil die Züge voll sind."],
      ["nebensatz", "„Wer einen Platz möchte, sollte früh buchen“ – wer = anyone who. The verb is at the end of the first clause."],
    ],
    vocab: [
      ["ausleihen", "to borrow, to lend"],
      ["die Beratung", "advice, consultation"],
      ["der Sicherheitsdienst", "security service"],
      ["gesperrt", "closed, blocked"],
      ["in Ordnung bringen", "to fix, to put right"],
      ["die Spende", "donation"],
      ["die Zutat", "ingredient"],
      ["wegwerfen", "to throw away"],
      ["zusätzlich", "additional"],
      ["unverändert", "unchanged"],
    ],
  },

  lv2: {
    title: "Ein Jahr ohne eigenes Auto",
    text: `Als die Familie Petersen aus Kiel vor einem Jahr ihr Auto verkaufte, lachten die Nachbarn. „Im Winter kauft ihr euch ein neues“, sagten sie. Doch Jonas und Katrin Petersen haben mit ihren zwei Kindern durchgehalten – und wollen so weiterleben.

Am Anfang stand keine große Idee. Das alte Auto war kaputt, und die Reparatur sollte fast 3.000 Euro kosten. „Da haben wir zum ersten Mal ausgerechnet, was uns das Auto im Monat wirklich kostet“, erzählt Katrin Petersen. „Versicherung, Steuer, Benzin, Parkplatz: Das waren mehr als 400 Euro. Und die meiste Zeit stand es nur vor der Tür.“ Deshalb beschloss die Familie, es ein Jahr lang ohne Auto zu versuchen.

Heute fährt Jonas Petersen mit der Bahn zur Arbeit. Er braucht dafür zwanzig Minuten länger als früher. Das stört ihn aber nicht: „Im Auto habe ich mich oft über den Verkehr geärgert. Im Zug lese ich oder schlafe noch ein bisschen.“ Für den Einkauf hat die Familie ein Lastenfahrrad gekauft. Die Kinder, sieben und zehn Jahre alt, waren davon sofort begeistert.

Schwierig war es vor allem bei Besuchen auf dem Land. Die Großeltern leben in einem kleinen Dorf, in dem der Bus nur zweimal am Tag fährt. Beim ersten Besuch mussten die Petersens drei Stunden warten, weil ihr Zug Verspätung hatte und der Bus schon weg war. Seitdem leihen sie sich für solche Fahrten ein Auto. Das kommt etwa viermal im Jahr vor.

Und das Geld? „Wir geben für unsere Wege jetzt ungefähr die Hälfte aus“, sagt Katrin Petersen. „Den Rest sparen wir für eine große Reise.“ Trotzdem möchte sie niemandem sagen, was er tun soll: „Wir wohnen in einer Stadt, in der es gute Verbindungen gibt. Wer auf dem Land lebt, hat es viel schwerer.“`,
    en: `When the Petersen family from Kiel sold their car a year ago, the neighbours laughed. “You'll buy a new one in winter,” they said. But Jonas and Katrin Petersen have kept going with their two children – and want to carry on living like this.

It didn't start with a big idea. The old car was broken and the repair was going to cost almost 3,000 euros. “That was the first time we worked out what the car really costs us per month,” says Katrin Petersen. “Insurance, tax, petrol, parking space: that was more than 400 euros. And most of the time it just stood outside the door.” So the family decided to try it without a car for a year.

Today Jonas Petersen takes the train to work. It takes him twenty minutes longer than before. But that doesn't bother him: “In the car I often got annoyed about the traffic. On the train I read or sleep a little more.” The family bought a cargo bike for the shopping. The children, aged seven and ten, were enthusiastic about it straight away.

It was difficult above all when visiting people in the country. The grandparents live in a small village where the bus runs only twice a day. On the first visit the Petersens had to wait three hours because their train was late and the bus had already gone. Since then they have borrowed a car for such trips. That happens about four times a year.

And the money? “We now spend about half as much on getting around,” says Katrin Petersen. “We save the rest for a big trip.” Still, she doesn't want to tell anyone what to do: “We live in a city with good connections. People who live in the country have a much harder time.”`,
    items: [
      { n: 6, q: "Familie Petersen hat ihr Auto verkauft,", o: ["weil sie etwas für die Umwelt tun wollte.", "weil die Nachbarn das vorgeschlagen haben.", "weil es zu viel Geld gekostet hat."], key: 2,
        qen: "The Petersens sold their car … a) because they wanted to do something for the environment. b) because the neighbours suggested it. c) because it cost too much money.",
        why: "3.000 Euro for the repair and more than 400 Euro a month. a) is the trap: you might expect it, but the text says „Am Anfang stand keine große Idee“. b) The neighbours laughed." },
      { n: 7, q: "Jonas Petersen", o: ["kommt jetzt schneller zur Arbeit.", "findet den Weg zur Arbeit heute angenehmer.", "ärgert sich oft über Verspätungen."], key: 1,
        qen: "Jonas Petersen … a) gets to work faster now. b) finds the journey to work more pleasant today. c) often gets annoyed about delays.",
        why: "He reads or sleeps on the train. a) He needs twenty minutes longer. c) „geärgert“ is about traffic in the past, when he still drove." },
      { n: 8, q: "Die Kinder", o: ["mochten das Lastenfahrrad von Anfang an.", "fahren allein zum Einkaufen.", "wollten das Auto behalten."], key: 0,
        qen: "The children … a) liked the cargo bike from the start. b) go shopping by themselves. c) wanted to keep the car.",
        why: "„sofort begeistert“ = liked it from the start. b) and c) are not in the text." },
      { n: 9, q: "Wenn die Familie heute die Großeltern besucht,", o: ["fährt sie mit dem Bus.", "holen die Großeltern sie ab.", "leiht sie sich ein Auto."], key: 2,
        qen: "When the family visits the grandparents today, … a) they take the bus. b) the grandparents pick them up. c) they borrow a car.",
        why: "„Seitdem leihen sie sich für solche Fahrten ein Auto.“ a) was only true of the first visit – watch the time word heute." },
      { n: 10, q: "Katrin Petersen meint, dass", o: ["alle Menschen auf ihr Auto verzichten sollten.", "ein Leben ohne Auto nicht überall gleich einfach ist.", "das Leben auf dem Land billiger ist."], key: 1,
        qen: "Katrin Petersen thinks that … a) everyone should give up their car. b) life without a car is not equally easy everywhere. c) life in the country is cheaper.",
        why: "„Wer auf dem Land lebt, hat es viel schwerer.“ a) She doesn't want to tell anyone what to do. c) She doesn't compare living costs." },
    ],
    grammar: [
      ["praeteritum", "Newspaper style: verkaufte, lachten, beschloss. In the quotes people use Perfekt: haben … ausgerechnet."],
      ["relativ", "„in einem Dorf, in dem der Bus nur zweimal fährt“ – preposition + relative pronoun; Dativ because it answers Wo?"],
      ["verbpraep", "sich ärgern über + Akk. · begeistert sein von + Dat. · verzichten auf + Akk."],
      ["nebensatz", "als = one event in the past (Als die Familie ihr Auto verkaufte). wenn = repeated or in the present."],
    ],
    vocab: [
      ["durchhalten", "to keep going, to hold out"],
      ["ausrechnen", "to work out, to calculate"],
      ["die Versicherung", "insurance"],
      ["die Steuer", "tax"],
      ["beschließen", "to decide"],
      ["das Lastenfahrrad", "cargo bike"],
      ["begeistert sein von", "to be enthusiastic about"],
      ["die Verspätung", "delay"],
      ["verzichten auf", "to do without, to give up"],
      ["die Verbindung", "connection"],
    ],
  },

  lv3: {
    ads: {
      a: ["Tanzschule Takt", "Walzer, Salsa, Discofox: neuer Kurs für Anfänger, samstags um 18 Uhr. Paare und Singles sind willkommen. Erste Stunde gratis.", "Waltz, salsa, disco fox: new course for beginners, Saturdays at 6 pm. Couples and singles welcome. First lesson free."],
      b: ["Der Fahrrad-Doktor", "Platten? Bremse defekt? Wir reparieren Ihr Rad direkt bei Ihnen zu Hause – auch abends bis 21 Uhr.", "Flat tyre? Brake broken? We repair your bike right at your home – also in the evening until 9 pm."],
      c: ["Nachhilfe online", "Studenten erklären Mathematik und Physik, Klasse 7 bis 13. 45 Minuten für 18 Euro, Termine nach Absprache.", "Students explain maths and physics, years 7 to 13. 45 minutes for 18 euros, appointments by arrangement."],
      d: ["Umzüge Stark", "Großer Transporter mit Fahrer und zwei Helfern. Günstige Preise, auch am Wochenende. Rufen Sie an!", "Large van with driver and two helpers. Good prices, also at weekends. Call us!"],
      e: ["Agentur Kleeblatt", "Sie möchten abends ins Kino? Unsere erfahrenen Babysitter passen ab 18 Uhr und am Wochenende auf Ihre Kinder auf.", "Would you like to go to the cinema in the evening? Our experienced babysitters look after your children from 6 pm and at weekends."],
      f: ["Ferienhaus an der Ostsee", "Platz für sechs Personen, fünf Minuten zum Strand, großer Garten. Haustiere sind herzlich willkommen.", "Room for six people, five minutes to the beach, large garden. Pets are very welcome."],
      g: ["Deutsch am Abend", "Die Volkshochschule bietet Deutschkurse von A2 bis B2 an. Montag und Mittwoch, 18.30 bis 20 Uhr. Beratung kostenlos.", "The adult education centre offers German courses from A2 to B2. Monday and Wednesday, 6.30 to 8 pm. Free advice."],
      h: ["Restaurant Olivenbaum", "Hochzeit, Firmenfest, Jubiläum: Unser Saal hat Platz für 60 Gäste. Große Auswahl an vegetarischen Gerichten.", "Wedding, company party, anniversary: our hall has room for 60 guests. Large choice of vegetarian dishes."],
      i: ["Kinderkiste – Secondhand", "Wir kaufen und verkaufen gut erhaltene Kinderkleidung und Spielzeug. Montag bis Freitag, 10 bis 18 Uhr.", "We buy and sell children's clothes and toys in good condition. Monday to Friday, 10 am to 6 pm."],
      j: ["Technikhilfe für Senioren", "Handy, Tablet, Computer: Wir kommen zu Ihnen und erklären alles in Ruhe. Die erste halbe Stunde ist kostenlos.", "Mobile, tablet, computer: we come to you and explain everything patiently. The first half hour is free."],
      k: ["Bäckerei Krume", "Wir suchen freundliche Aushilfen für den Verkauf, samstags und sonntags von 7 bis 12 Uhr. Erfahrung ist nicht nötig.", "We are looking for friendly temporary sales staff, Saturdays and Sundays from 7 am to noon. No experience needed."],
      l: ["Urlaub in den Alpen", "Gemütliche Wohnung für zwei Personen, direkt am Skilift. Nichtraucher, keine Haustiere.", "Cosy flat for two people, right by the ski lift. Non-smokers, no pets."],
    },
    items: [
      { n: 11, key: "f", q: "Sie möchten mit Ihrer Familie (fünf Personen) und Ihrem Hund Urlaub am Meer machen.", qen: "You want to go on holiday by the sea with your family (five people) and your dog.", why: "Six places, near the beach, pets welcome. l is in the mountains, for two people, without pets." },
      { n: 12, key: "j", q: "Ihre Großmutter hat ein neues Smartphone. Jemand soll es ihr zu Hause erklären.", qen: "Your grandmother has a new smartphone. Someone should explain it to her at home.", why: "„Wir kommen zu Ihnen und erklären alles“ – Smartphone = Handy." },
      { n: 13, key: "x", q: "Sie möchten vormittags einen Englischkurs besuchen.", qen: "You want to attend an English course in the morning.", why: "No advert fits. g is a language course, but German and in the evening – two details are wrong." },
      { n: 14, key: "c", q: "Ihr Sohn geht in die 8. Klasse und hat Probleme in Mathematik.", qen: "Your son is in year 8 and has problems in maths.", why: "Maths for years 7 to 13 – year 8 is included." },
      { n: 15, key: "h", q: "Sie werden 50 und möchten mit 40 Gästen feiern. Einige essen kein Fleisch.", qen: "You are turning 50 and want to celebrate with 40 guests. Some don't eat meat.", why: "A hall for 60 guests and vegetarian dishes = kein Fleisch." },
      { n: 16, key: "k", q: "Sie studieren und möchten am Wochenende etwas Geld verdienen.", qen: "You are a student and want to earn some money at the weekend.", why: "Aushilfe = temporary worker, samstags und sonntags. e offers babysitters, it isn't looking for any." },
      { n: 17, key: "b", q: "Ihr Fahrrad ist kaputt, aber Sie arbeiten jeden Tag bis 18 Uhr.", qen: "Your bike is broken, but you work until 6 pm every day.", why: "They come to your home until 9 pm." },
      { n: 18, key: "i", q: "Ihrer Tochter passen viele Kleider nicht mehr. Sie möchten sie verkaufen.", qen: "Many clothes no longer fit your daughter. You want to sell them.", why: "„Wir kaufen … Kinderkleidung“ – they buy, so you can sell." },
      { n: 19, key: "d", q: "Sie ziehen am Samstag um und haben keinen Führerschein.", qen: "You are moving house on Saturday and don't have a driving licence.", why: "Van with a driver, also at weekends." },
      { n: 20, key: "x", q: "Sie suchen für Ihre dreijährige Tochter eine Betreuung am Vormittag.", qen: "You are looking for childcare in the morning for your three-year-old daughter.", why: "No advert fits. e looks right at first, but those babysitters only work from 6 pm and at weekends." },
    ],
    grammar: [
      ["verbpraep", "aufpassen auf + Akk. = to look after: auf Ihre Kinder aufpassen."],
      ["adjektiv", "Adverts often drop the article, so the adjective takes the ending: großer Garten, günstige Preise."],
      ["passiv", "„gut erhaltene Kinderkleidung“ – a Partizip II used as an adjective: clothes that were kept in good condition."],
    ],
    vocab: [
      ["nach Absprache", "by arrangement"],
      ["die Nachhilfe", "private tuition"],
      ["umziehen", "to move house"],
      ["die Aushilfe", "temporary worker"],
      ["aufpassen auf", "to look after"],
      ["gut erhalten", "in good condition"],
      ["das Gericht", "dish, meal"],
      ["das Haustier", "pet"],
      ["die Betreuung", "care, childcare"],
      ["der Führerschein", "driving licence"],
    ],
  },

  // ------------------------------------------------------------------ Sprachbausteine
  // Uses the gap texts of a test from mocktests.js and adds translation and "why not" notes.
  sb: {
    mock: "test1",
    // [brackets] = the German answer of each gap, in order
    en1: `Dear Maria,

thank you very much for your e-mail! I was very happy [darüber] about it. Sorry [dass] that I'm only answering today, but the last few weeks were very stressful. You see, we've moved! The new flat is much bigger [als] than the old one and even has a balcony.

Unfortunately there is still a lot to do: the kitchen still has to be [renoviert] renovated, and there are boxes everywhere in the living room. Yesterday my neighbour helped me [aufzuhängen] to hang up the lamps. He is very nice and has two children [die] who often play with my son in the courtyard.

Next Saturday we're having a little housewarming party. Would you like [zu kommen] to come? You're welcome to bring your boyfriend too. [Falls] In case you come by car, you can park right in front of the house. Please let me know by Wednesday [ob] whether you can come. I'm already really looking forward [auf] to seeing you!

Best wishes
Lena`,
    en2: `Dear course participants,

from 1 November we are offering new evening courses [auf] at level B1 at our adult education centre. The courses take place twice a week, on Tuesdays and Thursdays [von] from 6 to 8 pm. [wenn] If you would like to register, please come to our office in person or fill in the form on our website.

The course fee is 240 euros and must be [bezahlt] paid before the course starts. There is a [Ermäßigung] discount for students and job seekers. For this, please bring proof [mit] with you to the first class.

At the end of the course you have the opportunity [zu] to take the telc exam with us. The exam fee, [allerdings] however, is not included in the course fee. If you are not sure which course is right for you, you can take a free placement test [vorher] beforehand. If you have any questions, we are happy to be [zur] at your disposal.

Your VHS team`,
    whyNot: {
      21: "darauf: sich freuen auf looks to the future, but the e-mail has already arrived. dafür: doesn't go with sich freuen.",
      22: "weil gives a reason, but this isn't the reason for apologising – it is what you apologise for. wenn = if/when doesn't fit, because she really is answering late.",
      23: "wie is only for equality: so groß wie. dann = then.",
      24: "renovieren: an infinitive would need an active sentence (Wir müssen die Küche renovieren). renovierte is Präteritum.",
      25: "aufhängen: without zu, helfen works only with a short infinitive inside the main clause. aufgehängt would need haben.",
      26: "denen is Dativ Plural, deren is Genitiv. Here the children do the action, so Nominativ.",
      27: "kommen: zu is missing. gekommen needs sein.",
      28: "Als is for one event in the past. Ob asks yes or no; here we need a condition.",
      29: "dass would mean it is already certain that she can come. wann would ask for a time.",
      30: "über: for something that has already happened. für: doesn't go with sich freuen.",
    },
    grammar: [
      ["verbpraep", "The key pair in this test: sich freuen über (already there) and sich freuen auf (still to come)."],
      ["passiv", "muss … renoviert werden, muss … bezahlt werden: modal verb + Partizip II + werden."],
      ["infzu", "After helfen, Lust haben and die Möglichkeit haben. With separable verbs, zu goes in the middle: aufzuhängen."],
      ["relativ", "Ask what the pronoun does in its own clause: subject → Nominativ → die."],
    ],
    vocab: [
      ["sich freuen über", "to be happy about"],
      ["sich freuen auf", "to look forward to"],
      ["Bescheid sagen", "to let someone know"],
      ["die Einweihungsparty", "housewarming party"],
      ["aufhängen", "to hang up"],
      ["die Kursgebühr", "course fee"],
      ["die Ermäßigung", "discount, reduction"],
      ["der Nachweis", "proof, evidence"],
      ["zur Verfügung stehen", "to be available"],
      ["sich anmelden", "to register"],
    ],
  },

  // ------------------------------------------------------------------ Hörverstehen
  // script lines: [voice, German, English]. Voices: f1, f2, m1, m2
  hv1: {
    intro: "Im Radio sagen fünf Personen, wie sie am besten Deutsch lernen.",
    introEn: "On the radio, five people say how they learn German best.",
    items: [
      { n: 41, key: false, q: "Die Sprecherin lernt am besten mit Vokabellisten.", qen: "The speaker learns best with vocabulary lists.",
        script: [["f1", "Ich habe früher jeden Abend Vokabeln gelernt, aber nach einer Woche hatte ich alles wieder vergessen. Seit ich im Chor singe, ist das anders. Dort sprechen alle Deutsch mit mir, und die Wörter aus den Liedern bleiben einfach im Kopf. Für mich ist das besser als jedes Buch.", "I used to learn vocabulary every evening, but after a week I had forgotten everything again. Since I've been singing in a choir, it's different. Everyone there speaks German with me, and the words from the songs simply stay in my head. For me that's better than any book."]],
        why: "früher (in the past) she used lists and forgot everything. What works now is the choir." },
      { n: 42, key: true, q: "Der Sprecher möchte, dass jemand seine Fehler korrigiert.", qen: "The speaker wants someone to correct his mistakes.",
        script: [["m1", "Viele sagen, man braucht keinen Kurs mehr, weil es so viele Apps gibt. Ich sehe das nicht so. Mir fehlt bei einer App jemand, der meine Fehler verbessert. Deshalb gehe ich zweimal pro Woche in einen Kurs, obwohl ich nach der Arbeit oft müde bin.", "Many people say you don't need a course any more because there are so many apps. I don't see it that way. With an app, I miss having someone who corrects my mistakes. That's why I go to a course twice a week, although I'm often tired after work."]],
        why: "„Mir fehlt jemand, der meine Fehler verbessert“ – verbessern = korrigieren." },
      { n: 43, key: false, q: "Die Sprecherin spricht mit ihrem Mann schon immer Deutsch.", qen: "The speaker has always spoken German with her husband.",
        script: [["f2", "Mein Mann kommt aus Köln, aber zu Hause sprechen wir Englisch, weil es schneller geht. Das ist eigentlich schade. Wir haben uns jetzt vorgenommen, dass wir beim Abendessen nur noch Deutsch reden. Mal sehen, ob wir das schaffen.", "My husband is from Cologne, but at home we speak English because it's quicker. That's a pity, really. We have now decided to speak only German at dinner. Let's see whether we manage it."]],
        why: "They speak English at home. German at dinner is only a plan: sich vornehmen = to intend to do something." },
      { n: 44, key: true, q: "Der Sprecher versteht heute mehr, weil er deutsche Serien sieht.", qen: "The speaker understands more today because he watches German series.",
        script: [["m2", "Ich schaue abends gern Serien auf Deutsch, immer mit deutschen Untertiteln. Am Anfang musste ich dauernd auf Pause drücken. Inzwischen verstehe ich fast alles und merke gar nicht mehr, dass ich eigentlich lerne.", "In the evenings I like watching series in German, always with German subtitles. At the beginning I constantly had to press pause. By now I understand almost everything and no longer even notice that I'm actually learning."]],
        why: "am Anfang → inzwischen shows the progress: now he understands almost everything." },
      { n: 45, key: false, q: "Die Sprecherin findet die Grammatik am schwierigsten.", qen: "The speaker finds grammar the most difficult.",
        script: [["f1", "Grammatik? Die finde ich ehrlich gesagt gar nicht so schlimm. Viel schwerer ist für mich das Sprechen. Ich habe immer Angst, dass die anderen lachen, wenn ich etwas Falsches sage. Dabei ist das noch nie passiert.", "Grammar? To be honest, I don't find it that bad. Speaking is much harder for me. I'm always afraid that the others will laugh when I say something wrong. And yet that has never happened."]],
        why: "Grammar is „gar nicht so schlimm“. Speaking is „viel schwerer“." },
    ],
    grammar: [
      ["relativ", "„jemand, der meine Fehler verbessert“ – jemand takes der."],
      ["temporal", "„Seit ich im Chor singe“ – seit + present tense: it started in the past and still goes on."],
      ["nebensatz", "obwohl = although: obwohl ich oft müde bin. The result is the opposite of what you expect."],
    ],
    vocab: [
      ["sich etwas vornehmen", "to intend to do something"],
      ["jemandem fehlt etwas", "someone is missing something"],
      ["verbessern", "to correct, to improve"],
      ["inzwischen", "by now, in the meantime"],
      ["dauernd", "constantly"],
      ["ehrlich gesagt", "to be honest"],
      ["merken", "to notice"],
      ["der Untertitel", "subtitle"],
    ],
  },

  hv2: {
    intro: "Sie hören ein Interview mit Daniel Weber. Er war Bankkaufmann und ist heute Bäcker.",
    introEn: "You hear an interview with Daniel Weber. He used to work in a bank and is now a baker.",
    script: [
      ["f1", "Guten Morgen, liebe Hörerinnen und Hörer. Bei mir im Studio ist heute Daniel Weber. Herr Weber, Sie haben zwölf Jahre in einer Bank gearbeitet, und heute backen Sie Brot. Wie kam es dazu?", "Good morning, dear listeners. With me in the studio today is Daniel Weber. Mr Weber, you worked in a bank for twelve years, and today you bake bread. How did that come about?"],
      ["m1", "Guten Morgen. Ja, das fragen mich viele. Die Arbeit in der Bank war nicht schlecht, und die Kollegen mochte ich sehr. Aber am Abend wusste ich oft nicht, was ich eigentlich gemacht hatte. Beim Backen sehe ich sofort ein Ergebnis.", "Good morning. Yes, many people ask me that. The work at the bank wasn't bad, and I liked my colleagues very much. But in the evening I often didn't know what I had actually done. With baking I see a result straight away."],
      ["f1", "Hatten Sie denn schon Erfahrung mit dem Backen?", "Did you already have experience with baking?"],
      ["m1", "Nur als Hobby. Meine Großmutter hat mir als Kind gezeigt, wie man Brot backt. Später habe ich jeden Sonntag für Freunde gebacken. Eine Freundin sagte dann: Daniel, damit könntest du Geld verdienen.", "Only as a hobby. My grandmother showed me how to bake bread when I was a child. Later I baked for friends every Sunday. Then a friend said: Daniel, you could earn money with that."],
      ["f1", "Und dann haben Sie einfach gekündigt?", "And then you simply resigned?"],
      ["m1", "Nein, nein, so mutig war ich nicht. Ich habe zuerst in meinem Urlaub ein Praktikum in einer Bäckerei gemacht. Drei Wochen lang bin ich um zwei Uhr nachts aufgestanden. Danach wusste ich: Das ist hart, aber ich will es. Erst dann habe ich gekündigt und mit sechsunddreißig noch einmal eine Ausbildung angefangen.", "No, no, I wasn't that brave. First I did an internship in a bakery during my holiday. For three weeks I got up at two in the morning. After that I knew: it's hard, but I want it. Only then did I resign and start training again at thirty-six."],
      ["f1", "Mit sechsunddreißig in der Berufsschule, wie war das?", "At vocational school at thirty-six – what was that like?"],
      ["m1", "Am Anfang komisch. Die meisten waren siebzehn oder achtzehn und haben Sie zu mir gesagt. Aber nach ein paar Wochen war ich einfach der Daniel. Ich habe ihnen in Mathematik geholfen, und sie haben mir gezeigt, wie man schneller arbeitet.", "Strange at first. Most of them were seventeen or eighteen and addressed me as Sie. But after a few weeks I was simply Daniel. I helped them with maths, and they showed me how to work faster."],
      ["f1", "Was hat Ihre Familie dazu gesagt?", "What did your family say about it?"],
      ["m1", "Meine Frau hat mich von Anfang an unterstützt. Meine Eltern haben sich dagegen Sorgen gemacht und waren lange gegen die Idee, vor allem wegen des Geldes. In der Ausbildung habe ich ja viel weniger verdient. Wir sind damals sogar in eine kleinere Wohnung gezogen.", "My wife supported me from the start. My parents, on the other hand, were worried and were against the idea for a long time, above all because of the money. During my training I earned much less, of course. We even moved into a smaller flat at that time."],
      ["f1", "Seit zwei Jahren haben Sie nun Ihre eigene Bäckerei. Läuft das Geschäft?", "You've had your own bakery for two years now. Is business going well?"],
      ["m1", "Ja, besser als erwartet. Wir machen nur fünf Sorten Brot, dafür aber sehr gute. Samstags stehen die Leute bis auf die Straße. Meistens ist um ein Uhr alles verkauft, und dann machen wir zu.", "Yes, better than expected. We only make five kinds of bread, but very good ones. On Saturdays people queue out into the street. Usually everything is sold by one o'clock, and then we close."],
      ["f1", "Müssen Sie immer noch mitten in der Nacht aufstehen?", "Do you still have to get up in the middle of the night?"],
      ["m1", "Zum Glück nicht mehr. Ich habe inzwischen zwei Mitarbeiterinnen, und wir öffnen erst um neun. Deshalb fange ich um fünf an. Das ist immer noch früh, aber für einen Bäcker fast schon spät.", "Luckily not any more. I now have two employees, and we don't open until nine. So I start at five. That's still early, but for a baker it's almost late."],
      ["f1", "Möchten Sie manchmal zurück in die Bank?", "Do you sometimes want to go back to the bank?"],
      ["m1", "Nein, nie. Nur den freien Samstag, den vermisse ich ein bisschen.", "No, never. Only the free Saturday – I miss that a little."],
      ["f1", "Und haben Sie Pläne für die Zukunft?", "And do you have plans for the future?"],
      ["m1", "Viele fragen, ob ich ein zweites Geschäft eröffne. Das möchte ich nicht. Aber ab dem Frühjahr biete ich am Sonntagnachmittag Backkurse an.", "Many people ask whether I'll open a second shop. I don't want that. But from spring I'll be offering baking courses on Sunday afternoons."],
      ["f1", "Da melde ich mich gleich an. Herr Weber, vielen Dank für das Gespräch!", "I'll sign up right away. Mr Weber, thank you very much for talking to us!"],
    ],
    items: [
      { n: 46, key: false, q: "Herr Weber hatte in der Bank Probleme mit seinen Kollegen.", qen: "Mr Weber had problems with his colleagues at the bank.", why: "„Die Kollegen mochte ich sehr.“" },
      { n: 47, key: true, q: "Herr Weber hat schon als Kind gelernt, wie man Brot backt.", qen: "Mr Weber already learned how to bake bread as a child.", why: "His grandmother showed him „als Kind“." },
      { n: 48, key: true, q: "Herr Weber hat ein Praktikum gemacht, bevor er gekündigt hat.", qen: "Mr Weber did an internship before he resigned.", why: "zuerst … ein Praktikum, erst dann … gekündigt. Listen for the order words." },
      { n: 49, key: true, q: "In der Berufsschule waren die meisten jünger als er.", qen: "At vocational school most people were younger than him.", why: "He was 36, most of the others 17 or 18." },
      { n: 50, key: false, q: "Seine Eltern fanden den neuen Beruf von Anfang an gut.", qen: "His parents liked the new job from the start.", why: "That was his wife. His parents were worried and against the idea. dagegen marks the contrast." },
      { n: 51, key: true, q: "Während der Ausbildung hatte die Familie weniger Geld.", qen: "During the training the family had less money.", why: "He earned much less, and they moved into a smaller flat." },
      { n: 52, key: false, q: "In seiner Bäckerei gibt es eine große Auswahl an Broten.", qen: "His bakery has a large choice of breads.", why: "„nur fünf Sorten“." },
      { n: 53, key: false, q: "Herr Weber beginnt heute um zwei Uhr nachts mit der Arbeit.", qen: "Today Mr Weber starts work at two in the morning.", why: "Two o'clock was during the internship. Today he starts at five." },
      { n: 54, key: true, q: "Herr Weber hätte samstags gern frei.", qen: "Mr Weber would like to have Saturdays off.", why: "„den freien Samstag, den vermisse ich“." },
      { n: 55, key: false, q: "Herr Weber will bald eine zweite Bäckerei eröffnen.", qen: "Mr Weber wants to open a second bakery soon.", why: "Other people ask about it. He says „Das möchte ich nicht“. His plan is baking courses." },
    ],
    grammar: [
      ["konj2", "„damit könntest du Geld verdienen“ – könntest = could. „hätte gern frei“ = would like to have time off."],
      ["plusquam", "„was ich eigentlich gemacht hatte“ – one step further back than the past: hatte + Partizip II."],
      ["genitiv", "„wegen des Geldes“ – wegen + Genitiv."],
      ["temporal", "bevor = before: bevor er gekündigt hat. The verb goes to the end."],
    ],
    vocab: [
      ["kündigen", "to resign, to give notice"],
      ["das Praktikum", "internship"],
      ["die Ausbildung", "vocational training"],
      ["unterstützen", "to support"],
      ["sich Sorgen machen", "to be worried"],
      ["das Ergebnis", "result"],
      ["mutig", "brave"],
      ["vermissen", "to miss"],
      ["die Sorte", "kind, type"],
      ["dagegen", "on the other hand; against it"],
    ],
  },

  hv3: {
    intro: "Sie hören fünf kurze Texte: Durchsagen, Ansagen und Nachrichten.",
    introEn: "You hear five short texts: announcements, recorded messages and voicemails.",
    items: [
      { n: 56, key: true, q: "Sie wollen nach Hamburg. Ihr Zug fährt heute von Gleis 10.", qen: "You want to go to Hamburg. Your train leaves from platform 10 today.",
        script: [["f2", "Achtung am Gleis sieben! Der Intercity nach Hamburg, planmäßige Abfahrt vierzehn Uhr zwölf, fährt heute ausnahmsweise von Gleis zehn ab. Wir bitten um Ihr Verständnis.", "Attention on platform seven! The Intercity to Hamburg, scheduled departure 14.12, will exceptionally depart from platform ten today. Thank you for your understanding."]],
        why: "ausnahmsweise von Gleis zehn. The seven at the start is only where people are waiting now." },
      { n: 57, key: false, q: "Sie können am 10. August zu Doktor Lehmann gehen.", qen: "You can go to Dr Lehmann on 10 August.",
        script: [["f1", "Guten Tag, hier ist die Praxis Doktor Lehmann. Unsere Praxis ist vom dritten bis zum vierzehnten August geschlossen. In dringenden Fällen wenden Sie sich bitte an Frau Doktor Sommer. Ab dem siebzehnten August sind wir wieder für Sie da.", "Hello, this is Dr Lehmann's practice. Our practice is closed from 3 to 14 August. In urgent cases please contact Dr Sommer. From 17 August we will be here for you again."]],
        why: "10 August lies between the 3rd and the 14th, so the practice is closed." },
      { n: 58, key: true, q: "Wenn Sie zwei Packungen Kaffee kaufen, bekommen Sie eine dritte kostenlos.", qen: "If you buy two packets of coffee, you get a third one free.",
        script: [["m2", "Liebe Kundinnen und Kunden, nur heute haben wir ein besonderes Angebot für Sie: Beim Kauf von zwei Packungen Kaffee bekommen Sie die dritte gratis dazu. Das Angebot gilt bis zwanzig Uhr. Wir wünschen Ihnen einen angenehmen Einkauf.", "Dear customers, today only we have a special offer for you: when you buy two packets of coffee, you get the third one free. The offer is valid until 8 pm. We wish you pleasant shopping."]],
        why: "gratis = kostenlos." },
      { n: 59, key: true, q: "Am Sonntagnachmittag regnet es nicht.", qen: "It won't rain on Sunday afternoon.",
        script: [["m1", "Und nun das Wetter für morgen, Sonntag. Am Vormittag regnet es noch im Norden und im Osten. Ab dem Mittag kommt dann überall die Sonne heraus, bei Temperaturen bis zweiundzwanzig Grad. Am Montag wird es wieder kühler.", "And now the weather for tomorrow, Sunday. In the morning it will still be raining in the north and east. From midday the sun will then come out everywhere, with temperatures up to 22 degrees. On Monday it will get cooler again."]],
        why: "The rain is only am Vormittag. From midday there is sun everywhere (überall)." },
      { n: 60, key: false, q: "Sie treffen Nina um halb acht im Café.", qen: "You are meeting Nina in the café at half past seven.",
        script: [["f2", "Hallo, hier ist Nina. Du, ich schaffe es heute nicht um sechs, ich muss länger arbeiten. Können wir uns um halb acht treffen? Aber nicht im Café, das macht um sieben zu, sondern direkt vor dem Kino. Die Karten habe ich schon. Bis dann!", "Hi, it's Nina. Listen, I can't make it at six today, I have to work late. Can we meet at half past seven? Not at the café, though, it closes at seven, but right outside the cinema. I've already got the tickets. See you then!"]],
        why: "The time is right, the place is wrong: nicht im Café, sondern vor dem Kino. Note: halb acht = 7.30." },
    ],
    grammar: [
      ["zweiteilig", "„nicht im Café, sondern vor dem Kino“ – nicht …, sondern … corrects the first part."],
      ["reflexiv", "sich wenden an + Akk. = to contact: Wenden Sie sich an Frau Doktor Sommer."],
      ["wechselpraep", "„vor dem Kino“ – Wo? → Dativ."],
    ],
    vocab: [
      ["das Gleis", "platform, track"],
      ["planmäßig", "scheduled"],
      ["ausnahmsweise", "exceptionally, for once"],
      ["dringend", "urgent"],
      ["sich wenden an", "to contact"],
      ["gelten", "to be valid"],
      ["es schaffen", "to make it, to manage"],
      ["halb acht", "half past seven"],
    ],
  },

  // ------------------------------------------------------------------ Schriftlicher Ausdruck
  // Uses one task from writing.js
  sa: { writing: 1, task: "a" },
};
