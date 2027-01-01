// Grammar lessons, part 1. Explanations in English, examples in German.
// Lesson shape:
// { id, de, en, summary, body (HTML), tables: [{caption, head, rows}], examples: [[de, en]],
//   mistakes: [[wrong, right, note]], quiz: [{q, o: [options], a: correctIndex, why}] }
export const GRAMMAR_1 = [
  {
    id: "satzbau",
    de: "Satzbau",
    en: "Word order",
    summary: "The conjugated verb sits in position 2 in main clauses; other verb parts go to the end.",
    body: `
<p>German word order follows a few firm rules. Learn them once and every other grammar topic gets easier.</p>
<ul>
<li><b>Main clause:</b> the conjugated verb is always the <b>2nd element</b>. Position 1 can be the subject, a time word, an object – anything. If something other than the subject comes first, the subject moves behind the verb (inversion).</li>
<li><b>Sentence bracket (Satzklammer):</b> the second verb part goes to the <b>end</b>: infinitive (modal verbs, <i>werden</i>), Partizip II (Perfekt, Passiv) or a separable prefix.</li>
<li><b>Yes/no questions</b> start with the verb; <b>W-questions</b> have the W-word in position 1 and the verb in position 2.</li>
<li><b>Subordinate clause (Nebensatz):</b> the conjugated verb goes to the very <b>end</b>. If the Nebensatz comes first, the main clause starts with its verb: <i>Weil ich krank bin, <b>bleibe</b> ich zu Hause.</i></li>
<li><b>Middle field order – TeKaMoLo:</b> <b>Te</b>mporal (when) – <b>Ka</b>usal (why) – <b>Mo</b>dal (how) – <b>Lo</b>kal (where): <i>Ich fahre morgen wegen des Termins mit dem Zug nach Berlin.</i></li>
</ul>`,
    tables: [
      {
        caption: "Position of the verb",
        head: ["Position 1", "Verb (2)", "Middle field", "End"],
        rows: [
          ["Ich", "fahre", "morgen nach Berlin.", ""],
          ["Morgen", "fahre", "ich nach Berlin.", ""],
          ["Ich", "muss", "morgen nach Berlin", "fahren."],
          ["Ich", "bin", "gestern nach Berlin", "gefahren."],
          ["Der Zug", "kommt", "um 9 Uhr", "an."],
        ],
      },
    ],
    examples: [
      ["Am Wochenende besuche ich meine Eltern.", "At the weekend I visit my parents."],
      ["Ich rufe dich heute Abend an.", "I'll call you this evening."],
      ["Wann beginnt der Kurs?", "When does the course start?"],
      ["Ich gehe heute wegen des Regens nicht zu Fuß zur Arbeit.", "Because of the rain, I'm not walking to work today."],
    ],
    mistakes: [
      ["Morgen ich fahre nach Berlin.", "Morgen fahre ich nach Berlin.", "Verb must stay in position 2."],
      ["Ich habe gemacht meine Hausaufgaben.", "Ich habe meine Hausaufgaben gemacht.", "Partizip II goes to the end."],
    ],
    quiz: [
      { q: "Choose the correct sentence.", o: ["Heute ich habe keine Zeit.", "Heute habe ich keine Zeit.", "Heute habe keine Zeit ich."], a: 1, why: "Verb in position 2, subject right after it." },
      { q: "Where does the separable prefix go? „Ich ___ den Fernseher ___.“ (ausmachen)", o: ["mache … aus", "ausmache … –", "mache aus … –"], a: 0, why: "The prefix goes to the end of the clause." },
      { q: "Weil es regnet, ___", o: ["ich bleibe zu Hause.", "bleibe ich zu Hause.", "zu Hause bleibe ich."], a: 1, why: "The whole Nebensatz is position 1, so the main-clause verb follows directly." },
      { q: "Which order follows TeKaMoLo?", o: ["Ich fahre mit dem Bus heute zur Arbeit.", "Ich fahre heute mit dem Bus zur Arbeit.", "Ich fahre zur Arbeit heute mit dem Bus."], a: 1, why: "When (heute) – how (mit dem Bus) – where (zur Arbeit)." },
    ],
  },

  {
    id: "perfekt",
    de: "Perfekt",
    en: "Present perfect (spoken past)",
    summary: "haben/sein + Partizip II – the normal way to talk about the past in conversation.",
    body: `
<p>In spoken German and in informal e-mails, the past is usually expressed with the <b>Perfekt</b>: <b>haben</b> or <b>sein</b> (conjugated, position 2) + <b>Partizip II</b> (end).</p>
<p><b>sein</b> is used with:</p>
<ul>
<li>verbs of movement from A to B: <i>gehen, fahren, fliegen, kommen, laufen, umziehen</i></li>
<li>change of state: <i>aufstehen, einschlafen, aufwachen, sterben, werden, wachsen</i></li>
<li>and: <i>sein, bleiben, passieren, geschehen</i></li>
</ul>
<p>All other verbs (incl. all reflexive verbs and verbs with an accusative object) use <b>haben</b>.</p>
<p><b>Forming the Partizip II</b></p>
<ul>
<li>regular: <b>ge</b>-mach-<b>t</b>, <b>ge</b>-arbeit-<b>et</b></li>
<li>irregular: <b>ge</b>-schrieb-<b>en</b>, <b>ge</b>-gang-<b>en</b> (stem often changes – learn these!)</li>
<li>separable verbs: ein<b>ge</b>kauft, an<b>ge</b>rufen</li>
<li>no <i>ge-</i>: verbs ending in <b>-ieren</b> (telefoniert, studiert) and inseparable prefixes <b>be-, ver-, er-, ent-, emp-, ge-, miss-, zer-</b> (bezahlt, verstanden, erzählt)</li>
</ul>`,
    tables: [
      {
        caption: "Important irregular verbs",
        head: ["Infinitiv", "Perfekt", "English"],
        rows: [
          ["gehen", "ist gegangen", "go"],
          ["fahren", "ist gefahren", "drive, travel"],
          ["kommen", "ist gekommen", "come"],
          ["bleiben", "ist geblieben", "stay"],
          ["werden", "ist geworden", "become"],
          ["essen", "hat gegessen", "eat"],
          ["trinken", "hat getrunken", "drink"],
          ["schreiben", "hat geschrieben", "write"],
          ["finden", "hat gefunden", "find"],
          ["nehmen", "hat genommen", "take"],
          ["sprechen", "hat gesprochen", "speak"],
          ["helfen", "hat geholfen", "help"],
          ["bringen", "hat gebracht", "bring"],
          ["denken", "hat gedacht", "think"],
          ["wissen", "hat gewusst", "know"],
        ],
      },
    ],
    examples: [
      ["Ich habe gestern lange gearbeitet.", "I worked late yesterday."],
      ["Wir sind am Wochenende nach Dresden gefahren.", "We went to Dresden at the weekend."],
      ["Hast du schon den Vermieter angerufen?", "Have you called the landlord yet?"],
      ["Was ist passiert?", "What happened?"],
      ["Ich habe den Text nicht verstanden.", "I didn't understand the text."],
    ],
    mistakes: [
      ["Ich habe nach Hause gegangen.", "Ich bin nach Hause gegangen.", "Movement → sein."],
      ["Ich habe das gebezahlt.", "Ich habe das bezahlt.", "No ge- with inseparable prefix be-."],
      ["Er hat studiert Medizin.", "Er hat Medizin studiert.", "Partizip at the end."],
    ],
    quiz: [
      { q: "Wir ___ gestern ins Kino gegangen.", o: ["haben", "sind", "werden"], a: 1, why: "gehen = movement → sein." },
      { q: "Partizip II of „verstehen“?", o: ["geverstanden", "verstanden", "verstehtet"], a: 1, why: "Inseparable prefix ver- → no ge-." },
      { q: "Partizip II of „einkaufen“?", o: ["eingekauft", "geeinkauft", "einkaufte"], a: 0, why: "Separable: ge- goes between prefix and stem." },
      { q: "Ich ___ mich sehr gefreut.", o: ["bin", "habe", "hat"], a: 1, why: "Reflexive verbs always take haben." },
    ],
  },

  {
    id: "praeteritum",
    de: "Präteritum",
    en: "Simple past (written past)",
    summary: "Used in writing and stories – and in speech for sein, haben, modal verbs and a few others.",
    body: `
<p>The <b>Präteritum</b> is the typical past tense of written texts (newspapers, stories, reports). In conversation, people use it mainly with:</p>
<ul>
<li><b>sein</b> → war, <b>haben</b> → hatte</li>
<li><b>modal verbs</b> → konnte, musste, durfte, sollte, wollte, mochte</li>
<li><b>es gibt</b> → es gab, <b>wissen</b> → wusste, <b>werden</b> → wurde</li>
</ul>
<p><b>Regular verbs:</b> stem + <b>-te</b> + ending: ich mach<b>te</b>, du mach<b>test</b>, wir mach<b>ten</b>.<br>
<b>Irregular verbs</b> change the stem and have no -te: ich <b>ging</b>, ich <b>kam</b>, ich <b>fand</b>.<br>
Note: <b>ich</b> and <b>er/sie/es</b> have the same form (ich war – er war).</p>
<p>For telc B1 you mainly need to <b>recognise</b> Präteritum in reading texts, and use <i>war, hatte</i> and the modal verbs actively.</p>`,
    tables: [
      {
        caption: "sein, haben, können",
        head: ["", "sein", "haben", "können"],
        rows: [
          ["ich", "war", "hatte", "konnte"],
          ["du", "warst", "hattest", "konntest"],
          ["er/sie/es", "war", "hatte", "konnte"],
          ["wir", "waren", "hatten", "konnten"],
          ["ihr", "wart", "hattet", "konntet"],
          ["sie/Sie", "waren", "hatten", "konnten"],
        ],
      },
      {
        caption: "Frequent irregular forms",
        head: ["Infinitiv", "Präteritum", "Infinitiv", "Präteritum"],
        rows: [
          ["gehen", "ging", "kommen", "kam"],
          ["fahren", "fuhr", "finden", "fand"],
          ["geben", "gab", "nehmen", "nahm"],
          ["sehen", "sah", "sprechen", "sprach"],
          ["bleiben", "blieb", "schreiben", "schrieb"],
          ["stehen", "stand", "denken", "dachte"],
        ],
      },
    ],
    examples: [
      ["Gestern war ich krank und hatte Fieber.", "Yesterday I was ill and had a fever."],
      ["Als Kind wollte ich Pilot werden.", "As a child I wanted to become a pilot."],
      ["Früher gab es hier einen Supermarkt.", "There used to be a supermarket here."],
      ["Der Mann öffnete die Tür und ging hinaus.", "The man opened the door and went out."],
    ],
    mistakes: [
      ["Als Kind kannte ich gut schwimmen.", "Als Kind konnte ich gut schwimmen.", "kennen → kannte, können → konnte."],
      ["Er warte lange.", "Er wartete lange.", "Stems ending in -t/-d add -ete."],
    ],
    quiz: [
      { q: "Letztes Jahr ___ wir in Spanien.", o: ["sind", "waren", "wart"], a: 1, why: "wir → waren." },
      { q: "Ich ___ gestern nicht kommen, weil ich arbeiten musste.", o: ["kann", "konnte", "konntet"], a: 1, why: "Präteritum of können, ich-form." },
      { q: "Präteritum of „gehen“ (er)?", o: ["gehte", "ging", "gegangen"], a: 1, why: "Irregular: ging." },
      { q: "Früher ___ es hier viele Bäume.", o: ["gab", "gibt", "gebt"], a: 0, why: "es gibt → es gab." },
    ],
  },

  {
    id: "plusquam",
    de: "Plusquamperfekt",
    en: "Past perfect",
    summary: "hatte/war + Partizip II – something that happened before another past event.",
    body: `
<p>Use the <b>Plusquamperfekt</b> when you tell a story in the past and want to say that something happened <b>even earlier</b>.</p>
<p>Form: <b>hatte</b> / <b>war</b> (Präteritum of haben/sein) + <b>Partizip II</b>. The haben/sein choice is the same as in the Perfekt.</p>
<p>It is especially common with <b>nachdem</b>: <i>Nachdem ich gegessen <b>hatte</b>, ging ich spazieren.</i></p>`,
    tables: [
      {
        caption: "Forms",
        head: ["", "with haben", "with sein"],
        rows: [
          ["ich", "hatte gegessen", "war gefahren"],
          ["du", "hattest gegessen", "warst gefahren"],
          ["er/sie/es", "hatte gegessen", "war gefahren"],
          ["wir", "hatten gegessen", "waren gefahren"],
          ["sie/Sie", "hatten gegessen", "waren gefahren"],
        ],
      },
    ],
    examples: [
      ["Als ich am Bahnhof ankam, war der Zug schon abgefahren.", "When I arrived at the station, the train had already left."],
      ["Ich hatte den Schlüssel vergessen, deshalb konnte ich nicht hinein.", "I had forgotten the key, so I couldn't get in."],
      ["Nachdem wir die Wohnung besichtigt hatten, unterschrieben wir den Vertrag.", "After we had viewed the flat, we signed the contract."],
    ],
    mistakes: [
      ["Nachdem ich esse, gehe ich spazieren.", "Nachdem ich gegessen habe, gehe ich spazieren.", "After nachdem, use an earlier tense than in the main clause."],
    ],
    quiz: [
      { q: "Als wir ankamen, ___ der Film schon begonnen.", o: ["hat", "hatte", "war"], a: 1, why: "beginnen takes haben → hatte begonnen." },
      { q: "Nachdem er nach Hause ___ war, rief er mich an.", o: ["gekommen", "kommen", "kam"], a: 0, why: "war + Partizip II." },
      { q: "Which sentence uses the Plusquamperfekt?", o: ["Ich habe gegessen.", "Ich hatte gegessen.", "Ich aß."], a: 1, why: "hatte + Partizip II." },
    ],
  },

  {
    id: "futur",
    de: "Futur I",
    en: "Future tense",
    summary: "werden + infinitive – for plans, promises, predictions and assumptions.",
    body: `
<p>German often talks about the future with the <b>present tense + a time word</b>: <i>Morgen fahre ich nach Köln.</i></p>
<p>The <b>Futur I</b> (<b>werden</b> + infinitive at the end) is used for:</p>
<ul>
<li><b>plans and intentions</b>: <i>Ich werde nächstes Jahr studieren.</i></li>
<li><b>promises</b>: <i>Ich werde dich anrufen.</i></li>
<li><b>predictions</b>: <i>Es wird morgen regnen.</i></li>
<li><b>assumptions about now</b> (often with <i>wohl</i>, <i>wahrscheinlich</i>): <i>Er wird wohl krank sein.</i> = He's probably ill.</li>
</ul>`,
    tables: [
      {
        caption: "werden",
        head: ["", "werden", "Example"],
        rows: [
          ["ich", "werde", "Ich werde dir helfen."],
          ["du", "wirst", "Du wirst es schaffen."],
          ["er/sie/es", "wird", "Es wird kalt werden."],
          ["wir", "werden", "Wir werden umziehen."],
          ["ihr", "werdet", "Ihr werdet sehen."],
          ["sie/Sie", "werden", "Sie werden bald Post bekommen."],
        ],
      },
    ],
    examples: [
      ["Ich werde ab nächster Woche jeden Tag Deutsch lernen.", "From next week I'll study German every day."],
      ["Du wirst die Prüfung bestimmt bestehen.", "You'll definitely pass the exam."],
      ["Wo ist Anna? – Sie wird wohl noch im Büro sein.", "Where's Anna? – She's probably still at the office."],
    ],
    mistakes: [
      ["Ich werde morgen gehe zum Arzt.", "Ich werde morgen zum Arzt gehen.", "Infinitive at the end."],
      ["Er wird wohl krank.", "Er wird wohl krank sein.", "Don't forget the infinitive."],
    ],
    quiz: [
      { q: "Wir ___ im Sommer nach Italien fahren.", o: ["wird", "werden", "werdet"], a: 1, why: "wir → werden." },
      { q: "„Er wird wohl im Stau stehen.“ means …", o: ["He will stand in a traffic jam.", "He's probably stuck in traffic.", "He was in a traffic jam."], a: 1, why: "werden + wohl = assumption about now." },
      { q: "Choose the correct word order.", o: ["Ich werde dich anrufen morgen.", "Ich werde dich morgen anrufen.", "Ich anrufen werde dich morgen."], a: 1, why: "Infinitive at the end." },
    ],
  },

  {
    id: "modal",
    de: "Modalverben",
    en: "Modal verbs",
    summary: "können, müssen, dürfen, sollen, wollen, möchten – modal verb in position 2, infinitive at the end.",
    body: `
<p>Modal verbs change the meaning of the main verb, which goes to the <b>end</b> as an infinitive (without <i>zu</i>).</p>
<ul>
<li><b>können</b> – ability, possibility: <i>Ich kann gut kochen.</i></li>
<li><b>müssen</b> – necessity: <i>Ich muss arbeiten.</i></li>
<li><b>dürfen</b> – permission: <i>Hier darf man parken.</i></li>
<li><b>sollen</b> – someone else's wish, advice, rule; reported info: <i>Der Arzt sagt, ich soll mehr schlafen.</i> / <i>Morgen soll es regnen.</i></li>
<li><b>wollen</b> – own will, plan: <i>Ich will Ärztin werden.</i></li>
<li><b>möchten</b> – polite wish: <i>Ich möchte einen Kaffee.</i> (past: <i>wollte</i>)</li>
</ul>
<p><b>Careful:</b> <i>nicht müssen</i> = don't have to; <i>nicht dürfen</i> = must not.<br>
<i>Du musst nicht kommen.</i> (it's not necessary) ↔ <i>Du darfst nicht kommen.</i> (it's forbidden)</p>
<p><b>Präteritum</b> (no umlaut!): konnte, musste, durfte, sollte, wollte, mochte.</p>`,
    tables: [
      {
        caption: "Present tense",
        head: ["", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
        rows: [
          ["ich", "kann", "muss", "darf", "soll", "will", "möchte"],
          ["du", "kannst", "musst", "darfst", "sollst", "willst", "möchtest"],
          ["er/sie/es", "kann", "muss", "darf", "soll", "will", "möchte"],
          ["wir", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
          ["ihr", "könnt", "müsst", "dürft", "sollt", "wollt", "möchtet"],
          ["sie/Sie", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
        ],
      },
    ],
    examples: [
      ["Kannst du mir bitte helfen?", "Can you help me, please?"],
      ["Am Sonntag muss ich nicht arbeiten.", "I don't have to work on Sunday."],
      ["Im Krankenhaus darf man nicht rauchen.", "You're not allowed to smoke in the hospital."],
      ["Ich sollte eigentlich mehr Sport machen.", "I really ought to do more sport."],
      ["Gestern konnte ich nicht schlafen.", "I couldn't sleep yesterday."],
    ],
    mistakes: [
      ["Ich kann zu schwimmen.", "Ich kann schwimmen.", "No zu after modal verbs."],
      ["Er muss morgen arbeitet.", "Er muss morgen arbeiten.", "Main verb stays in the infinitive."],
      ["Gestern könnte ich nicht kommen.", "Gestern konnte ich nicht kommen.", "konnte = could (past), könnte = could (hypothetical)."],
    ],
    quiz: [
      { q: "Hier ___ man nicht parken. (it's forbidden)", o: ["muss", "darf", "soll"], a: 1, why: "nicht dürfen = not allowed." },
      { q: "Du ___ nicht mitkommen, wenn du keine Lust hast. (not necessary)", o: ["musst", "darfst", "willst"], a: 0, why: "nicht müssen = don't have to." },
      { q: "Der Arzt hat gesagt, ich ___ weniger Kaffee trinken.", o: ["soll", "will", "darf"], a: 0, why: "Advice from another person → sollen." },
      { q: "Präteritum: Als Kind ___ ich nicht schwimmen.", o: ["könnte", "konnte", "kann"], a: 1, why: "Past ability → konnte." },
    ],
  },

  {
    id: "reflexiv",
    de: "Reflexive Verben",
    en: "Reflexive verbs",
    summary: "sich freuen, sich treffen … – the reflexive pronoun refers back to the subject.",
    body: `
<p>Reflexive verbs need a <b>reflexive pronoun</b> that refers back to the subject: <i>Ich freue <b>mich</b>.</i></p>
<p>Normally the pronoun is <b>accusative</b>. If the sentence already has another accusative object, the reflexive pronoun is <b>dative</b>:<br>
<i>Ich wasche <b>mich</b>.</i> ↔ <i>Ich wasche <b>mir</b> die Hände.</i></p>
<p>Only <b>ich</b> and <b>du</b> have different accusative/dative forms. For er/sie/es/sie/Sie it is always <b>sich</b>.</p>
<p>Common B1 reflexive verbs: <i>sich anmelden, sich ärgern, sich ausruhen, sich bedanken, sich beeilen, sich bewerben, sich beschweren, sich entscheiden, sich erinnern, sich erkälten, sich freuen, sich fühlen, sich gewöhnen, sich interessieren, sich kümmern, sich treffen, sich unterhalten, sich verabreden, sich vorstellen</i>.</p>
<p>Reflexive verbs always form the Perfekt with <b>haben</b>.</p>`,
    tables: [
      {
        caption: "Reflexive pronouns",
        head: ["", "Akkusativ", "Dativ"],
        rows: [
          ["ich", "mich", "mir"],
          ["du", "dich", "dir"],
          ["er/sie/es", "sich", "sich"],
          ["wir", "uns", "uns"],
          ["ihr", "euch", "euch"],
          ["sie/Sie", "sich", "sich"],
        ],
      },
    ],
    examples: [
      ["Ich habe mich erkältet.", "I've caught a cold."],
      ["Kannst du dir das vorstellen?", "Can you imagine that?"],
      ["Wir treffen uns um acht vor dem Kino.", "We're meeting at eight in front of the cinema."],
      ["Ich muss mich beeilen.", "I have to hurry."],
      ["Ich habe mir ein neues Handy gekauft.", "I bought myself a new phone."],
    ],
    mistakes: [
      ["Ich freue auf das Wochenende.", "Ich freue mich auf das Wochenende.", "Don't forget the pronoun."],
      ["Ich wasche mich die Hände.", "Ich wasche mir die Hände.", "Second object → dative pronoun."],
      ["Ich bin mich verletzt.", "Ich habe mich verletzt.", "Reflexive verbs → haben."],
    ],
    quiz: [
      { q: "Wir müssen ___ beeilen.", o: ["sich", "uns", "euch"], a: 1, why: "wir → uns." },
      { q: "Du hast ___ die Haare geschnitten?", o: ["dich", "dir", "sich"], a: 1, why: "die Haare is the accusative object → dative pronoun dir." },
      { q: "Er interessiert ___ für Politik.", o: ["ihn", "sich", "ihm"], a: 1, why: "3rd person → sich." },
      { q: "Ich ___ mich gestern sehr geärgert.", o: ["bin", "habe", "hatte gehabt"], a: 1, why: "Reflexive → haben." },
    ],
  },

  {
    id: "verbpraep",
    de: "Verben mit Präpositionen",
    en: "Verbs with prepositions + da-/wo-words",
    summary: "warten auf, sich freuen über … – learn verb, preposition and case together.",
    body: `
<p>Many verbs have a fixed preposition. The preposition determines the case. Always learn them as a unit: <b>warten auf + Akk.</b></p>
<p><b>da- / wo- compounds</b> replace a preposition + <b>thing/idea</b>:</p>
<ul>
<li>statement: <i>Ich warte auf den Bus.</i> → <i>Ich warte <b>darauf</b>.</i></li>
<li>question: <i><b>Worauf</b> wartest du?</i></li>
<li>add <b>-r-</b> before a vowel: da<b>r</b>auf, wo<b>r</b>über, da<b>r</b>an – but damit, davon, wofür.</li>
<li>For <b>people</b> use preposition + pronoun: <i>Ich warte auf <b>ihn</b>. Auf <b>wen</b> wartest du?</i></li>
<li>da-words can also point forward to a clause: <i>Ich freue mich <b>darauf</b>, dich zu sehen.</i></li>
</ul>
<p><b>sich freuen auf</b> = look forward to (future) · <b>sich freuen über</b> = be happy about (now/past).</p>`,
    tables: [
      {
        caption: "Important verbs (A = Akkusativ, D = Dativ)",
        head: ["Verb", "Prep. + case", "Example"],
        rows: [
          ["warten", "auf + A", "Ich warte auf den Bus."],
          ["sich freuen", "auf + A", "Ich freue mich auf den Urlaub."],
          ["sich freuen", "über + A", "Ich freue mich über das Geschenk."],
          ["denken", "an + A", "Ich denke oft an dich."],
          ["sich erinnern", "an + A", "Erinnerst du dich an ihn?"],
          ["sich gewöhnen", "an + A", "Ich gewöhne mich an das Wetter."],
          ["sich interessieren", "für + A", "Sie interessiert sich für Kunst."],
          ["sich kümmern", "um + A", "Wer kümmert sich um den Hund?"],
          ["sich bewerben", "um + A", "Ich bewerbe mich um die Stelle."],
          ["bitten", "um + A", "Ich bitte Sie um Hilfe."],
          ["sich beschweren", "über + A", "Er beschwert sich über den Lärm."],
          ["sich ärgern", "über + A", "Ich ärgere mich über die Verspätung."],
          ["sprechen", "über + A / mit + D", "Wir sprechen mit dem Chef über das Projekt."],
          ["teilnehmen", "an + D", "Ich nehme an dem Kurs teil."],
          ["Angst haben", "vor + D", "Sie hat Angst vor Hunden."],
          ["abhängen", "von + D", "Das hängt vom Wetter ab."],
          ["sich verabschieden", "von + D", "Ich verabschiede mich von allen."],
          ["gehören", "zu + D", "Das gehört zu meinen Aufgaben."],
          ["achten", "auf + A", "Achten Sie auf die Rechtschreibung."],
          ["sich bedanken", "für + A / bei + D", "Ich bedanke mich bei Ihnen für die Hilfe."],
        ],
      },
    ],
    examples: [
      ["Worüber hast du dich geärgert? – Über meinen Nachbarn.", "What were you annoyed about? – My neighbour."],
      ["Ich habe nicht daran gedacht.", "I didn't think of it."],
      ["Mit wem hast du gesprochen?", "Who did you talk to?"],
      ["Ich freue mich darauf, dich bald zu sehen.", "I'm looking forward to seeing you soon."],
    ],
    mistakes: [
      ["Ich warte für den Bus.", "Ich warte auf den Bus.", "Learn the fixed preposition."],
      ["Auf was wartest du?", "Worauf wartest du?", "„Auf was“ is colloquial – use wo(r)- in the exam."],
      ["Ich denke an ihn (das Problem).", "Ich denke daran.", "For things use da-; ihn only for people."],
    ],
    quiz: [
      { q: "Ich interessiere mich ___ Fotografie.", o: ["an", "für", "über"], a: 1, why: "sich interessieren für + A." },
      { q: "___ freust du dich? – Auf die Ferien.", o: ["Worauf", "Wofür", "Auf wen"], a: 0, why: "Thing → wo + r + auf." },
      { q: "Ich nehme ___ Kurs teil.", o: ["an den", "an dem", "auf dem"], a: 1, why: "teilnehmen an + Dativ." },
      { q: "Erinnerst du dich an Peter? – Ja, ich erinnere mich gut ___.", o: ["daran", "an ihn", "an ihm"], a: 1, why: "Person → preposition + pronoun (Akk)." },
    ],
  },

  {
    id: "wechselpraep",
    de: "Wechselpräpositionen",
    en: "Two-way prepositions",
    summary: "in, an, auf … – Wohin? → Akkusativ, Wo? → Dativ.",
    body: `
<p>Nine prepositions take either accusative or dative: <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b>.</p>
<ul>
<li><b>Wohin?</b> (movement to a new place) → <b>Akkusativ</b>: <i>Ich lege das Buch auf <b>den</b> Tisch.</i></li>
<li><b>Wo?</b> (location, no change of place) → <b>Dativ</b>: <i>Das Buch liegt auf <b>dem</b> Tisch.</i></li>
</ul>
<p>Typical verb pairs:</p>
<ul>
<li>legen (A) ↔ liegen (D)</li>
<li>stellen (A) ↔ stehen (D)</li>
<li>setzen (A) ↔ sitzen (D)</li>
<li>hängen (A, hat gehängt) ↔ hängen (D, hat gehangen)</li>
</ul>
<p>Contractions: in + das = <b>ins</b>, in + dem = <b>im</b>, an + das = <b>ans</b>, an + dem = <b>am</b>.</p>
<p>Also used for time: <b>vor</b> + D (vor einer Woche), <b>in</b> + D (in zwei Tagen), <b>an</b> + D (am Montag).</p>`,
    tables: [
      {
        caption: "Articles",
        head: ["", "der", "die", "das", "Plural"],
        rows: [
          ["Wohin? (Akk.)", "in den", "in die", "ins", "in die"],
          ["Wo? (Dat.)", "im", "in der", "im", "in den …n"],
        ],
      },
    ],
    examples: [
      ["Ich gehe ins Kino. – Ich bin im Kino.", "I'm going to the cinema. – I'm at the cinema."],
      ["Stell die Flasche bitte in den Kühlschrank.", "Please put the bottle in the fridge."],
      ["Die Flasche steht im Kühlschrank.", "The bottle is in the fridge."],
      ["Wir hängen das Bild an die Wand.", "We're hanging the picture on the wall."],
      ["Vor einer Woche war ich beim Arzt.", "A week ago I was at the doctor's."],
    ],
    mistakes: [
      ["Ich gehe im Park.", "Ich gehe in den Park.", "Direction → accusative."],
      ["Das Handy liegt auf den Tisch.", "Das Handy liegt auf dem Tisch.", "liegen = location → dative."],
    ],
    quiz: [
      { q: "Ich lege die Zeitung auf ___ Sofa.", o: ["dem", "das", "den"], a: 1, why: "legen → Wohin? → Akk. das Sofa." },
      { q: "Die Kinder spielen in ___ Garten.", o: ["den", "dem", "der"], a: 1, why: "Wo? → Dativ, der Garten → dem." },
      { q: "Wir fahren morgen an ___ Meer.", o: ["dem", "das", "der"], a: 1, why: "Direction → Akk. das Meer (ans Meer)." },
      { q: "Das Bild ___ an der Wand.", o: ["hängt", "hängt sich", "hängen"], a: 0, why: "Location: Das Bild hängt an der Wand." },
    ],
  },

  {
    id: "genitiv",
    de: "Genitiv",
    en: "Genitive case & genitive prepositions",
    summary: "des/der – possession and prepositions like wegen, trotz, während.",
    body: `
<p>The <b>Genitiv</b> shows possession (<i>das Auto <b>meines Vaters</b></i>) and follows some prepositions. In speech, people often replace it with <i>von + Dativ</i>, but in written texts (and telc reading tasks) it is common.</p>
<ul>
<li>Masculine & neuter: <b>des</b> + noun <b>-s / -es</b>: des Mann<b>es</b>, des Kind<b>es</b>, des Auto<b>s</b></li>
<li>Feminine & plural: <b>der</b> (no ending on the noun)</li>
<li>Names: <b>Annas</b> Wohnung, <b>Peters</b> Auto (no apostrophe!)</li>
</ul>
<p><b>Prepositions with Genitiv:</b></p>
<ul>
<li><b>wegen</b> – because of: <i>wegen des Regens</i></li>
<li><b>trotz</b> – despite: <i>trotz der Kälte</i></li>
<li><b>während</b> – during: <i>während des Urlaubs</i></li>
<li><b>statt / anstatt</b> – instead of: <i>statt eines Briefes</i></li>
<li><b>innerhalb / außerhalb</b> – within / outside: <i>innerhalb einer Woche</i></li>
</ul>`,
    tables: [
      {
        caption: "Genitive articles",
        head: ["", "maskulin", "feminin", "neutral", "Plural"],
        rows: [
          ["definite", "des Tisches", "der Stadt", "des Kindes", "der Kinder"],
          ["indefinite", "eines Tisches", "einer Stadt", "eines Kindes", "—"],
          ["possessive", "meines Vaters", "meiner Mutter", "meines Kindes", "meiner Eltern"],
        ],
      },
    ],
    examples: [
      ["Das ist das Fahrrad meines Bruders.", "That is my brother's bike."],
      ["Wegen des Streiks fahren heute keine Züge.", "Because of the strike there are no trains today."],
      ["Trotz der hohen Miete sind wir in die Wohnung gezogen.", "Despite the high rent we moved into the flat."],
      ["Während der Arbeitszeit darf man nicht privat telefonieren.", "You're not allowed to make private calls during working hours."],
    ],
    mistakes: [
      ["wegen dem Wetter (spoken)", "wegen des Wetters", "Use the genitive in writing."],
      ["Anna's Wohnung", "Annas Wohnung", "No apostrophe in German."],
    ],
    quiz: [
      { q: "Wegen ___ Unfalls gibt es Stau.", o: ["dem", "des", "der"], a: 1, why: "der Unfall → des Unfalls." },
      { q: "Trotz ___ Regens gehen wir spazieren.", o: ["des", "dem", "den"], a: 0, why: "trotz + Genitiv: des Regens." },
      { q: "Die Wohnung ___ Freundin ist sehr schön.", o: ["meine", "meiner", "meines"], a: 1, why: "feminine genitive → meiner." },
      { q: "Während ___ Pause trinke ich Kaffee.", o: ["der", "die", "des"], a: 0, why: "die Pause → der Pause (Gen. feminine)." },
    ],
  },

  {
    id: "ndekl",
    de: "n-Deklination",
    en: "Weak masculine nouns",
    summary: "der Kollege → den/dem/des Kollegen – some masculine nouns add -(e)n.",
    body: `
<p>A group of <b>masculine</b> nouns adds <b>-n / -en</b> in all cases <b>except nominative singular</b>.</p>
<p>Which nouns?</p>
<ul>
<li>masculine nouns ending in <b>-e</b> (mostly people/animals): der Kollege, der Kunde, der Junge, der Neffe, der Löwe</li>
<li>nouns ending in <b>-ent, -ant, -ist, -at, -oge</b>: der Student, der Praktikant, der Polizist, der Soldat, der Biologe</li>
<li>some others: <b>der Herr</b> (den Herrn), <b>der Mensch</b>, <b>der Nachbar</b>, <b>der Bauer</b></li>
</ul>
<p>Special: <b>der Name</b> → des Namens, den Namen.</p>`,
    tables: [
      {
        caption: "der Kollege / der Mensch",
        head: ["", "Singular", "Plural"],
        rows: [
          ["Nominativ", "der Kollege / der Mensch", "die Kollegen / die Menschen"],
          ["Akkusativ", "den Kollegen / den Menschen", "die Kollegen / die Menschen"],
          ["Dativ", "dem Kollegen / dem Menschen", "den Kollegen / den Menschen"],
          ["Genitiv", "des Kollegen / des Menschen", "der Kollegen / der Menschen"],
        ],
      },
    ],
    examples: [
      ["Ich frage meinen Kollegen.", "I'll ask my colleague."],
      ["Der Verkäufer hilft dem Kunden.", "The salesperson helps the customer."],
      ["Kennst du den neuen Studenten?", "Do you know the new student?"],
      ["Sehr geehrter Herr Schmidt, ich schreibe Herrn Becker eine E-Mail.", "Dear Mr Schmidt, I'm writing Mr Becker an e-mail."],
    ],
    mistakes: [
      ["Ich habe den Nachbar gesehen.", "Ich habe den Nachbarn gesehen.", "Nachbar is n-declension."],
      ["Ich spreche mit dem Kunde.", "Ich spreche mit dem Kunden.", "Dative singular also needs -n."],
    ],
    quiz: [
      { q: "Kennst du den ___? (Student)", o: ["Student", "Studenten", "Studentes"], a: 1, why: "Akkusativ → den Studenten." },
      { q: "Ich gebe dem ___ die Rechnung. (Kunde)", o: ["Kunde", "Kunden", "Kundes"], a: 1, why: "Dativ → dem Kunden." },
      { q: "Which noun is NOT n-declension?", o: ["der Kollege", "der Lehrer", "der Polizist"], a: 1, why: "der Lehrer → den Lehrer (normal)." },
    ],
  },

  {
    id: "adjektiv",
    de: "Adjektivdeklination",
    en: "Adjective endings",
    summary: "der neue Job, ein neuer Job, neuer Job – endings depend on the article.",
    body: `
<p>An adjective <b>before a noun</b> needs an ending. (After <i>sein/werden</i> it has no ending: <i>Der Job ist neu.</i>)</p>
<p>There are three patterns:</p>
<ul>
<li><b>After der/die/das</b> (and dieser, jeder, welcher, alle): mostly <b>-e</b> or <b>-en</b>. Simple rule: Nominativ singular + Akkusativ feminine/neuter → <b>-e</b>; everything else → <b>-en</b>.</li>
<li><b>After ein/kein/mein …</b>: same as above, except where the article has no ending (Nom. m. <i>ein</i>, Nom./Akk. n. <i>ein</i>) – then the adjective shows the gender: <i>ein neu<b>er</b> Job, ein neu<b>es</b> Auto</i>.</li>
<li><b>No article</b>: the adjective takes the ending of the definite article: <i>mit frisch<b>em</b> Obst (dem), kalt<b>es</b> Wasser (das), gut<b>e</b> Ideen (die)</i>. Exception: Genitiv m./n. → -en.</li>
</ul>`,
    tables: [
      {
        caption: "1) After definite article",
        head: ["", "m", "f", "n", "Pl"],
        rows: [
          ["Nom", "der neue Job", "die neue Stelle", "das neue Auto", "die neuen Jobs"],
          ["Akk", "den neuen Job", "die neue Stelle", "das neue Auto", "die neuen Jobs"],
          ["Dat", "dem neuen Job", "der neuen Stelle", "dem neuen Auto", "den neuen Jobs"],
          ["Gen", "des neuen Jobs", "der neuen Stelle", "des neuen Autos", "der neuen Jobs"],
        ],
      },
      {
        caption: "2) After indefinite / possessive article",
        head: ["", "m", "f", "n", "Pl (meine/keine)"],
        rows: [
          ["Nom", "ein neuer Job", "eine neue Stelle", "ein neues Auto", "meine neuen Jobs"],
          ["Akk", "einen neuen Job", "eine neue Stelle", "ein neues Auto", "meine neuen Jobs"],
          ["Dat", "einem neuen Job", "einer neuen Stelle", "einem neuen Auto", "meinen neuen Jobs"],
          ["Gen", "eines neuen Jobs", "einer neuen Stelle", "eines neuen Autos", "meiner neuen Jobs"],
        ],
      },
      {
        caption: "3) No article",
        head: ["", "m", "f", "n", "Pl"],
        rows: [
          ["Nom", "guter Kaffee", "frische Milch", "kaltes Wasser", "neue Jobs"],
          ["Akk", "guten Kaffee", "frische Milch", "kaltes Wasser", "neue Jobs"],
          ["Dat", "gutem Kaffee", "frischer Milch", "kaltem Wasser", "neuen Jobs"],
          ["Gen", "guten Kaffees", "frischer Milch", "kalten Wassers", "neuer Jobs"],
        ],
      },
    ],
    examples: [
      ["Ich suche eine günstige Wohnung mit einem großen Balkon.", "I'm looking for an affordable flat with a big balcony."],
      ["Der neue Kollege ist sehr nett.", "The new colleague is very nice."],
      ["Ich trinke morgens schwarzen Tee mit warmer Milch.", "In the morning I drink black tea with warm milk."],
      ["Das ist ein schönes Geschenk!", "That's a lovely present!"],
    ],
    mistakes: [
      ["ein neue Auto", "ein neues Auto", "After 'ein' (neuter) the adjective shows the gender: -es."],
      ["mit einem großer Balkon", "mit einem großen Balkon", "Dative → -en."],
      ["Die Wohnung ist schöne.", "Die Wohnung ist schön.", "No ending after sein."],
    ],
    quiz: [
      { q: "Ich habe einen ___ Laptop gekauft. (neu)", o: ["neue", "neuen", "neuer"], a: 1, why: "Akk. m. → -en." },
      { q: "Das ist ein ___ Buch. (interessant)", o: ["interessante", "interessanter", "interessantes"], a: 2, why: "ein + neuter Nom. → -es." },
      { q: "Wir wohnen in der ___ Wohnung. (klein)", o: ["kleinen", "kleine", "kleiner"], a: 0, why: "Dativ → -en." },
      { q: "Ich trinke gern ___ Wasser. (kalt, no article)", o: ["kalte", "kaltes", "kalten"], a: 1, why: "das Wasser → -es." },
    ],
  },

  {
    id: "komparativ",
    de: "Komparativ & Superlativ",
    en: "Comparative & superlative",
    summary: "schnell – schneller – am schnellsten; „als“ for differences, „wie“ for equality.",
    body: `
<ul>
<li><b>Komparativ</b>: adjective + <b>-er</b>: schnell → schnell<b>er</b></li>
<li><b>Superlativ</b>: <b>am</b> + adjective + <b>-sten</b>: am schnell<b>sten</b> (after -t, -d, -s, -ß, -z: <b>-esten</b>: am ält<b>esten</b>)</li>
<li>Many one-syllable adjectives get an <b>umlaut</b>: alt – älter, jung – jünger, groß – größer, kurz – kürzer, warm – wärmer, lang – länger</li>
<li>Comparing different things: <b>Komparativ + als</b> – <i>Berlin ist größer <b>als</b> Leipzig.</i></li>
<li>Equal things: <b>(genau)so + Adjektiv + wie</b> – <i>Ich bin so groß <b>wie</b> mein Bruder.</i></li>
<li>Before a noun, comparative and superlative take normal adjective endings: <i>der älter<b>e</b> Bruder, das best<b>e</b> Restaurant</i>.</li>
</ul>`,
    tables: [
      {
        caption: "Irregular forms",
        head: ["Grundform", "Komparativ", "Superlativ"],
        rows: [
          ["gut", "besser", "am besten"],
          ["viel", "mehr", "am meisten"],
          ["gern", "lieber", "am liebsten"],
          ["hoch", "höher", "am höchsten"],
          ["nah", "näher", "am nächsten"],
          ["teuer", "teurer", "am teuersten"],
        ],
      },
    ],
    examples: [
      ["Mit dem Zug ist es schneller als mit dem Bus.", "It's faster by train than by bus."],
      ["Ich trinke lieber Tee als Kaffee.", "I prefer tea to coffee."],
      ["Im Juli ist es am heißesten.", "It's hottest in July."],
      ["Die neue Wohnung ist nicht so teuer wie die alte.", "The new flat isn't as expensive as the old one."],
      ["Das ist der schönste Tag meines Lebens.", "This is the most beautiful day of my life."],
    ],
    mistakes: [
      ["Er ist größer wie ich.", "Er ist größer als ich.", "Komparativ + als."],
      ["Das ist mehr besser.", "Das ist besser.", "No 'mehr' before the comparative."],
      ["Ich esse am liebste Pizza.", "Ich esse am liebsten Pizza.", "am … -sten."],
    ],
    quiz: [
      { q: "Mein Bruder ist ___ als ich.", o: ["alter", "älter", "am ältesten"], a: 1, why: "alt → älter." },
      { q: "Ich bin genauso alt ___ du.", o: ["als", "wie", "dass"], a: 1, why: "Equality → so … wie." },
      { q: "Was machst du ___? – Lesen.", o: ["am liebsten", "am gernsten", "gerner"], a: 0, why: "gern – lieber – am liebsten." },
      { q: "Das ist das ___ Hotel in der Stadt. (teuer)", o: ["teuerste", "teuersten", "teureste"], a: 0, why: "das + Superlativ + -e: das teuerste Hotel." },
    ],
  },
];
