// Themen for telc Deutsch B1.
// group "alltag" = everyday topics from the B1 syllabus, "pruefung" = exam phrases (Redemittel).
export const TOPICS = [
  { id: "familie",      group: "alltag",   icon: "👨‍👩‍👧", de: "Person & Familie",        en: "Personal life & family" },
  { id: "wohnen",       group: "alltag",   icon: "🏠", de: "Wohnen",                   en: "Housing" },
  { id: "arbeit",       group: "alltag",   icon: "💼", de: "Arbeit & Beruf",           en: "Work & career" },
  { id: "lernen",       group: "alltag",   icon: "🎓", de: "Schule & Ausbildung",      en: "School & training" },
  { id: "gesundheit",   group: "alltag",   icon: "🩺", de: "Gesundheit",               en: "Health" },
  { id: "essen",        group: "alltag",   icon: "🍽️", de: "Essen & Trinken",          en: "Food & drink" },
  { id: "einkaufen",    group: "alltag",   icon: "🛍️", de: "Einkaufen & Reklamation",  en: "Shopping & complaints" },
  { id: "reisen",       group: "alltag",   icon: "🚆", de: "Reisen & Verkehr",         en: "Travel & transport" },
  { id: "freizeit",     group: "alltag",   icon: "⚽", de: "Freizeit & Hobbys",        en: "Free time & hobbies" },
  { id: "medien",       group: "alltag",   icon: "📱", de: "Medien & Kommunikation",   en: "Media & communication" },
  { id: "behoerden",    group: "alltag",   icon: "🏛️", de: "Behörden, Bank & Post",    en: "Authorities, bank & post" },
  { id: "umwelt",       group: "alltag",   icon: "🌳", de: "Umwelt & Wetter",          en: "Environment & weather" },
  { id: "gesellschaft", group: "alltag",   icon: "🎉", de: "Feste & Zusammenleben",    en: "Celebrations & community" },
  { id: "charakter",    group: "alltag",   icon: "🙋", de: "Charakter & Eigenschaften", en: "Character & personality" },
  { id: "beziehungen",  group: "alltag",   icon: "🤗", de: "Freundschaft & Beziehung", en: "Friendship & relationships" },
  { id: "gefuehle",     group: "alltag",   icon: "😊", de: "Gefühle",                  en: "Feelings" },
  { id: "aussehen",     group: "alltag",   icon: "👕", de: "Aussehen & Kleidung",      en: "Appearance & clothes" },
  { id: "haushalt",     group: "alltag",   icon: "🧹", de: "Alltag & Haushalt",        en: "Daily life & chores" },
  { id: "stadt",        group: "alltag",   icon: "🏙️", de: "Stadt & Land",             en: "City & country" },
  { id: "plaene",       group: "alltag",   icon: "🎯", de: "Wünsche & Pläne",          en: "Wishes & plans" },
  { id: "konnektoren",  group: "alltag",   icon: "🔗", de: "Verbindungswörter",        en: "Connecting words" },
  { id: "erzaehlen",    group: "alltag",   icon: "📖", de: "Zeit & Erzählen",          en: "Time & storytelling" },
  { id: "meinung",      group: "alltag",   icon: "⚖️", de: "Meinung & Diskussion",     en: "Opinion & discussion" },
  { id: "sprechen1",    group: "pruefung", icon: "🗣️", de: "Sprechen 1: Kontaktaufnahme",   en: "Speaking 1: getting to know each other" },
  { id: "sprechen2",    group: "pruefung", icon: "💬", de: "Sprechen 2: Über ein Thema sprechen", en: "Speaking 2: discussing a topic" },
  { id: "sprechen3",    group: "pruefung", icon: "🤝", de: "Sprechen 3: Gemeinsam planen", en: "Speaking 3: planning together" },
  { id: "schreiben",    group: "pruefung", icon: "✉️", de: "Schreiben: Brief & E-Mail",     en: "Writing: letters & e-mails" },
];

export const topicById = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
