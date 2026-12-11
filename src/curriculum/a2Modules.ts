import type { CurriculumModule } from './types'

/**
 * Complete CEFR A2 Curriculum (~0.5–1 Month · Weeks 3–6 at 1 hr/day).
 * Covers 100% of Goethe A2 grammar: Dative, Wechselpräpositionen, Perfekt & Präteritum,
 * Subordinate Clauses (weil/dass/wenn/ob), Reflexive Verbs, Adjective Endings & Comparatives.
 */
export const A2_MODULES: CurriculumModule[] = [
  {
    id: 'a2-dative-prepositions',
    level: 'A2',
    weekLabel: 'Week 3',
    title: 'Dative Case & Two-Way Prepositions',
    goal: 'Master indirect objects, Dative prepositions, and location vs. movement (Wo vs. Wohin).',
    lessons: [
      {
        id: 'a2-l1-dative',
        moduleId: 'a2-dative-prepositions',
        level: 'A2',
        title: 'The Dative Case (dem / der / dem / den + n)',
        subtitle: 'Indirect objects, Dative verbs (helfen, gefallen) & aus/bei/mit/nach/seit/von/zu',
        minutes: 5,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich fahre mit dem Zug zu meiner Freundin.',
            english: 'I am going by train to my girlfriend/friend.',
            ruleNote: 'Dative articles (M-R-M-N): der→dem, die→der, das→dem, plural→den (+ -n on noun). Always Dative: aus, bei, mit, nach, seit, von, zu.',
          },
          {
            german: 'Kannst du mir bitte helfen? Das gefällt mir gut.',
            english: 'Can you please help me? I like that a lot.',
            ruleNote: 'Dative verbs (helfen, gefallen, gehören, danken, schmecken) take mir/dir/ihm/ihr/uns.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'The Dative Pattern: M-R-M-N (dem, der, dem, den + n)',
            explanation:
              'Dative answers "To whom?" or follows the 7 Dative prepositions (aus, bei, mit, nach, seit, von, zu). Masculine & Neuter become "dem/einem", Feminine becomes "der/einer", and Plural becomes "den" (+ "-n" on the noun).',
            tip: 'Sing the Dative prepositions: "aus, bei, mit, nach, seit, von, zu — immer mit dem Dativ du!"',
            examples: [
              { de: 'mit dem Bus / mit der U-Bahn', en: 'by bus / by subway', phonetic: 'mit daym boos / mit dair OO-bahn' },
              { de: 'Ich helfe meinem Bruder.', en: 'I am helping my brother.', phonetic: 'Ikh HEL-feh MY-nem BROO-der.' },
              { de: 'Seit einem Jahr lerne ich Deutsch.', en: 'I have been learning German for a year.', phonetic: 'Zite EYE-nem yahr LER-neh ikh doytsh.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Complete (die Arbeit = feminine): "Nach ___ Arbeit gehe ich nach Hause."',
            germanAudio: 'Nach der Arbeit gehe ich nach Hause.',
            options: ['der', 'die', 'dem', 'den'],
            answer: 'der',
            explanation: '"nach" always triggers Dative, and feminine "die" changes to "der" in Dative.',
          },
          {
            type: 'speak',
            prompt: 'Use two Dative prepositions in one smooth sentence:',
            german: 'Ich fahre mit dem Zug zu meinem Freund.',
            english: 'I am taking the train to my friend.',
            phonetic: 'Ikh FAH-reh mit daym tsook tsoo MY-nem froynt.',
          },
        ],
      },
      {
        id: 'a2-l1b-dative-pronouns-objects',
        moduleId: 'a2-dative-prepositions',
        level: 'A2',
        title: 'Dative Pronouns, Possessives & Two-Object Order',
        subtitle: 'mir/dir/ihm/ihr/uns/ihnen + Ich gebe dem Kollegen das Buch vs. Ich gebe es ihm',
        minutes: 5,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich schicke meinem Kollegen die E-Mail. → Ich schicke sie ihm.',
            english: 'I send my colleague the email. → I send it to him.',
            ruleNote: 'Two nouns: Dative (person) before Accusative (thing). Two pronouns: Accusative BEFORE Dative ("Ich gebe es ihm").',
          },
          {
            german: 'Kannst du mir dein Fahrrad leihen? Es gehört meinem Bruder.',
            english: 'Can you lend me your bicycle? It belongs to my brother.',
            ruleNote: 'Dative pronouns: ich→mir, du→dir, er/es→ihm, sie→ihr, wir→uns, ihr→euch, sie/Sie→ihnen/Ihnen.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Dative Pronouns & The Golden Two-Object Rule',
            explanation:
              'Memorize the Dative personal pronouns: mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen. Possessives follow Dative endings too (meinem/meiner/meinen). When a verb has BOTH a Dative person and an Accusative thing: with two nouns, put Dative first ("Ich gebe dem Freund das Buch"); with two pronouns, flip to Accusative first ("Ich gebe es ihm")!',
            tip: 'Nouns: Person → Thing ("dem Kind den Ball") • Pronouns: Thing → Person ("ihn ihm").',
            examples: [
              { de: 'Das Kleid steht ihr sehr gut.', en: 'The dress suits her very well.', phonetic: 'Das klite shtayt eer zair goot.' },
              { de: 'Ich kaufe meiner Mutter Blumen.', en: 'I am buying flowers for my mother.', phonetic: 'Ikh KOW-feh MY-ner MOO-ter BLOO-men.' },
              { de: 'Hast du das Buch? Ja, ich gebe es dir morgen.', en: 'Do you have the book? Yes, I will give it to you tomorrow.', phonetic: 'Hast doo das bookh? Yah, ikh GAY-beh es deer MOR-gen.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Complete with the correct Dative pronoun: "Mein Kollege hat Geburtstag. Ich schenke ___ ein Buch."',
            germanAudio: 'Ich schenke ihm ein Buch.',
            options: ['ihm', 'ihn', 'ihr', 'er'],
            answer: 'ihm',
            explanation: '"schenken" takes a Dative recipient ("to him" = ihm).',
          },
          {
            type: 'build',
            prompt: 'Build with two pronouns (Accusative before Dative): "I will send it to you today."',
            english: 'I will send it to you today.',
            tokens: ['Ich', 'schicke', 'es', 'dir', 'heute.'],
            answer: 'Ich schicke es dir heute.',
            explanation: 'When both objects are pronouns, Accusative ("es") comes before Dative ("dir").',
          },
          {
            type: 'speak',
            prompt: 'Say this polite Dative sentence aloud:',
            german: 'Vielen Dank! Das hilft mir wirklich sehr.',
            english: 'Many thanks! That really helps me a lot.',
            phonetic: 'FEE-len dank! Das hilft meer VEERK-likh zair.',
          },
        ],
      },
      {
        id: 'a2-l2-wechsel',
        moduleId: 'a2-dative-prepositions',
        level: 'A2',
        title: 'Two-Way Prepositions (Wechselpräpositionen)',
        subtitle: 'in, an, auf, unter, über, vor, hinter, neben, zwischen — Wo (Dat) vs. Wohin (Acc)',
        minutes: 5,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich gehe in den Park. (Wohin?) — Ich bin im Park. (Wo?)',
            english: 'I am going into the park. — I am in the park.',
            ruleNote: 'Two-way prepositions: Movement to a new place (Wohin?) = Accusative; Static location (Wo?) = Dative.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Movement = Accusative · Resting Location = Dative',
            explanation:
              'Nine location prepositions (in, an, auf, unter, über, vor, hinter, neben, zwischen) switch case! Ask: Is something moving to a destination (Wohin?) → Accusative. Is it already staying in one place (Wo?) → Dative.',
            tip: 'Ich lege das Buch auf DEN Tisch (Acc: motion) → Das Buch liegt auf DEM Tisch (Dat: resting).',
            examples: [
              { de: 'Ich gehe ins Kino. (in das = Acc)', en: 'I am going into the cinema.', phonetic: 'Ikh GAY-eh ins KEE-noh.' },
              { de: 'Ich bin im Kino. (in dem = Dat)', en: 'I am in the cinema.', phonetic: 'Ikh bin im KEE-noh.' },
              { de: 'Die Katze sitzt auf dem Sofa.', en: 'The cat is sitting on the sofa.', phonetic: 'Dee KAT-seh zitst owf daym ZOH-fah.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Static location (Wo?): "Mein Handy liegt auf ___ Tisch." (der Tisch)',
            germanAudio: 'Mein Handy liegt auf dem Tisch.',
            options: ['dem', 'den', 'der', 'das'],
            answer: 'dem',
            explanation: 'It is resting in one place (Wo?), so "auf" takes Dative: dem Tisch.',
          },
          {
            type: 'speak',
            prompt: 'Contrast movement (Acc) and location (Dat) aloud:',
            german: 'Ich gehe in den Supermarkt, dann bin ich im Park.',
            english: 'I am going into the supermarket, then I am in the park.',
            phonetic: 'Ikh GAY-eh in dayn ZOO-per-markt, dan bin ikh im park.',
          },
        ],
      },
    ],
  },
  {
    id: 'a2-past-tenses',
    level: 'A2',
    weekLabel: 'Week 4',
    title: 'Past Tenses: Perfekt & Präteritum',
    goal: 'Speak naturally about past experiences, travel, and work history.',
    lessons: [
      {
        id: 'a2-l3-perfekt',
        moduleId: 'a2-past-tenses',
        level: 'A2',
        title: 'Spoken Past (Perfekt): haben vs. sein',
        subtitle: 'Regular ge-...-t, irregular ge-...-en, and inseparable verbs without ge-',
        minutes: 5,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich habe Deutsch gelernt und bin nach Berlin gefahren.',
            english: 'I learned German and traveled to Berlin.',
            ruleNote: 'Use "sein" for movement/change of state (gehen, fahren, fliegen, bleiben, passieren) and "haben" for everything else.',
          },
          {
            german: 'Ich habe das Problem verstanden und die E-Mail bezahlt.',
            english: 'I understood the problem and paid the email/bill.',
            ruleNote: 'Verbs starting with be-, ver-, er-, ent-, ge- or ending in -ieren NEVER add "ge-" (verstanden, bezahlt, studiert).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: '3 Rules That Cover 100% of Spoken Perfekt',
            explanation:
              '1) Helper verb (haben or sein) sits in Slot #2; Partizip II goes to the END. 2) Use "sein" for movement A→B or state change (gegangen, gefahren, aufgestanden, geblieben). 3) No "ge-" on be-/ver-/er- prefixes or -ieren verbs (verstanden, bestellt, telefoniert).',
            tip: 'Separable verbs put "ge" IN THE MIDDLE: aufstehen → auf-ge-standen, einkaufen → ein-ge-kauft!',
            examples: [
              { de: 'Gestern habe ich eingekauft.', en: 'Yesterday I went shopping.', phonetic: 'GES-tern HAH-beh ikh INE-geh-kowft.' },
              { de: 'Ich bin um acht Uhr aufgestanden.', en: 'I got up at eight o’clock.', phonetic: 'Ikh bin oom akht oor OWF-geh-shtan-den.' },
              { de: 'Ich habe einen Kaffee bestellt.', en: 'I ordered a coffee. (be- → no ge-)', phonetic: 'Ikh HAH-beh EYE-nen KAF-feh beh-SHTELT.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build: "Yesterday I went to the cinema."',
            english: 'Yesterday I went to the cinema.',
            tokens: ['Gestern', 'bin', 'ich', 'ins', 'Kino', 'gegangen.'],
            answer: 'Gestern bin ich ins Kino gegangen.',
            explanation: '"gehen" shows movement A→B, so it uses "bin" (sein), not "habe".',
          },
          {
            type: 'speak',
            prompt: 'Tell a short past story aloud:',
            german: 'Gestern bin ich früh aufgestanden und habe Deutsch gelernt.',
            english: 'Yesterday I got up early and studied German.',
            phonetic: 'GES-tern bin ikh frü OWF-geh-shtan-den oont HAH-beh doytsh geh-LERNT.',
          },
        ],
      },
      {
        id: 'a2-l4-praeteritum-modals',
        moduleId: 'a2-past-tenses',
        level: 'A2',
        title: 'Simple Past (Präteritum) of sein, haben & Modals',
        subtitle: 'war, hatte, konnte, musste, wollte, durfte — what Germans actually say',
        minutes: 4,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich war krank und konnte gestern nicht arbeiten.',
            english: 'I was sick and could not work yesterday.',
            ruleNote: 'For sein, haben, and modal verbs, spoken German prefers Präteritum: war, hatte, konnte, musste, wollte.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Use Präteritum for sein, haben & modal verbs',
            explanation:
              'Even in casual speech, Germans almost always use simple past for sein (ich war), haben (ich hatte), and modals (ich konnte, musste, wollte, durfte, sollte). Drop the umlaut on können/müssen/dürfen!',
            tip: 'ich & er/sie/es share the EXACT same Präteritum form: ich war / er war • ich konnte / sie konnte.',
            examples: [
              { de: 'Das Wetter war fantastisch.', en: 'The weather was fantastic.', phonetic: 'Das VET-ter vahr fan-TAS-tish.' },
              { de: 'Ich hatte leider keine Zeit.', en: 'Unfortunately I had no time.', phonetic: 'Ikh HAH-teh LY-der KY-neh tsite.' },
              { de: 'Ich musste lange arbeiten.', en: 'I had to work for a long time.', phonetic: 'Ikh MOOS-teh LANG-eh AR-by-ten.' },
            ],
          },
          {
            type: 'speak',
            prompt: 'Explain why you were busy yesterday:',
            german: 'Ich hatte keine Zeit, ich musste lange arbeiten.',
            english: 'I had no time, I had to work for a long time.',
            phonetic: 'Ikh HAH-teh KY-neh tsite, ikh MOOS-teh LANG-eh AR-by-ten.',
          },
        ],
      },
    ],
  },
  {
    id: 'a2-clauses-reflexive',
    level: 'A2',
    weekLabel: 'Week 5',
    title: 'Subordinate Clauses & Reflexive Verbs',
    goal: 'Connect thoughts with weil, dass, wenn, ob and speak naturally with reflexive verbs.',
    lessons: [
      {
        id: 'a2-l5-nebensatz',
        moduleId: 'a2-clauses-reflexive',
        level: 'A2',
        title: 'Nebensätze: weil, dass, wenn & ob',
        subtitle: 'The verb-kicker rule + indirect questions',
        minutes: 5,
        xpReward: 45,
        srsCards: [
          {
            german: 'Ich weiß nicht, ob er heute Zeit hat.',
            english: 'I do not know whether he has time today.',
            ruleNote: 'weil (because), dass (that), wenn (if/when), ob (whether) send the conjugated verb to the VERY END.',
          },
          {
            german: 'Wenn ich Zeit habe, übe ich jeden Abend Deutsch.',
            english: 'When I have time, I practice German every evening.',
            ruleNote: 'Verb-Comma-Verb rule: When a Nebensatz comes first, the main clause starts immediately with its verb!',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Subordinating Conjunctions kick the verb to the end',
            explanation:
              'After weil (because), dass (that), wenn (if/when), or ob (whether), put a comma and move the conjugated verb to the very end. If the subordinate clause comes FIRST, use "Verb, Verb" across the comma!',
            tip: '"Wenn es regnet, BLEIBE ich zu Hause." — notice "regnet, bleibe" touching across the comma!',
            examples: [
              { de: 'Ich denke, dass Deutsch logisch ist.', en: 'I think that German is logical.', phonetic: 'Ikh DEN-keh, das doytsh LOH-gish ist.' },
              { de: 'Weißt du, wann der Zug kommt?', en: 'Do you know when the train arrives?', phonetic: 'Vyst doo, van dair tsook komt?' },
            ],
          },
          {
            type: 'build',
            prompt: 'Apply Verb-Comma-Verb! Build: "When I have time, I speak German."',
            english: 'When I have time, I speak German.',
            tokens: ['Wenn', 'ich', 'Zeit', 'habe,', 'spreche', 'ich', 'Deutsch.'],
            answer: 'Wenn ich Zeit habe, spreche ich Deutsch.',
            explanation: 'The whole "Wenn..." clause counts as Slot #1, so "spreche" MUST be Slot #2!',
          },
          {
            type: 'speak',
            prompt: 'Use "dass" with the verb at the end:',
            german: 'Ich glaube, dass ich bald gut Deutsch sprechen kann.',
            english: 'I believe that I can soon speak German well.',
            phonetic: 'Ikh GLOW-beh, das ikh balt goot doytsh SHPREH-khen kan.',
          },
        ],
      },
      {
        id: 'a2-l5b-als-wenn-indirect',
        moduleId: 'a2-clauses-reflexive',
        level: 'A2',
        title: 'Temporal als vs. wenn & Polite Indirect Questions',
        subtitle: 'Single past events (als) vs. repeated/future (wenn) + Können Sie mir sagen, ob/wann…',
        minutes: 5,
        xpReward: 45,
        srsCards: [
          {
            german: 'Als ich zehn Jahre alt war, bin ich oft Fahrrad gefahren.',
            english: 'When I was ten years old, I often rode a bicycle.',
            ruleNote: 'Use "als" for a SINGLE event or period in the past; use "wenn" for present, future, or REPEATED past events ("Immer wenn…").',
          },
          {
            german: 'Können Sie mir sagen, wann der nächste Zug abfährt?',
            english: 'Can you tell me when the next train departs?',
            ruleNote: 'Indirect questions act like Nebensätze: W-word or "ob" (for Yes/No) kicks the verb to the very end!',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Master als vs. wenn & Sound Polite with Indirect Questions',
            explanation:
              'English uses "when" for everything, but German splits it cleanly: use "als" ONLY for a one-time past event or past life stage ("Als ich in Berlin ankam…"), and "wenn" for present, future, or repeated habits ("Immer wenn es regnet…"). For polite indirect questions, wrap a W-word or "ob" (whether) after "Können Sie mir sagen…" and kick the verb to the end.',
            tip: '1x in the past = ALS • Present/Future/Repeated = WENN • Indirect Yes/No question = OB + verb at end.',
            examples: [
              { de: 'Als ich gestern nach Hause kam, war niemand da.', en: 'When I came home yesterday, nobody was there.', phonetic: 'Als ikh GES-tern nakh HOW-zeh kahm, vahr NEE-mant dah.' },
              { de: 'Immer wenn ich frei habe, lese ich ein Buch.', en: 'Whenever I have time off, I read a book.', phonetic: 'IM-mer ven ikh fry HAH-beh, LAY-zeh ikh ine bookh.' },
              { de: 'Entschuldigung, wissen Sie, ob die Apotheke noch offen ist?', en: 'Excuse me, do you know whether the pharmacy is still open?', phonetic: 'Ent-SHOOL-dee-goong, VIS-sen zee, op dee ah-poh-TAY-keh nokh OF-fen ist?' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Single event in the past: "___ ich letztes Jahr nach Deutschland flog, war ich sehr aufgeregt."',
            germanAudio: 'Als ich letztes Jahr nach Deutschland flog, war ich sehr aufgeregt.',
            options: ['Als', 'Wenn', 'Ob', 'Weil'],
            answer: 'Als',
            explanation: 'A single completed event in the past ("last year when I flew") always uses "als".',
          },
          {
            type: 'build',
            prompt: 'Build a polite indirect question: "Can you tell me where the station is?"',
            english: 'Can you tell me where the station is?',
            tokens: ['Können', 'Sie', 'mir', 'sagen,', 'wo', 'der', 'Bahnhof', 'ist?'],
            answer: 'Können Sie mir sagen, wo der Bahnhof ist?',
            explanation: 'In an indirect question, the W-word ("wo") sends the verb ("ist") to the very end.',
          },
          {
            type: 'speak',
            prompt: 'Ask a polite indirect question aloud:',
            german: 'Entschuldigung, können Sie mir sagen, wann der Bus kommt?',
            english: 'Excuse me, can you tell me when the bus comes?',
            phonetic: 'Ent-SHOOL-dee-goong, KÖN-nen zee meer ZAH-gen, van dair boos komt?',
          },
        ],
      },
      {
        id: 'a2-l6-reflexive',
        moduleId: 'a2-clauses-reflexive',
        level: 'A2',
        title: 'Reflexive Verbs (mich, dich, sich, uns)',
        subtitle: 'sich freuen, sich beeilen, sich interessieren für, sich treffen',
        minutes: 4,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich interessiere mich für Musik und freue mich auf das Wochenende.',
            english: 'I am interested in music and look forward to the weekend.',
            ruleNote: 'Reflexive pronouns: ich→mich/mir, du→dich/dir, er/sie/es/Sie→sich, wir→uns, ihr→euch.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Everyday German loves reflexive verbs',
            explanation:
              'Many high-frequency expressions include a reflexive pronoun (mich, dich, sich, uns, euch): sich freuen (be happy), sich beeilen (hurry), sich erinnern (remember), sich interessieren für (be interested in).',
            tip: 'Only ich (mich/mir) and du (dich/dir) ever differ between Accusative and Dative—er/sie/es/Sie is ALWAYS "sich"!',
            examples: [
              { de: 'Ich muss mich beeilen!', en: 'I have to hurry!', phonetic: 'Ikh moos mikh beh-EYE-len!' },
              { de: 'Ich freue mich sehr darauf.', en: 'I am really looking forward to it.', phonetic: 'Ikh FROY-eh mikh zair dah-ROWF.' },
            ],
          },
          {
            type: 'speak',
            prompt: 'Say this natural A2 sentence aloud:',
            german: 'Ich interessiere mich sehr für Sprachen.',
            english: 'I am very interested in languages.',
            phonetic: 'Ikh in-teh-reh-SEE-reh mikh zair für SHPRAH-khen.',
          },
        ],
      },
    ],
  },
  {
    id: 'a2-adjectives-comparison',
    level: 'A2',
    weekLabel: 'Week 6',
    title: 'Adjective Endings, Comparatives & Polite Requests',
    goal: 'Describe people and things smoothly with accurate endings and comparisons.',
    lessons: [
      {
        id: 'a2-l7-adjectives-comparatives',
        moduleId: 'a2-adjectives-comparison',
        level: 'A2',
        title: 'Adjective Endings & Comparatives (groß → größer → am größten)',
        subtitle: 'The 2-ending shortcut (-e vs. -en) + comparing anything',
        minutes: 5,
        xpReward: 45,
        srsCards: [
          {
            german: 'Ich trinke einen heißen Kaffee in dem kleinen Café.',
            english: 'I am drinking a hot coffee in the small café.',
            ruleNote: 'After der/die/das: adjective ends in -e in Nom singular (and Acc f/n), and -en EVERYWHERE else (all Dative, plural, masc Acc)!',
          },
          {
            german: 'Deutsch ist interessanter als ich dachte, und am besten lernt man täglich.',
            english: 'German is more interesting than I thought, and you learn best daily.',
            ruleNote: 'Comparative: adj + -er + als • Equal: so + adj + wie • Superlative: am + adj + -sten (gut→besser→am besten).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Master 90% of Adjective Endings with 1 Rule',
            explanation:
              'When an adjective follows der/die/das, it only ever takes "-e" or "-en": use "-e" for singular Nominative (der neue Film, die kleine Stadt, das gute Buch) and "-en" for ALL Dative, ALL Plural, and Masculine Accusative!',
            tip: 'Comparatives add "-er + als" (schneller als). Irregular trio: gut → besser → am besten · gern → lieber → am liebsten · viel → mehr → am meisten.',
            examples: [
              { de: 'der neue Film / den neuen Film', en: 'the new movie (Nom / Acc)', phonetic: 'dair NOY-eh film / dayn NOY-en film' },
              { de: 'Berlin ist größer als München.', en: 'Berlin is bigger than Munich.', phonetic: 'Bair-LEEN ist GRÖS-ser als MÜN-khen.' },
              { de: 'Ich trinke lieber Kaffee als Tee.', en: 'I prefer drinking coffee over tea.', phonetic: 'Ikh TRIN-keh LEE-ber KAF-feh als tay.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Which sentence is grammatically correct?',
            germanAudio: 'Ich spreche heute besser als gestern.',
            options: [
              'Ich spreche heute besser als gestern.',
              'Ich spreche heute guter als gestern.',
              'Ich spreche heute besser wie gestern.',
              'Ich spreche heute am besten als gestern.',
            ],
            answer: 'Ich spreche heute besser als gestern.',
            explanation: 'gut → besser (comparative) + "als" (than).',
          },
          {
            type: 'speak',
            prompt: 'Speak a comparison aloud:',
            german: 'Ich spreche heute schon besser als gestern.',
            english: 'Today I already speak better than yesterday.',
            phonetic: 'Ikh SHPREH-kheh HOY-teh shohn BES-ser als GES-tern.',
          },
        ],
      },
      {
        id: 'a2-l8-indefinite-adjectives-pronouns',
        moduleId: 'a2-adjectives-comparison',
        level: 'A2',
        title: 'Adjectives after ein/mein & Demonstrative/Indefinite Pronouns',
        subtitle: 'ein guter Freund, eine neue Wohnung, ein großes Zimmer + dieser, welcher, man, jemand, nichts',
        minutes: 5,
        xpReward: 45,
        srsCards: [
          {
            german: 'Das ist ein guter Film und eine spannende Geschichte.',
            english: 'That is a good movie and an exciting story.',
            ruleNote: 'After ein/kein/mein: adjective carries the missing gender signal in Nom/Acc (ein gut-ER Mann, eine gut-E Frau, ein gut-ES Buch); ALL Dative & Plural = -en!',
          },
          {
            german: 'Welche Jacke gefällt dir? Diese blaue Jacke gefällt mir, niemand hat sie.',
            english: 'Which jacket do you like? I like this blue jacket, nobody has it.',
            ruleNote: 'dieser/welcher mirror der/die/das endings. Indefinites: man (one/you), jemand (someone), niemand (nobody), etwas (something), nichts (nothing).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Adjectives after ein/mein + Pointing & Indefinite Pronouns',
            explanation:
              'Because "ein" has no gender ending for masculine/neuter, the adjective steps in to show the gender: "ein guter Kaffee" (der→-er), "ein neues Handy" (das→-es), "eine nette Kollegin" (die→-e). In Accusative masculine ("einen guten Kaffee") and ALL Dative ("mit einem guten Freund"), use "-en"! Use dieser/welcher like der/die/das, and master everyday indefinites: man, jemand, niemand, etwas, nichts.',
            tip: 'Signal Rule: if "ein" hides the gender, the adjective shows it (-er/-es); in Dative & Masc Acc, ALWAYS -en!',
            examples: [
              { de: 'Ich suche eine helle Wohnung mit einem großen Balkon.', en: 'I am looking for a bright apartment with a big balcony.', phonetic: 'Ikh ZOO-kheh EYE-neh HEL-leh VOH-noong mit EYE-nem GROH-sen bal-KOHN.' },
              { de: 'Man kann hier nichts vergessen — jemand hilft immer.', en: 'You cannot forget anything here — someone always helps.', phonetic: 'Man kan heer nikhts fair-GES-sen — YAY-mant hilft IM-mer.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Complete (das Zimmer = neuter Nominative): "Wir haben ein ___ Zimmer reserviert."',
            germanAudio: 'Wir haben ein ruhiges Zimmer reserviert.',
            options: ['ruhiges', 'ruhiger', 'ruhige', 'ruhigen'],
            answer: 'ruhiges',
            explanation: 'Neuter "ein" does not show "-s", so the adjective carries "-es": ein ruhiges Zimmer.',
          },
          {
            type: 'build',
            prompt: 'Build: "I am looking for a new job in Munich." (der Job)',
            english: 'I am looking for a new job in Munich.',
            tokens: ['Ich', 'suche', 'einen', 'neuen', 'Job', 'in', 'München.'],
            answer: 'Ich suche einen neuen Job in München.',
            explanation: 'Masculine Accusative after "einen" always takes "-en": einen neuen Job.',
          },
          {
            type: 'speak',
            prompt: 'Describe an apartment using indefinite adjective endings:',
            german: 'Ich wohne in einer kleinen Wohnung mit einem schönen Balkon.',
            english: 'I live in a small apartment with a nice balcony.',
            phonetic: 'Ikh VOH-neh in EYE-ner KLY-nen VOH-noong mit EYE-nem SHÖH-nen bal-KOHN.',
          },
        ],
      },
      {
        id: 'a2-l9-polite-konjunktiv-daily',
        moduleId: 'a2-adjectives-comparison',
        level: 'A2',
        title: 'Polite Konjunktiv II & A2 Work, Travel & Media Scenarios',
        subtitle: 'könnte, hätte, wäre, würde + Goethe A2 Speaking: planning, rescheduling & advice',
        minutes: 5,
        xpReward: 45,
        srsCards: [
          {
            german: 'Könnten wir den Termin verschieben? Donnerstag wäre mir lieber.',
            english: 'Could we reschedule the appointment? Thursday would suit me better.',
            ruleNote: 'Polite A2 Konjunktiv II: könnte (could), hätte (would have), wäre (would be), würde + Infinitiv (would …).',
          },
          {
            german: 'Ich würde gern mit dem Zug reisen, weil man unterwegs arbeiten kann.',
            english: 'I would like to travel by train, because you can work along the way.',
            ruleNote: 'Goethe A2 Speaking tip: combine polite Konjunktiv II ("Ich würde gern…") + a "weil"-reason to sound fluent!',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Sound Naturally Polite in Work, Travel & Daily A2 Conversations',
            explanation:
              'Goethe A2 tests real-life negotiation: planning an event with a partner, rescheduling a meeting, booking travel, and talking about work or media. Swapping "kann/habe/ist" for Konjunktiv II ("könnte/hätte/wäre" or "würde + Infinitiv") instantly makes your German polite and natural.',
            tip: 'Top 4 A2 polite openers: "Könnten Sie…?" • "Ich hätte gern…" • "Es wäre super, wenn…" • "Ich würde vorschlagen…"',
            examples: [
              { de: 'Könnten Sie mir bitte die Unterlagen per E-Mail schicken?', en: 'Could you please send me the documents by email?', phonetic: 'KÖN-ten zee meer BIT-teh dee OON-ter-lah-gen pair EE-mayl SHIK-ken?' },
              { de: 'Ich hätte am Freitag Zeit. Passt dir siebzehn Uhr?', en: 'I would have time on Friday. Does 5 PM suit you?', phonetic: 'Ikh HET-teh am FRY-tahk tsite. Past deer ZEEP-tsayn oor?' },
              { de: 'Ich schaue gern Nachrichten online, weil sie aktuell sind.', en: 'I like watching the news online because it is up to date.', phonetic: 'Ikh SHOW-eh gern NAKH-rikh-ten ON-line, vile zee ak-too-EL zint.' },
            ],
          },
          {
            type: 'listen',
            german: 'Es tut mir leid, könnten wir das Treffen auf Samstag verschieben?',
            phonetic: 'Es toot meer lite, KÖN-ten veer das TREF-fen owf ZAMS-tahk fair-SHEE-ben?',
            options: [
              'I am sorry, could we reschedule the meeting to Saturday?',
              'I am happy we met on Saturday.',
              'Could you cancel the train ticket for Saturday?',
              'I forgot where our Saturday meeting is.',
            ],
            answer: 'I am sorry, could we reschedule the meeting to Saturday?',
            explanation: '"könnten wir … verschieben?" is the go-to polite A2 phrase for rescheduling.',
          },
          {
            type: 'build',
            prompt: 'Build a polite suggestion: "I would like to go to the cinema on Saturday."',
            english: 'I would like to go to the cinema on Saturday.',
            tokens: ['Ich', 'würde', 'am', 'Samstag', 'gern', 'ins', 'Kino', 'gehen.'],
            answer: 'Ich würde am Samstag gern ins Kino gehen.',
            explanation: '"würde" sits in slot #2 and kicks the infinitive "gehen" to the very end.',
          },
          {
            type: 'speak',
            prompt: 'Practice a Goethe A2 planning/rescheduling turn aloud:',
            german: 'Könnten wir uns am Samstag treffen? Das wäre super!',
            english: 'Could we meet on Saturday? That would be great!',
            phonetic: 'KÖN-ten veer oons am ZAMS-tahk TREF-fen? Das VAY-reh ZOO-per!',
          },
        ],
      },
    ],
  },
]
