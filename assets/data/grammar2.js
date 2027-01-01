// Grammar lessons, part 2 (clauses, connectors, Konjunktiv II, Passiv, lassen).
export const GRAMMAR_2 = [
  {
    id: "nebensatz",
    de: "Nebensätze: weil, dass, obwohl, wenn, als …",
    en: "Subordinate clauses",
    summary: "After weil, dass, obwohl, ob, wenn, als, falls the conjugated verb goes to the end.",
    body: `
<p>A subordinate clause starts with a conjunction and the <b>conjugated verb goes to the end</b>. There is always a <b>comma</b> between main clause and Nebensatz.</p>
<ul>
<li><b>weil / da</b> – because: <i>…, weil ich krank <b>bin</b>.</i></li>
<li><b>obwohl</b> – although: <i>…, obwohl es <b>regnet</b>.</i></li>
<li><b>dass</b> – that: <i>Ich glaube, dass er Recht <b>hat</b>.</i></li>
<li><b>ob</b> – whether (yes/no): <i>Ich weiß nicht, ob er <b>kommt</b>.</i></li>
<li><b>wenn</b> – if / whenever / when (present & future): <i>Wenn ich Zeit <b>habe</b>, komme ich.</i></li>
<li><b>als</b> – when (a <b>single</b> event in the past): <i>Als ich 18 <b>war</b>, bin ich nach Berlin gezogen.</i></li>
<li><b>falls</b> – in case: <i>Falls du Fragen <b>hast</b>, ruf mich an.</i></li>
</ul>
<p><b>Separable verbs</b> are joined again at the end: <i>…, weil ich früh <b>aufstehe</b>.</i><br>
<b>Two verbs</b>: the conjugated one is last: <i>…, weil ich arbeiten <b>muss</b>. / …, weil ich lange gearbeitet <b>habe</b>.</i></p>
<p><b>weil vs. denn:</b> <i>denn</i> has normal word order (verb in position 2): <i>Ich bleibe zu Hause, denn ich <b>bin</b> krank.</i></p>`,
    tables: [
      {
        caption: "Main clause first or Nebensatz first",
        head: ["Order", "Example"],
        rows: [
          ["Hauptsatz + Nebensatz", "Ich komme nicht, weil ich krank bin."],
          ["Nebensatz + Hauptsatz", "Weil ich krank bin, komme ich nicht."],
          ["wenn (repeated past)", "Immer wenn ich bei Oma war, hat sie Kuchen gebacken."],
          ["als (once in the past)", "Als ich in Deutschland ankam, sprach ich kein Deutsch."],
        ],
      },
    ],
    examples: [
      ["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", "I'm learning German because I want to work in Germany."],
      ["Obwohl ich müde war, bin ich zum Kurs gegangen.", "Although I was tired, I went to the class."],
      ["Ich hoffe, dass du bald wieder gesund bist.", "I hope that you'll be well again soon."],
      ["Als ich klein war, wohnten wir auf dem Land.", "When I was little, we lived in the countryside."],
      ["Falls der Zug Verspätung hat, nehme ich ein Taxi.", "In case the train is late, I'll take a taxi."],
    ],
    mistakes: [
      ["…, weil ich habe keine Zeit.", "…, weil ich keine Zeit habe.", "Verb at the end."],
      ["Wenn ich ein Kind war, …", "Als ich ein Kind war, …", "Single period in the past → als."],
      ["Weil ich krank bin, ich bleibe zu Hause.", "Weil ich krank bin, bleibe ich zu Hause.", "Main clause starts with its verb."],
    ],
    quiz: [
      { q: "Ich gehe heute nicht zur Arbeit, weil ich ___.", o: ["bin krank", "krank bin", "krank sein"], a: 1, why: "Verb at the end." },
      { q: "___ ich gestern nach Hause kam, war niemand da.", o: ["Wenn", "Als", "Ob"], a: 1, why: "One event in the past → als." },
      { q: "Weißt du, ___ der Supermarkt heute geöffnet ist?", o: ["dass", "ob", "wenn"], a: 1, why: "Yes/no question → ob." },
      { q: "Ich bleibe zu Hause, ___ ich bin müde.", o: ["weil", "denn", "obwohl"], a: 1, why: "Verb in position 2 → denn." },
    ],
  },

  {
    id: "konnektor",
    de: "Konnektoren: deshalb, trotzdem, sonst …",
    en: "Connecting adverbs (verb in position 2)",
    summary: "deshalb, deswegen, trotzdem, sonst, außerdem take position 1 – the verb follows directly.",
    body: `
<p>These words connect two main clauses. They occupy <b>position 1</b>, so the <b>verb comes right after</b> and the subject follows it.</p>
<ul>
<li><b>deshalb / deswegen / darum / daher</b> – that's why, so: <i>Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.</i></li>
<li><b>trotzdem</b> – nevertheless: <i>Es regnet, <b>trotzdem gehen</b> wir spazieren.</i></li>
<li><b>sonst</b> – otherwise: <i>Beeil dich, <b>sonst verpassen</b> wir den Zug.</i></li>
<li><b>außerdem</b> – besides, in addition: <i>Die Wohnung ist groß. <b>Außerdem hat</b> sie einen Balkon.</i></li>
<li><b>dann / danach</b> – then / after that</li>
</ul>
<p>Compare with <b>position-0 conjunctions</b> (no effect on word order): <b>und, aber, oder, denn, sondern</b> (“ADUSO”): <i>Ich bin krank, <b>und</b> ich <b>bleibe</b> zu Hause.</i></p>
<p>Compare <b>weil ↔ deshalb</b> and <b>obwohl ↔ trotzdem</b>:</p>`,
    tables: [
      {
        caption: "Same meaning, different word order",
        head: ["Nebensatz (verb at end)", "Konnektor (verb position 2)"],
        rows: [
          ["Weil ich krank bin, bleibe ich zu Hause.", "Ich bin krank, deshalb bleibe ich zu Hause."],
          ["Obwohl es regnet, gehen wir raus.", "Es regnet, trotzdem gehen wir raus."],
          ["Wenn du nicht lernst, bestehst du nicht.", "Lern, sonst bestehst du nicht."],
        ],
      },
    ],
    examples: [
      ["Der Bus kam nicht, deswegen bin ich zu spät gekommen.", "The bus didn't come, that's why I was late."],
      ["Ich war sehr müde, trotzdem habe ich weitergearbeitet.", "I was very tired; nevertheless, I kept working."],
      ["Nimm einen Regenschirm mit, sonst wirst du nass.", "Take an umbrella, otherwise you'll get wet."],
      ["Der Job ist interessant. Außerdem ist das Gehalt gut.", "The job is interesting. In addition, the salary is good."],
    ],
    mistakes: [
      ["…, deshalb ich bleibe zu Hause.", "…, deshalb bleibe ich zu Hause.", "Verb directly after deshalb."],
      ["…, trotzdem ich gehe.", "…, trotzdem gehe ich.", "Same rule for trotzdem."],
    ],
    quiz: [
      { q: "Ich habe Hunger, deshalb ___.", o: ["ich esse etwas", "esse ich etwas", "etwas ich esse"], a: 1, why: "Verb in position 2." },
      { q: "Es ist kalt, ___ gehe ich ohne Jacke raus.", o: ["deshalb", "trotzdem", "sonst"], a: 1, why: "Contrast → trotzdem." },
      { q: "Wir müssen uns beeilen, ___ kommen wir zu spät.", o: ["sonst", "außerdem", "deshalb"], a: 0, why: "Otherwise → sonst." },
      { q: "Which word does NOT change the word order?", o: ["deshalb", "denn", "trotzdem"], a: 1, why: "denn is a position-0 conjunction." },
    ],
  },

  {
    id: "zweiteilig",
    de: "Zweiteilige Konnektoren",
    en: "Two-part connectors",
    summary: "entweder … oder, weder … noch, sowohl … als auch, nicht nur … sondern auch, zwar … aber, je … desto.",
    body: `
<ul>
<li><b>sowohl … als auch</b> – both … and</li>
<li><b>nicht nur … sondern auch</b> – not only … but also</li>
<li><b>entweder … oder</b> – either … or</li>
<li><b>weder … noch</b> – neither … nor (already negative – no <i>nicht</i>!)</li>
<li><b>zwar … aber</b> – it's true that … but</li>
<li><b>einerseits … andererseits</b> – on the one hand … on the other hand</li>
<li><b>je + Komparativ …, desto/umso + Komparativ …</b> – the more …, the more …<br>
The <i>je</i>-part is a Nebensatz (verb at the end); after <i>desto</i> + comparative the verb follows: <i>Je mehr ich übe, <b>desto besser spreche</b> ich.</i></li>
</ul>
<p>These connectors are popular in the telc <b>Sprachbausteine</b> and great for Sprechen Teil 2 (giving your opinion).</p>`,
    tables: [],
    examples: [
      ["Ich spreche sowohl Englisch als auch Arabisch.", "I speak both English and Arabic."],
      ["Wir können entweder heute oder morgen gehen.", "We can go either today or tomorrow."],
      ["Ich habe weder Zeit noch Geld.", "I have neither time nor money."],
      ["Die Wohnung ist zwar teuer, aber sehr schön.", "The flat is expensive, but very nice."],
      ["Je früher du anfängst, desto schneller bist du fertig.", "The earlier you start, the sooner you'll be finished."],
    ],
    mistakes: [
      ["Ich habe weder Zeit noch nicht Geld.", "Ich habe weder Zeit noch Geld.", "weder … noch is already negative."],
      ["Je mehr ich lerne, desto ich verstehe mehr.", "Je mehr ich lerne, desto mehr verstehe ich.", "desto + Komparativ + verb."],
    ],
    quiz: [
      { q: "Ich trinke ___ Kaffee noch Tee.", o: ["entweder", "weder", "sowohl"], a: 1, why: "weder … noch." },
      { q: "Er spricht nicht nur Deutsch, ___ auch Französisch.", o: ["aber", "sondern", "oder"], a: 1, why: "nicht nur … sondern auch." },
      { q: "Je länger ich in Deutschland lebe, ___ gefällt es mir.", o: ["desto besser", "besser desto", "umso gut"], a: 0, why: "desto + Komparativ." },
      { q: "Das Hotel war ___ billig, aber sehr laut.", o: ["zwar", "weder", "je"], a: 0, why: "zwar … aber." },
    ],
  },

  {
    id: "temporal",
    de: "Temporale Nebensätze",
    en: "Time clauses: bevor, nachdem, während, seit, bis, sobald",
    summary: "Conjunctions of time – all send the verb to the end.",
    body: `
<ul>
<li><b>bevor</b> – before: <i>Bevor ich zur Arbeit gehe, trinke ich Kaffee.</i></li>
<li><b>nachdem</b> – after. Use a tense that is <b>one step earlier</b>:<br>
Perfekt → Präsens: <i>Nachdem ich gegessen <b>habe</b>, gehe ich spazieren.</i><br>
Plusquamperfekt → Präteritum/Perfekt: <i>Nachdem ich gegessen <b>hatte</b>, ging ich spazieren.</i></li>
<li><b>während</b> – while (at the same time): <i>Während ich koche, höre ich Musik.</i></li>
<li><b>seit / seitdem</b> – since (from a point in the past until now): <i>Seit ich in Leipzig wohne, fahre ich Fahrrad.</i></li>
<li><b>bis</b> – until: <i>Warte hier, bis ich zurückkomme.</i></li>
<li><b>sobald</b> – as soon as: <i>Sobald ich Zeit habe, rufe ich dich an.</i></li>
<li><b>solange</b> – as long as: <i>Solange du krank bist, bleibst du im Bett.</i></li>
</ul>
<p>Don't confuse conjunctions with prepositions: <i><b>vor</b> dem Essen</i> (prep. + Dativ) ↔ <i><b>bevor</b> ich esse</i> (conjunction); <i><b>nach</b> der Arbeit</i> ↔ <i><b>nachdem</b> ich gearbeitet habe</i>.</p>`,
    tables: [
      {
        caption: "Preposition vs. conjunction",
        head: ["Preposition (+ noun)", "Conjunction (+ clause)"],
        rows: [
          ["vor dem Kurs", "bevor der Kurs beginnt"],
          ["nach dem Kurs", "nachdem der Kurs geendet hat"],
          ["während des Kurses", "während der Kurs läuft"],
          ["seit dem Umzug", "seit wir umgezogen sind"],
          ["bis zum Ende", "bis der Kurs zu Ende ist"],
        ],
      },
    ],
    examples: [
      ["Bevor du gehst, mach bitte das Fenster zu.", "Before you go, please close the window."],
      ["Nachdem ich die Prüfung bestanden habe, suche ich eine neue Stelle.", "After I've passed the exam, I'll look for a new job."],
      ["Während die Kinder schlafen, räume ich auf.", "While the children are asleep, I tidy up."],
      ["Seitdem ich Sport mache, fühle ich mich besser.", "Since I started doing sport I've felt better."],
    ],
    mistakes: [
      ["Bevor dem Essen wasche ich mir die Hände.", "Vor dem Essen wasche ich mir die Hände.", "Noun → preposition vor."],
      ["Nachdem ich esse, gehe ich.", "Nachdem ich gegessen habe, gehe ich.", "nachdem needs the earlier tense."],
    ],
    quiz: [
      { q: "___ ich nach Hause komme, mache ich das Essen.", o: ["Sobald", "Seit", "Vor"], a: 0, why: "As soon as → sobald." },
      { q: "Nachdem er das Buch ___, gab er es zurück.", o: ["liest", "gelesen hatte", "gelesen hat"], a: 1, why: "Main clause in Präteritum → Plusquamperfekt." },
      { q: "___ der Arbeit gehe ich einkaufen.", o: ["Nachdem", "Nach", "Bevor"], a: 1, why: "Noun follows → preposition nach." },
      { q: "Ich warte, ___ du fertig bist.", o: ["bis", "seit", "während"], a: 0, why: "Until → bis." },
    ],
  },

  {
    id: "final",
    de: "Finalsätze: um … zu / damit",
    en: "Purpose clauses",
    summary: "um … zu (same subject) and damit (different subjects) – saying why/for what purpose.",
    body: `
<ul>
<li><b>um … zu + Infinitiv</b>: when the subject of both parts is the <b>same</b>: <i>Ich lerne Deutsch, <b>um</b> in Deutschland <b>zu</b> arbeiten.</i> (I learn – I work)</li>
<li><b>damit + Nebensatz</b>: when the subjects are <b>different</b> (also possible with the same subject): <i>Ich spreche langsam, <b>damit</b> du mich verstehst.</i></li>
</ul>
<p>With separable verbs, <i>zu</i> goes between prefix and verb: <i>um früh auf<b>zu</b>stehen</i>.<br>
No modal verb in um-zu/damit clauses – the purpose is already included: <i>✗ damit ich arbeiten kann → ✓ um zu arbeiten</i> (both acceptable, but shorter is better).</p>
<p>Question: <b>Wozu?</b> / <b>Wofür?</b> – What for?</p>`,
    tables: [
      {
        caption: "Choose",
        head: ["Same subject", "Different subject"],
        rows: [
          ["Ich spare, um ein Auto zu kaufen.", "Ich spare, damit meine Tochter studieren kann."],
          ["Er joggt, um fit zu bleiben.", "Er erklärt es noch einmal, damit alle es verstehen."],
        ],
      },
    ],
    examples: [
      ["Ich gehe zur Bank, um ein Konto zu eröffnen.", "I'm going to the bank to open an account."],
      ["Ich schreibe dir die Adresse auf, damit du sie nicht vergisst.", "I'll write down the address for you so that you don't forget it."],
      ["Wozu brauchst du das Geld? – Um eine Waschmaschine zu kaufen.", "What do you need the money for? – To buy a washing machine."],
    ],
    mistakes: [
      ["Ich lerne, für die Prüfung zu bestehen.", "Ich lerne, um die Prüfung zu bestehen.", "„für … zu“ doesn't exist."],
      ["Ich rufe an, um du weißt Bescheid.", "Ich rufe an, damit du Bescheid weißt.", "Different subject → damit + verb at the end."],
    ],
    quiz: [
      { q: "Ich spare Geld, ___ eine Reise zu machen.", o: ["damit", "um", "für"], a: 1, why: "Same subject + zu-infinitive → um." },
      { q: "Ich mache das Fenster auf, ___ frische Luft hereinkommt.", o: ["um", "damit", "dass"], a: 1, why: "Different subject → damit." },
      { q: "Er steht früh auf, um pünktlich ___.", o: ["zu sein", "sein", "ist"], a: 0, why: "um … zu + infinitive." },
    ],
  },

  {
    id: "infzu",
    de: "Infinitiv mit zu",
    en: "Infinitive with zu",
    summary: "Es ist wichtig, pünktlich zu sein. – after many verbs, nouns and adjectives.",
    body: `
<p>Many expressions are followed by a <b>zu-infinitive</b> at the end of the sentence (usually after a comma).</p>
<ul>
<li>verbs: <i>anfangen, aufhören, versuchen, vergessen, vorhaben, beginnen, hoffen, planen, sich entscheiden, bitten, empfehlen, erlauben, verbieten</i></li>
<li>noun + haben: <i>Lust haben, Zeit haben, Angst haben, die Möglichkeit haben</i></li>
<li>es ist + adjective: <i>Es ist wichtig / schwer / leicht / verboten / schön, …</i></li>
<li><b>ohne … zu</b> (without doing) and <b>statt / anstatt … zu</b> (instead of doing)</li>
</ul>
<p>Separable verbs: <i>an<b>zu</b>rufen, ein<b>zu</b>kaufen</i>. With two verbs: <i>Ich hoffe, die Prüfung bestehen <b>zu können</b>.</i></p>
<p><b>No zu</b> after modal verbs, <i>werden</i>, <i>lassen</i>, and verbs like <i>gehen, sehen, hören, bleiben</i>.</p>`,
    tables: [],
    examples: [
      ["Ich habe angefangen, Spanisch zu lernen.", "I've started to learn Spanish."],
      ["Vergiss nicht, den Arzt anzurufen!", "Don't forget to call the doctor!"],
      ["Hast du Zeit, mir kurz zu helfen?", "Do you have time to help me for a moment?"],
      ["Er ist gegangen, ohne sich zu verabschieden.", "He left without saying goodbye."],
      ["Statt zu lernen, hat er den ganzen Tag gespielt.", "Instead of studying, he played all day."],
    ],
    mistakes: [
      ["Ich versuche zu anrufen.", "Ich versuche anzurufen.", "zu between prefix and verb."],
      ["Ich möchte zu schlafen.", "Ich möchte schlafen.", "No zu after modal verbs."],
    ],
    quiz: [
      { q: "Es ist schwer, eine Wohnung ___.", o: ["finden", "zu finden", "gefunden"], a: 1, why: "es ist + adj. → zu-infinitive." },
      { q: "Ich habe vor, nächstes Jahr ___.", o: ["umzuziehen", "zu umziehen", "umziehen zu"], a: 0, why: "Separable verb: um-zu-ziehen." },
      { q: "Ich kann gut ___.", o: ["zu kochen", "kochen", "gekocht"], a: 1, why: "No zu after modal verbs." },
      { q: "Sie ist gegangen, ___ etwas zu sagen.", o: ["ohne", "statt", "um"], a: 0, why: "without saying → ohne … zu." },
    ],
  },

  {
    id: "indirekt",
    de: "Indirekte Fragen",
    en: "Indirect questions",
    summary: "Können Sie mir sagen, wann der Zug fährt? – question word or ob + verb at the end.",
    body: `
<p>Indirect questions are very <b>polite</b> – perfect for phone calls, letters and the oral exam.</p>
<ul>
<li>W-question → keep the <b>W-word</b>: <i>Wann fährt der Zug? → Können Sie mir sagen, <b>wann</b> der Zug <b>fährt</b>?</i></li>
<li>Yes/no question → <b>ob</b>: <i>Ist die Wohnung frei? → Ich möchte wissen, <b>ob</b> die Wohnung frei <b>ist</b>.</i></li>
<li>The verb goes to the <b>end</b>.</li>
</ul>
<p>Useful starters: <i>Können/Könnten Sie mir sagen, … · Wissen Sie, … · Ich möchte wissen, … · Ich würde gern wissen, … · Ich frage mich, … · Ich weiß nicht, …</i></p>`,
    tables: [
      {
        caption: "Direct → indirect",
        head: ["Direct", "Indirect"],
        rows: [
          ["Wo ist die Toilette?", "Wissen Sie, wo die Toilette ist?"],
          ["Wie viel kostet das?", "Können Sie mir sagen, wie viel das kostet?"],
          ["Kommt er heute?", "Ich weiß nicht, ob er heute kommt."],
          ["Hat der Kurs schon angefangen?", "Ich möchte wissen, ob der Kurs schon angefangen hat."],
        ],
      },
    ],
    examples: [
      ["Könnten Sie mir sagen, wie lange die Bearbeitung dauert?", "Could you tell me how long processing takes?"],
      ["Ich würde gern wissen, ob ich die Rechnung in Raten zahlen kann.", "I'd like to know whether I can pay the bill in instalments."],
      ["Weißt du, wo ich meinen Schlüssel hingelegt habe?", "Do you know where I put my key?"],
    ],
    mistakes: [
      ["Können Sie mir sagen, wann beginnt der Kurs?", "Können Sie mir sagen, wann der Kurs beginnt?", "Verb at the end."],
      ["Ich weiß nicht, wenn er kommt.", "Ich weiß nicht, ob er kommt.", "Yes/no → ob (not wenn)."],
    ],
    quiz: [
      { q: "Wissen Sie, wo ___?", o: ["ist der Bahnhof", "der Bahnhof ist", "der Bahnhof sein"], a: 1, why: "Verb at the end." },
      { q: "Ich möchte wissen, ___ Sie am Montag Zeit haben.", o: ["ob", "dass", "wann ob"], a: 0, why: "Yes/no question → ob." },
      { q: "Können Sie mir sagen, wie viel das ___?", o: ["kostet", "kosten", "kostet es"], a: 0, why: "das kostet – verb at the end." },
    ],
  },

  {
    id: "relativ",
    de: "Relativsätze",
    en: "Relative clauses",
    summary: "der Mann, der/den/dem … – gender from the noun, case from the relative clause.",
    body: `
<p>A relative clause describes a noun more precisely. It starts with a <b>relative pronoun</b> and the verb goes to the <b>end</b>.</p>
<ul>
<li><b>Gender and number</b> come from the noun it refers to.</li>
<li><b>Case</b> comes from the role in the relative clause: <i>Der Mann, <b>den</b> ich gestern gesehen habe …</i> (ich sehe <b>den</b> Mann → Akk.)</li>
<li>With a preposition, the preposition comes first: <i>Die Wohnung, <b>in der</b> ich wohne, …</i></li>
<li>For places you can use <b>wo</b>: <i>die Stadt, <b>wo</b> ich geboren bin</i>.</li>
<li>After <i>alles, etwas, nichts, das</i> and superlatives use <b>was</b>: <i>Das ist alles, <b>was</b> ich weiß.</i></li>
</ul>
<p>The relative pronoun looks like the definite article – except <b>dative plural (denen)</b> and the <b>genitive (dessen / deren)</b>.</p>`,
    tables: [
      {
        caption: "Relative pronouns",
        head: ["", "m", "f", "n", "Pl"],
        rows: [
          ["Nom", "der", "die", "das", "die"],
          ["Akk", "den", "die", "das", "die"],
          ["Dat", "dem", "der", "dem", "denen"],
          ["Gen", "dessen", "deren", "dessen", "deren"],
        ],
      },
    ],
    examples: [
      ["Das ist der Kollege, der mir immer hilft.", "That's the colleague who always helps me."],
      ["Die Frau, die ich angerufen habe, war sehr freundlich.", "The woman I called was very friendly."],
      ["Die Kinder, denen ich Deutsch beibringe, sind sehr motiviert.", "The children I teach German to are very motivated."],
      ["Das ist das Haus, in dem ich aufgewachsen bin.", "That's the house I grew up in."],
      ["Mein Nachbar, dessen Hund immer bellt, ist ausgezogen.", "My neighbour, whose dog always barks, has moved out."],
    ],
    mistakes: [
      ["Der Mann, der ich gesehen habe, …", "Der Mann, den ich gesehen habe, …", "ich sehe den Mann → Akk."],
      ["Die Leute, die ich helfe, …", "Die Leute, denen ich helfe, …", "helfen + Dativ, plural → denen."],
      ["Das ist alles, das ich weiß.", "Das ist alles, was ich weiß.", "After alles → was."],
    ],
    quiz: [
      { q: "Das ist das Buch, ___ ich gerade lese.", o: ["der", "das", "dem"], a: 1, why: "das Buch, Akk. → das." },
      { q: "Der Freund, ___ ich geholfen habe, hat sich bedankt.", o: ["den", "dem", "der"], a: 1, why: "helfen + Dativ, maskulin → dem." },
      { q: "Die Stadt, in ___ ich wohne, ist sehr schön.", o: ["die", "der", "denen"], a: 1, why: "in + Dat. (wo?), feminine → der." },
      { q: "Das Beste, ___ du tun kannst, ist üben.", o: ["was", "das", "dass"], a: 0, why: "After a superlative noun → was." },
    ],
  },

  {
    id: "konj2",
    de: "Konjunktiv II",
    en: "Subjunctive II (would, could, should)",
    summary: "würde, hätte, wäre, könnte – polite requests, wishes, advice and unreal conditions.",
    body: `
<p><b>Forms</b></p>
<ul>
<li>Most verbs: <b>würde + Infinitiv</b>: <i>Ich <b>würde</b> gern reisen.</i></li>
<li>Own forms (use these instead of würde): <b>wäre</b> (sein), <b>hätte</b> (haben), <b>könnte, müsste, dürfte, sollte, wollte</b>, <b>wüsste</b> (wissen), <b>gäbe</b> (es gibt)</li>
</ul>
<p><b>Uses</b></p>
<ul>
<li><b>Polite requests</b>: <i>Könnten Sie mir helfen? · Würden Sie bitte das Fenster schließen? · Ich hätte gern ein Brötchen.</i></li>
<li><b>Wishes</b>: <i>Ich wäre gern reich. · Wenn ich doch mehr Zeit hätte!</i></li>
<li><b>Advice</b>: <i>Du solltest zum Arzt gehen. · An deiner Stelle würde ich das nicht machen.</i></li>
<li><b>Unreal conditions</b>: <i>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich dich besuchen.</i> (but I don't have time)</li>
<li><b>Suggestions</b>: <i>Wie wäre es mit Freitag? · Wir könnten ins Kino gehen.</i></li>
</ul>
<p><b>Past</b> (unreal past): <b>hätte / wäre + Partizip II</b>: <i>Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich früher gekommen.</i></p>`,
    tables: [
      {
        caption: "Most important forms",
        head: ["", "sein", "haben", "können", "werden"],
        rows: [
          ["ich", "wäre", "hätte", "könnte", "würde"],
          ["du", "wärst", "hättest", "könntest", "würdest"],
          ["er/sie/es", "wäre", "hätte", "könnte", "würde"],
          ["wir", "wären", "hätten", "könnten", "würden"],
          ["ihr", "wärt", "hättet", "könntet", "würdet"],
          ["sie/Sie", "wären", "hätten", "könnten", "würden"],
        ],
      },
    ],
    examples: [
      ["Könnten Sie das bitte noch einmal erklären?", "Could you explain that again, please?"],
      ["Wenn ich du wäre, würde ich die Stelle annehmen.", "If I were you, I'd take the job."],
      ["Du solltest mehr schlafen.", "You should sleep more."],
      ["Wenn ich früher aufgestanden wäre, hätte ich den Bus nicht verpasst.", "If I'd got up earlier, I wouldn't have missed the bus."],
      ["Es wäre schön, wenn du mitkommen könntest.", "It would be nice if you could come along."],
    ],
    mistakes: [
      ["Wenn ich Zeit würde haben, …", "Wenn ich Zeit hätte, …", "Use hätte, not würde haben."],
      ["Ich würde gern ein Kaffee haben.", "Ich hätte gern einen Kaffee.", "hätte gern is more natural – and einen Kaffee (Akk.)."],
      ["Wenn ich reich wäre, ich würde reisen.", "Wenn ich reich wäre, würde ich reisen.", "Main clause starts with the verb."],
    ],
    quiz: [
      { q: "___ Sie mir bitte helfen?", o: ["Können", "Könnten", "Konnten"], a: 1, why: "Polite request → Konjunktiv II." },
      { q: "Wenn ich mehr Geld ___, würde ich ein Auto kaufen.", o: ["habe", "hätte", "hatte"], a: 1, why: "Unreal condition → hätte." },
      { q: "An deiner Stelle ___ ich zum Arzt gehen.", o: ["würde", "werde", "wurde"], a: 0, why: "Advice → würde + infinitive." },
      { q: "Wenn du angerufen ___, wäre ich gekommen.", o: ["hättest", "würdest", "wärst"], a: 0, why: "Past: hätte + Partizip (anrufen → haben)." },
    ],
  },

  {
    id: "passiv",
    de: "Passiv",
    en: "Passive voice",
    summary: "werden + Partizip II – the action is important, not who does it.",
    body: `
<p>Use the passive when the <b>action</b> is more important than the person doing it – very common in official texts, rules, instructions and news.</p>
<ul>
<li><b>Präsens</b>: werden + Partizip II – <i>Das Paket <b>wird</b> morgen <b>geliefert</b>.</i></li>
<li><b>Präteritum</b>: wurde + Partizip II – <i>Das Haus <b>wurde</b> 1900 <b>gebaut</b>.</i></li>
<li><b>Perfekt</b>: ist + Partizip II + <b>worden</b> – <i>Mein Fahrrad <b>ist</b> gestohlen <b>worden</b>.</i></li>
<li><b>with modal verb</b>: Modalverb + Partizip II + <b>werden</b> – <i>Die Rechnung <b>muss</b> bis Freitag bezahlt <b>werden</b>.</i></li>
</ul>
<p>The doer can be added with <b>von + Dativ</b>: <i>Der Brief wurde <b>vom</b> Chef unterschrieben.</i></p>
<p>Impersonal passive (no subject): <i>Hier <b>wird</b> nicht <b>geraucht</b>. · Am Sonntag wird nicht gearbeitet.</i></p>
<p><b>Zustandspassiv</b> (result/state): sein + Partizip II – <i>Die Tür <b>ist</b> geschlossen.</i> (it is closed) vs. <i>Die Tür <b>wird</b> geschlossen.</i> (someone is closing it)</p>`,
    tables: [
      {
        caption: "Active → passive",
        head: ["Aktiv", "Passiv"],
        rows: [
          ["Der Mechaniker repariert das Auto.", "Das Auto wird (vom Mechaniker) repariert."],
          ["Man reparierte das Auto.", "Das Auto wurde repariert."],
          ["Man hat das Auto repariert.", "Das Auto ist repariert worden."],
          ["Man muss das Auto reparieren.", "Das Auto muss repariert werden."],
        ],
      },
    ],
    examples: [
      ["In Deutschland wird viel Brot gegessen.", "A lot of bread is eaten in Germany."],
      ["Der Termin wurde abgesagt.", "The appointment was cancelled."],
      ["Die Formulare müssen vollständig ausgefüllt werden.", "The forms must be filled in completely."],
      ["Meine Tasche ist im Zug gestohlen worden.", "My bag was stolen on the train."],
    ],
    mistakes: [
      ["Das Auto ist repariert geworden.", "Das Auto ist repariert worden.", "Passive Perfekt uses worden (no ge-)."],
      ["Das Haus wurde 1900 gebaut geworden.", "Das Haus wurde 1900 gebaut.", "Präteritum passive: wurde + Partizip II only."],
      ["Das Formular muss ausgefüllt sein werden.", "Das Formular muss ausgefüllt werden.", "Modal + Partizip + werden."],
    ],
    quiz: [
      { q: "Die Briefe ___ jeden Morgen gebracht.", o: ["wird", "werden", "wurden worden"], a: 1, why: "Plural subject → werden." },
      { q: "Mein Handy ist gestern repariert ___.", o: ["geworden", "worden", "gewesen"], a: 1, why: "Passive Perfekt → worden." },
      { q: "Die Miete muss am Monatsanfang bezahlt ___.", o: ["werden", "worden", "wird"], a: 0, why: "Modal + Partizip + werden." },
      { q: "„Die Tür ist geöffnet.“ describes …", o: ["an action", "a state", "the future"], a: 1, why: "sein + Partizip = Zustandspassiv (state)." },
    ],
  },

  {
    id: "lassen",
    de: "Das Verb lassen",
    en: "The verb lassen",
    summary: "have something done, allow, leave, let's … – lassen + infinitive.",
    body: `
<p><b>lassen</b> has several meanings:</p>
<ul>
<li><b>have something done</b> (by someone else): <i>Ich <b>lasse</b> mein Auto <b>reparieren</b>.</i> / <i>Ich lasse mir die Haare schneiden.</i></li>
<li><b>allow / let</b>: <i>Meine Eltern <b>lassen</b> mich lange <b>schlafen</b>.</i> / <i>Lass mich bitte ausreden!</i></li>
<li><b>leave</b> (something somewhere): <i>Ich habe meine Tasche im Büro <b>gelassen</b>.</i></li>
<li><b>suggestion</b> (let's): <i><b>Lass uns</b> ins Kino gehen! / <b>Lasst uns</b> anfangen!</i></li>
</ul>
<p>Present: ich lasse, du <b>lässt</b>, er <b>lässt</b>, wir lassen, ihr lasst, sie lassen. Präteritum: ließ.</p>
<p><b>Perfekt</b> with another infinitive: double infinitive, no Partizip! <i>Ich habe mein Auto reparieren <b>lassen</b>.</i> (not <i>gelassen</i>)</p>`,
    tables: [],
    examples: [
      ["Wir lassen die Wohnung renovieren.", "We're having the flat renovated."],
      ["Ich lasse mich beim Arzt untersuchen.", "I'm getting examined at the doctor's."],
      ["Lass uns morgen zusammen lernen!", "Let's study together tomorrow!"],
      ["Ich habe den Fernseher reparieren lassen.", "I had the TV repaired."],
      ["Ich habe meinen Schirm im Bus liegen lassen.", "I left my umbrella on the bus."],
    ],
    mistakes: [
      ["Ich habe mein Fahrrad reparieren gelassen.", "Ich habe mein Fahrrad reparieren lassen.", "Double infinitive in Perfekt."],
      ["Er lasst mich nicht gehen.", "Er lässt mich nicht gehen.", "du/er → lässt (umlaut)."],
    ],
    quiz: [
      { q: "Ich ___ meine Haare beim Friseur schneiden.", o: ["lasse", "lässt", "lassen"], a: 0, why: "ich → lasse." },
      { q: "Ich habe mein Handy reparieren ___.", o: ["gelassen", "lassen", "ließ"], a: 1, why: "Perfekt + infinitive → lassen." },
      { q: "„Lass uns gehen!“ means …", o: ["Leave us!", "Let's go!", "Let us leave you."], a: 1, why: "Lass uns … = let's …" },
    ],
  },
];
