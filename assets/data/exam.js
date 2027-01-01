// Overview of telc Deutsch B1. Check telc.net for the official, current format and model tests.
export const EXAM = {
  intro:
    "telc Deutsch B1 (Zertifikat Deutsch) has a written exam (about 2.5 hours) and an oral exam (about 15 minutes, in pairs, with preparation time beforehand). You pass if you get at least 60 % in the written part AND 60 % in the oral part. If you pass only one part, you can retake just the other part (check the deadline with your test centre).",
  parts: [
    {
      name: "Leseverstehen",
      en: "Reading",
      what: "Match headings to short texts, answer multiple-choice questions on a longer text, and match small adverts to situations.",
      tips: ["Read the tasks first, then the text.", "Look for synonyms – the exact words from the task rarely appear in the text.", "Don't spend too long on one item; come back later."],
    },
    {
      name: "Sprachbausteine",
      en: "Grammar & vocabulary gaps",
      what: "Fill gaps in a letter/e-mail by choosing the correct word (grammar) and fill gaps from a word list (vocabulary).",
      tips: ["Typical items: connectors (weil/deshalb/obwohl), prepositions, relative pronouns, articles, reflexive pronouns, verb + preposition.", "Read the whole sentence before choosing."],
      grammar: ["konnektor", "nebensatz", "zweiteilig", "relativ", "verbpraep", "reflexiv", "adjektiv"],
    },
    {
      name: "Hörverstehen",
      en: "Listening",
      what: "Short radio/announcement texts, a longer conversation and short messages; mostly true/false answers. Some texts are heard once, some twice.",
      tips: ["Read the statements before each listening.", "Mark your answer immediately, don't wait for the end.", "Practise with German radio and podcasts (e.g. slow news)."],
    },
    {
      name: "Schriftlicher Ausdruck",
      en: "Writing (≈ 30 min)",
      what: "Write a semi-formal letter or e-mail that answers the points given in the task (e.g. reply to an advert or a request).",
      tips: ["Cover EVERY point in the task – each one counts.", "Use a correct structure: date/place, salutation, intro, points, closing, greeting.", "Use connectors and at least one Nebensatz per paragraph.", "Leave 5 minutes to check verb position and endings."],
      practice: "schreiben",
    },
    {
      name: "Mündliche Prüfung – Teil 1",
      en: "Speaking 1: Kontaktaufnahme",
      what: "Get to know your partner: name, origin, family, work, free time, languages, plans. Ask AND answer.",
      tips: ["Ask follow-up questions – the examiners want a conversation.", "Prepare a short self-introduction you can say fluently."],
      practice: "sprechen1",
    },
    {
      name: "Mündliche Prüfung – Teil 2",
      en: "Speaking 2: Gespräch über ein Thema",
      what: "Each partner has information about a topic (e.g. a short text or statements). Present it, give your opinion and experience, and discuss.",
      tips: ["Structure: topic → content → own opinion → own country/experience → question to partner.", "Use opinion phrases: Meiner Meinung nach …, Ich bin der Meinung, dass …"],
      practice: "sprechen2",
    },
    {
      name: "Mündliche Prüfung – Teil 3",
      en: "Speaking 3: Gemeinsam etwas planen",
      what: "Plan something together with your partner (party, trip, visit): make suggestions, react, agree on details.",
      tips: ["Make suggestions AND react to your partner's ones.", "Cover all the points on the task sheet.", "Finish with a short summary of what you agreed."],
      practice: "sprechen3",
    },
  ],
  letterTemplate: [
    "Berlin, {datum}",
    "",
    "Sehr geehrte Damen und Herren,",
    "",
    "ich habe Ihre Anzeige im Internet gelesen und interessiere mich sehr für Ihren Deutschkurs.",
    "",
    "Zuerst möchte ich wissen, wann der nächste Kurs beginnt. Außerdem würde ich gern erfahren, wie viel der Kurs kostet und ob es eine Ermäßigung gibt. Da ich vormittags arbeite, wäre ein Abendkurs für mich ideal. Könnten Sie mir bitte auch mitteilen, ob ich vorher einen Einstufungstest machen muss?",
    "",
    "Über eine baldige Antwort würde ich mich sehr freuen.",
    "",
    "Mit freundlichen Grüßen",
    "Sara Ahmadi",
  ],
  officialUrl: "https://www.telc.net/",
};
