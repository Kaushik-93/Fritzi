import type { CurriculumModule } from './types'

/**
 * Complete CEFR A1 Curriculum (~0.5 Month · Weeks 1–2 at 1 hr/day).
 * Covers 100% of Goethe A1 grammar & foundational speaking in bite-sized lessons.
 */
export const A1_MODULES: CurriculumModule[] = [
  {
    id: 'a1-sounds-greetings',
    level: 'A1',
    weekLabel: 'Week 1 · Days 1–2',
    title: 'Sounds, Umlauts & Survival Greetings',
    goal: 'Master German phonetics and handle polite everyday openings from day one.',
    lessons: [
      {
        id: 'a1-l1-sounds',
        moduleId: 'a1-sounds-greetings',
        level: 'A1',
        title: 'The 5 Golden Sound Rules & Umlauts',
        subtitle: 'ei/ie, W/V/Z, sch/sp/st, ä/ö/ü, and ß',
        minutes: 4,
        xpReward: 25,
        srsCards: [
          {
            german: 'Mein Wasser, bitte.',
            english: 'My water, please.',
            ruleNote: 'ei = "eye", W = "V", Z = "ts", sch = "sh".',
          },
          {
            german: 'Tschüss! Schönen Tag!',
            english: 'Bye! Have a nice day!',
            ruleNote: 'ü = "ee" with rounded lips; ö = "eh" with rounded lips.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Read any German word with 5 phonetic rules',
            explanation:
              'German spelling is highly consistent. Once you learn 5 letter swaps plus ä/ö/ü/ß, you can pronounce signs, menus, and new vocabulary accurately.',
            tip: 'ei = EYE • ie = EE • W = V • Z = TS • sch = SH • initial sp/st = SHP/SHT.',
            examples: [
              { de: 'mein / Bier', en: 'my / beer', phonetic: 'mine / beer' },
              { de: 'Wasser / Zeit', en: 'water / time', phonetic: 'VAH-ser / tsite' },
              { de: 'Straße / Tschüss', en: 'street / bye', phonetic: 'SHTRAH-seh / tshüs' },
            ],
          },
          {
            type: 'listen',
            german: 'Die Straße ist schön.',
            phonetic: 'Dee SHTRAH-seh ist shöhn.',
            options: ['The street is beautiful.', 'The water is cold.', 'The train is late.', 'The coffee is hot.'],
            answer: 'The street is beautiful.',
            explanation: 'Initial "st" is pronounced "sht", and "ß" is a crisp "ss".',
          },
          {
            type: 'speak',
            prompt: 'Say this aloud (W = V, ei = eye):',
            german: 'Mein Wasser, bitte.',
            english: 'My water, please.',
            phonetic: 'Mine VAH-ser, BIT-teh.',
          },
          {
            type: 'speak',
            prompt: 'Practice umlauts ü and ö:',
            german: 'Tschüss! Schönen Tag!',
            english: 'Bye! Have a nice day!',
            phonetic: 'Tshüs! SHÖH-nen tahk!',
          },
        ],
      },
      {
        id: 'a1-l2-greetings',
        moduleId: 'a1-sounds-greetings',
        level: 'A1',
        title: 'Greetings, Introductions & Formal Sie vs. du',
        subtitle: 'Introduce yourself and switch naturally between friends and strangers',
        minutes: 4,
        xpReward: 25,
        srsCards: [
          {
            german: 'Entschuldigung, wie heißen Sie?',
            english: 'Excuse me, what is your name? (formal)',
            ruleNote: 'Use "Sie" (always capitalized) with strangers/work, "du" with friends/family.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Formal "Sie" vs. Informal "du"',
            explanation:
              'German distinguishes polite "Sie" (used with adults you don’t know, shops, offices) from casual "du" (friends, peers, kids). "Sie" always takes the infinitive verb ending (-en).',
            tip: 'Wie heißt du? (informal) ↔ Wie heißen Sie? (formal).',
            examples: [
              { de: 'Guten Morgen! Wie geht es Ihnen?', en: 'Good morning! How are you? (formal)', phonetic: 'GOO-ten MOR-gen! Vee gayt es EE-nen?' },
              { de: 'Ich spreche ein bisschen Deutsch.', en: 'I speak a little German.', phonetic: 'Ikh SHPREH-kheh ine BIS-khen doytsh.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build: "I speak a little German."',
            english: 'I speak a little German.',
            tokens: ['Ich', 'spreche', 'ein', 'bisschen', 'Deutsch.'],
            answer: 'Ich spreche ein bisschen Deutsch.',
            explanation: '"ein bisschen" = a little bit; verb "spreche" sits in position #2.',
          },
          {
            type: 'speak',
            prompt: 'Introduce yourself clearly:',
            german: 'Hallo, ich lerne Deutsch und spreche ein bisschen.',
            english: 'Hello, I am learning German and speak a little.',
            phonetic: 'HAH-loh, ikh LER-neh doytsh oont SHPREH-kheh ine BIS-khen.',
          },
        ],
      },
    ],
  },
  {
    id: 'a1-verbs-present',
    level: 'A1',
    weekLabel: 'Week 1 · Days 3–4',
    title: 'Present Tense Verbs, sein & haben',
    goal: 'Conjugate regular, stem-changing, and core irregular verbs automatically.',
    lessons: [
      {
        id: 'a1-l3-conjugation',
        moduleId: 'a1-verbs-present',
        level: 'A1',
        title: 'The Present Tense Engine (-e, -st, -t, -en)',
        subtitle: 'Plus irregular powerhouses sein (to be) and haben (to have)',
        minutes: 5,
        xpReward: 30,
        srsCards: [
          {
            german: 'ich lerne, du lernst, er lernt, wir lernen',
            english: 'I learn, you learn, he learns, we learn',
            ruleNote: 'Regular present endings: ich -e, du -st, er/sie/es -t, wir/sie/Sie -en, ihr -t.',
          },
          {
            german: 'Ich bin müde, aber ich habe Zeit.',
            english: 'I am tired, but I have time.',
            ruleNote: 'sein: bin/bist/ist/sind/seid • haben: habe/hast/hat/haben/habt.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'One 5-ending table unlocks thousands of verbs',
            explanation:
              'Remove "-en" from any regular verb (lernen → lern-) and add: ich -e, du -st, er/sie/es -t, wir/sie/Sie -en, ihr -t. Memorize "sein" (bin/bist/ist/sind) and "haben" (habe/hast/hat/haben) separately.',
            tip: 'Remember "E-S-T-E-N-T": ich -e, du -st, er -t, wir -en, ihr -t, sie/Sie -en!',
            examples: [
              { de: 'ich wohne / du wohnst / er wohnt', en: 'I live / you live / he lives', phonetic: 'ikh VOH-neh / doo vohnst / air vohnt' },
              { de: 'ich bin / du bist / er ist / wir sind', en: 'I am / you are / he is / we are', phonetic: 'ikh bin / doo bist / air ist / veer zint' },
              { de: 'du sprichst / er fährt (stem-change)', en: 'you speak / he drives', phonetic: 'doo shprikhst / air fairt' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Which conjugation is correct for "du" + "sprechen" (stem-changing e → i)?',
            germanAudio: 'Du sprichst gut Deutsch.',
            options: ['Du sprichst', 'Du sprechst', 'Du sprecht', 'Du sprechen'],
            answer: 'Du sprichst',
            explanation: 'Strong verbs with e→i or a→ä change their vowel in "du" and "er/sie/es" (du sprichst, er fährt).',
          },
          {
            type: 'speak',
            prompt: 'Practice sein and haben in one natural sentence:',
            german: 'Ich bin neu hier und habe viele Fragen.',
            english: 'I am new here and have many questions.',
            phonetic: 'Ikh bin noy heer oont HAH-beh FEE-leh FRAH-gen.',
          },
        ],
      },
      {
        id: 'a1-l3b-numbers-time-dates',
        moduleId: 'a1-verbs-present',
        level: 'A1',
        title: 'Numbers, Prices, Clock Time & Dates',
        subtitle: 'Counting, shopping prices, formal/informal Uhrzeit & ordinal dates',
        minutes: 5,
        xpReward: 30,
        srsCards: [
          {
            german: 'Es ist halb drei, der Termin ist am dritten Mai.',
            english: 'It is 2:30, the appointment is on May 3rd.',
            ruleNote: 'halb drei = halfway to 3 (2:30)! Ordinal dates use am + -ten (1–19) or -sten (20+).',
          },
          {
            german: 'Wie viel kostet das? Das kostet vier Euro fünfzig.',
            english: 'How much does that cost? That costs 4.50 euros.',
            ruleNote: 'Two-digit numbers reverse ones-before-tens: 21 = einundzwanzig, 45 = fünfundvierzig.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Master German Numbers, Prices, Time & Dates',
            explanation:
              'Numbers 21–99 say the ones digit first (24 = vierundzwanzig). For clock time, official announcements use 24-hour time ("14:30 = vierzehn Uhr dreißig"), while everyday speech uses "halb" for halfway TO the next hour ("halb drei" = 2:30). Dates after "am" add -ten (1–19) or -sten (20+).',
            tip: 'Watch out! "halb drei" = 2:30 (NOT 3:30) • am ersten (1st), am dritten (3rd), am zwanzigsten (20th).',
            examples: [
              { de: 'einundzwanzig / dreiundvierzig', en: '21 / 43', phonetic: 'INE-oont-tsvan-tsikh / DRY-oont-feer-tsikh' },
              { de: 'Wie spät ist es? Es ist Viertel nach acht.', en: 'What time is it? It is 8:15.', phonetic: 'Vee shpayt ist es? Es ist FEER-tel nakh akht.' },
              { de: 'Heute ist der fünfte Juni. / Am fünften Juni.', en: 'Today is June 5th. / On June 5th.', phonetic: 'HOY-teh ist dair FÜNF-teh YOO-nee. / Am FÜNF-ten YOO-nee.' },
            ],
          },
          {
            type: 'listen',
            german: 'Der Zug fährt um vierzehn Uhr dreißig ab.',
            phonetic: 'Dair tsook fairt oom FEER-tsayn oor DRY-sikh ap.',
            options: [
              'The train departs at 2:30 PM (14:30).',
              'The train departs at 4:30 PM (16:30).',
              'The train costs 14.30 euros.',
              'The train arrives on the 14th.',
            ],
            answer: 'The train departs at 2:30 PM (14:30).',
            explanation: 'Official German schedules use 24-hour time: vierzehn Uhr dreißig = 14:30 (2:30 PM).',
          },
          {
            type: 'mc',
            prompt: 'What time is "halb neun" in everyday German?',
            germanAudio: 'Wir treffen uns um halb neun.',
            options: ['8:30', '9:30', '8:15', '9:15'],
            answer: '8:30',
            explanation: '"halb neun" means halfway toward 9 o’clock — so it is 8:30.',
          },
          {
            type: 'build',
            prompt: 'Build: "How much does the ticket cost?"',
            english: 'How much does the ticket cost?',
            tokens: ['Wie', 'viel', 'kostet', 'die', 'Fahrkarte?'],
            answer: 'Wie viel kostet die Fahrkarte?',
            explanation: 'W-question "Wie viel" takes slot #1, verb "kostet" stays in slot #2.',
          },
          {
            type: 'speak',
            prompt: 'Ask for the price and confirm a date aloud:',
            german: 'Wie viel kostet das? Ich komme am dritten Mai.',
            english: 'How much does that cost? I am coming on May 3rd.',
            phonetic: 'Vee feel KOS-tet das? Ikh KOM-meh am DRIT-ten my.',
          },
        ],
      },
    ],
  },
  {
    id: 'a1-nouns-accusative',
    level: 'A1',
    weekLabel: 'Week 1 · Days 5–7',
    title: 'Gender, Possessives & Accusative Case',
    goal: 'Use der/die/das, plurals, mein/dein, and Accusative direct objects accurately.',
    lessons: [
      {
        id: 'a1-l4-genders-possessives',
        moduleId: 'a1-nouns-accusative',
        level: 'A1',
        title: 'der / die / das, Plurals & Possessives',
        subtitle: 'Gender shortcuts + mein, dein, sein, ihr, unser',
        minutes: 5,
        xpReward: 30,
        srsCards: [
          {
            german: 'die Wohnung, das Brötchen, der Montag',
            english: 'the apartment, the bread roll, Monday',
            ruleNote: '-ung/-heit/-keit/-ion = die; -chen/-lein = das; days/months = der; all plurals = die.',
          },
          {
            german: 'Das ist mein Bruder und meine Schwester.',
            english: 'That is my brother and my sister.',
            ruleNote: 'Possessives add "-e" before feminine & plural nouns (mein Kaffee, meine Tasche).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Predict noun genders + match possessives',
            explanation:
              'Every noun is der (m), die (f), or das (n); ALL plurals are die. Possessives (mein, dein, sein, ihr, unser) take NO ending for der/das, and add "-e" for die/plural.',
            tip: '-ung/-heit/-keit = ALWAYS die • -chen/-lein = ALWAYS das • meine/deine for feminine & plural.',
            examples: [
              { de: 'mein Vater / meine Mutter', en: 'my father / my mother', phonetic: 'mine FAH-ter / MY-neh MOO-ter' },
              { de: 'die Rechnung / die Zeitung', en: 'the bill / the newspaper', phonetic: 'dee REKH-noong / dee TSY-toong' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Complete: "Das ist ___ Freundin." (die Freundin = feminine)',
            germanAudio: 'Das ist meine Freundin.',
            options: ['meine', 'mein', 'meinen', 'meinem'],
            answer: 'meine',
            explanation: 'Feminine nouns in Nominative take "-e" on possessives: meine Freundin.',
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud:',
            german: 'Das ist mein Freund und meine Schwester.',
            english: 'That is my friend and my sister.',
            phonetic: 'Das ist mine froynt oont MY-neh SHVES-ter.',
          },
        ],
      },
      {
        id: 'a1-l5-accusative',
        moduleId: 'a1-nouns-accusative',
        level: 'A1',
        title: 'The Accusative Case (Direct Objects)',
        subtitle: 'The ONE change you must nail: masculine der → den / ein → einen',
        minutes: 5,
        xpReward: 35,
        srsCards: [
          {
            german: 'Ich trinke einen Kaffee und esse einen Apfel.',
            english: 'I am drinking a coffee and eating an apple.',
            ruleNote: 'Accusative only changes MASCULINE: der→den, ein→einen, kein→keinen, mein→meinen.',
          },
          {
            german: 'Das Geschenk ist für meinen Freund.',
            english: 'The gift is for my friend.',
            ruleNote: 'Accusative prepositions (FUDGE-O): für, um, durch, gegen, ohne.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Accusative is easier than you think: ONLY masculine changes!',
            explanation:
              'When a noun is the direct object of a verb (what you have, buy, see, drink, need) OR follows "für, um, durch, gegen, ohne", ONLY masculine changes: der → den, ein → einen, kein → keinen. die, das, and plural stay identical!',
            tip: 'Memory acronym for Accusative prepositions: F-U-D-G-O (für, um, durch, gegen, ohne).',
            examples: [
              { de: 'Ich hätte gern einen Kaffee.', en: 'I would like a coffee. (der Kaffee)', phonetic: 'Ikh HET-teh gern EYE-nen KAF-feh.' },
              { de: 'Ich kaufe eine Jacke und ein Buch.', en: 'I buy a jacket and a book. (no change)', phonetic: 'Ikh KOW-feh EYE-neh YAH-keh oont ine bookh.' },
              { de: 'Ohne einen Regenschirm', en: 'without an umbrella', phonetic: 'OH-neh EYE-nen RAY-gen-shirm' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Fill in the blank (der Tisch = masculine): "Ich brauche ___ Tisch."',
            germanAudio: 'Ich brauche einen Tisch.',
            options: ['einen', 'ein', 'eine', 'einem'],
            answer: 'einen',
            explanation: '"brauchen" takes a direct object (Accusative), so masculine "ein" becomes "einen".',
          },
          {
            type: 'build',
            prompt: 'Build: "I don’t have a brother." (der Bruder)',
            english: 'I do not have a brother.',
            tokens: ['Ich', 'habe', 'keinen', 'Bruder.'],
            answer: 'Ich habe keinen Bruder.',
            explanation: '"haben" takes Accusative, so masculine "kein" → "keinen".',
          },
          {
            type: 'speak',
            prompt: 'Order using Accusative masculine:',
            german: 'Ich nehme einen Kaffee ohne Zucker.',
            english: 'I will take a coffee without sugar.',
            phonetic: 'Ikh NAY-meh EYE-nen KAF-feh OH-neh TSOOK-er.',
          },
        ],
      },
      {
        id: 'a1-l5b-pronouns-conjunctions',
        moduleId: 'a1-nouns-accusative',
        level: 'A1',
        title: 'Accusative Pronouns, W-Questions & und/aber/oder/denn',
        subtitle: 'mich, dich, ihn, sie, es, uns + Wer/Wo/Woher/Wohin/Warum + Position-0 connectors',
        minutes: 5,
        xpReward: 35,
        srsCards: [
          {
            german: 'Kennst du ihn? Ja, ich treffe ihn oft, aber heute nicht.',
            english: 'Do you know him? Yes, I meet him often, but not today.',
            ruleNote: 'Accusative pronouns: mich, dich, ihn, sie, es, uns, euch, sie/Sie. Position-0 connectors (und, aber, oder, denn) keep normal V2 order.',
          },
          {
            german: 'Woher kommst du und wohin fährst du am Wochenende?',
            english: 'Where do you come from and where are you going on the weekend?',
            ruleNote: 'Wo = where (location), Woher = from where (origin), Wohin = to where (destination).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Pronouns in Accusative + W-Fragen + Position-0 Connectors',
            explanation:
              'When replacing a direct object with a pronoun, use Accusative: ich→mich, du→dich, er→ihn, sie→sie, es→es, wir→uns, ihr→euch. Connect two main clauses effortlessly with Position-0 conjunctions (und, aber, oder, denn)—they never change V2 word order!',
            tip: 'Position-0 (ADUSO): aber, denn, und, sondern, oder → Verb STILL stays in slot #2!',
            examples: [
              { de: 'Ich rufe dich morgen an, denn ich habe heute wenig Zeit.', en: 'I will call you tomorrow, because I have little time today.', phonetic: 'Ikh ROO-feh dikh MOR-gen an, den ikh HAH-beh HOY-teh VAY-nikh tsite.' },
              { de: 'Wo wohnst du? Woher kommst du? Wohin gehst du?', en: 'Where do you live? Where are you from? Where are you going?', phonetic: 'Voh vohnst doo? Voh-HAIR komst doo? Voh-HIN gayst doo?' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Replace "der Film" (masculine direct object): "Ich finde ___ sehr gut."',
            germanAudio: 'Ich finde ihn sehr gut.',
            options: ['ihn', 'er', 'ihm', 'sie'],
            answer: 'ihn',
            explanation: 'Masculine "er" becomes "ihn" as a direct object (Accusative).',
          },
          {
            type: 'build',
            prompt: 'Build using Position-0 "denn": "I stay at home, because I am tired."',
            english: 'I stay at home, because I am tired.',
            tokens: ['Ich', 'bleibe', 'zu', 'Hause,', 'denn', 'ich', 'bin', 'müde.'],
            answer: 'Ich bleibe zu Hause, denn ich bin müde.',
            explanation: '"denn" sits in position 0, so "ich bin müde" keeps standard V2 order.',
          },
          {
            type: 'speak',
            prompt: 'Ask a W-question and use an Accusative pronoun:',
            german: 'Woher kommst du? Ich verstehe dich sehr gut.',
            english: 'Where do you come from? I understand you very well.',
            phonetic: 'Voh-HAIR komst doo? Ikh fair-SHTAY-eh dikh zair goot.',
          },
        ],
      },
    ],
  },
  {
    id: 'a1-structure-modals',
    level: 'A1',
    weekLabel: 'Week 2 · Days 8–14',
    title: 'V2 Word Order, Modals, Separable Verbs & Imperative',
    goal: 'Speak complete A1 sentences using modals, questions, negation, and commands.',
    lessons: [
      {
        id: 'a1-l6-v2-questions-negation',
        moduleId: 'a1-structure-modals',
        level: 'A1',
        title: 'V2 Rule, Questions & nicht vs. kein',
        subtitle: 'Lock in German sentence rhythm once and for all',
        minutes: 5,
        xpReward: 35,
        srsCards: [
          {
            german: 'Heute lerne ich eine Stunde Deutsch.',
            english: 'Today I am studying German for one hour.',
            ruleNote: 'V2 Rule: Conjugated verb is ALWAYS slot #2; subject moves to slot #3 if another element starts.',
          },
          {
            german: 'Ich habe keine Zeit, ich verstehe das nicht.',
            english: 'I have no time, I do not understand that.',
            ruleNote: 'kein negates nouns with ein/no article; nicht negates verbs, adjectives, and specific nouns.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: '3 Core Sentence Rules of A1 German',
            explanation:
              '1) Statements put the verb in Slot #2 ("Heute habe ich Zeit"). 2) Yes/No questions put the verb in Slot #1 ("Hast du Zeit?"). 3) Use "kein" before nouns and "nicht" for verbs/adjectives.',
            tip: 'Never translate English "do"! "Sprichst du Deutsch?" = Do you speak German?',
            examples: [
              { de: 'Morgen fahre ich nach München.', en: 'Tomorrow I am going to Munich.', phonetic: 'MOR-gen FAH-reh ikh nakh MÜN-khen.' },
              { de: 'Ich habe kein Auto.', en: 'I do not have a car.', phonetic: 'Ikh HAH-beh kine OW-toh.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Apply V2! Build: "Tomorrow I am working at home."',
            english: 'Tomorrow I am working at home.',
            tokens: ['Morgen', 'arbeite', 'ich', 'zu', 'Hause.'],
            answer: 'Morgen arbeite ich zu Hause.',
            explanation: '"Morgen" is slot #1, so "arbeite" must stay in slot #2.',
          },
          {
            type: 'speak',
            prompt: 'Say this polite question out loud:',
            german: 'Entschuldigung, können Sie bitte langsam sprechen?',
            english: 'Excuse me, can you please speak slowly?',
            phonetic: 'Ent-SHOOL-dee-goong, KÖN-nen zee BIT-teh LANG-zahm SHPREH-khen?',
          },
        ],
      },
      {
        id: 'a1-l7-modals-separable-imperative',
        moduleId: 'a1-structure-modals',
        level: 'A1',
        title: 'Modal Verbs, Separable Verbs & Imperative',
        subtitle: 'The German sentence bracket (Satzklammer) + am/im/um time prepositions',
        minutes: 5,
        xpReward: 40,
        srsCards: [
          {
            german: 'Ich muss am Montag früh aufstehen.',
            english: 'I have to wake up early on Monday.',
            ruleNote: 'Modal verb in #2 kicks the second verb (infinitive) to the very end! am + day, im + month, um + clock time.',
          },
          {
            german: 'Gehen Sie geradeaus und biegen Sie links ab!',
            english: 'Go straight ahead and turn left!',
            ruleNote: 'Formal Imperative = Verb + Sie; separable prefix (ab-) goes to the end.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'The German Bracket: Slot #2 … Very End',
            explanation:
              'With modal verbs (können, müssen, wollen, dürfen, sollen, möchten), put the modal in Slot #2 and kick the main action verb to the END. With separable verbs (aufstehen, einkaufen), the prefix flies to the END. Time prepositions: am Montag, im Juli, um 8 Uhr.',
            tip: 'Bracket: "Ich KANN gut Deutsch SPRECHEN." • "Ich STEHE um 7 Uhr AUF."',
            examples: [
              { de: 'Ich muss heute einkaufen.', en: 'I have to go shopping today.', phonetic: 'Ikh moos HOY-teh INE-kow-fen.' },
              { de: 'Wir treffen uns am Freitag um 18 Uhr.', en: 'We meet on Friday at 6 PM.', phonetic: 'Veer TREF-fen oons am FRY-tahk oom AKHT-tsayn oor.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build: "I want to speak German every day."',
            english: 'I want to speak German every day.',
            tokens: ['Ich', 'möchte', 'jeden', 'Tag', 'Deutsch', 'sprechen.'],
            answer: 'Ich möchte jeden Tag Deutsch sprechen.',
            explanation: '"möchte" in #2, infinitive "sprechen" at the very end.',
          },
          {
            type: 'speak',
            prompt: 'Use a separable verb and time preposition:',
            german: 'Ich stehe am Montag um sieben Uhr auf.',
            english: 'I get up on Monday at seven o’clock.',
            phonetic: 'Ikh SHTAY-eh am MOHN-tahk oom ZEE-ben oor owf.',
          },
        ],
      },
    ],
  },
  {
    id: 'a1-everyday-perfekt',
    level: 'A1',
    weekLabel: 'Week 2 · Days 11–14',
    title: 'Everyday Survival: Local Prepositions, Daily Life & A1 Perfekt',
    goal: 'Handle directions, appointments, housing, health, and basic past-tense stories required for Start Deutsch 1.',
    lessons: [
      {
        id: 'a1-l8-local-prepositions-daily',
        moduleId: 'a1-everyday-perfekt',
        level: 'A1',
        title: 'Local Prepositions & Everyday A1 Situations',
        subtitle: 'nach, zu, bei, aus, mit + Housing, Shopping, Health & Appointments',
        minutes: 5,
        xpReward: 35,
        srsCards: [
          {
            german: 'Ich fahre mit der U-Bahn zum Arzt und dann nach Hause.',
            english: 'I am taking the subway to the doctor and then home.',
            ruleNote: 'nach = cities/countries without article & "nach Hause"; zu = people/places (zum Arzt, zur Arbeit); bei = at someone’s place/work.',
          },
          {
            german: 'Mir tut der Kopf weh. Ich möchte einen Termin vereinbaren.',
            english: 'My head hurts. I would like to make an appointment.',
            ruleNote: 'Health formula: "Mir tut der/die/das [body part] weh." • Appointments: "Ich möchte einen Termin vereinbaren."',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Essential A1 Local Prepositions & Real-Life Survival',
            explanation:
              'Start Deutsch 1 focuses on everyday life: getting around, housing, shopping, health, and appointments. Use "nach" for cities/countries and "nach Hause", "zu" (zum/zur) for places & people, "bei" for being at work/someone’s place, "aus" for origin, and "mit" for transport.',
            tip: 'zu Hause = at home (resting) • nach Hause = going home (motion) • zum Arzt = to the doctor.',
            examples: [
              { de: 'Ich komme aus Indien und wohne in einer kleinen Wohnung.', en: 'I come from India and live in a small apartment.', phonetic: 'Ikh KOM-meh ows IN-dee-en oont VOH-neh in EYE-ner KLY-nen VOH-noong.' },
              { de: 'Ich gehe zum Arzt, mein Hals tut weh.', en: 'I am going to the doctor, my throat hurts.', phonetic: 'Ikh GAY-eh tsoom artst, mine hals toot vay.' },
              { de: 'Haben Sie am Dienstag einen Termin frei?', en: 'Do you have an appointment free on Tuesday?', phonetic: 'HAH-ben zee am DEENS-tahk EYE-nen tair-MEEN fry?' },
            ],
          },
          {
            type: 'listen',
            german: 'Ich fahre mit dem Bus zur Arbeit und gehe um sechs nach Hause.',
            phonetic: 'Ikh FAH-reh mit daym boos tsoor AR-bite oont GAY-eh oom zeks nakh HOW-zeh.',
            options: [
              'I take the bus to work and go home at six.',
              'I walk to the doctor and stay at home.',
              'I take the train to Berlin at six.',
              'I work at home on Tuesdays.',
            ],
            answer: 'I take the bus to work and go home at six.',
            explanation: '"mit dem Bus" = by bus, "zur Arbeit" = to work, "nach Hause" = (going) home.',
          },
          {
            type: 'mc',
            prompt: 'Which phrase correctly means "I am going home"?',
            germanAudio: 'Ich gehe jetzt nach Hause.',
            options: ['Ich gehe nach Hause.', 'Ich gehe zu Hause.', 'Ich gehe bei Hause.', 'Ich gehe aus Hause.'],
            answer: 'Ich gehe nach Hause.',
            explanation: 'Use "nach Hause" for going home, and "zu Hause" for already being at home.',
          },
          {
            type: 'speak',
            prompt: 'Practice booking a doctor’s appointment:',
            german: 'Guten Tag, ich möchte bitte einen Termin beim Arzt vereinbaren.',
            english: 'Hello, I would like to make an appointment at the doctor’s, please.',
            phonetic: 'GOO-ten tahk, ikh MÖKH-teh BIT-teh EYE-nen tair-MEEN bime artst fair-INE-bah-ren.',
          },
        ],
      },
      {
        id: 'a1-l9-a1-perfekt-imperative',
        moduleId: 'a1-everyday-perfekt',
        level: 'A1',
        title: 'A1 Perfekt Basics & Informal Imperative (du / ihr)',
        subtitle: 'Talk about your weekend with haben/sein + give friendly commands',
        minutes: 5,
        xpReward: 40,
        srsCards: [
          {
            german: 'Am Wochenende habe ich gekocht und bin im Park spazieren gegangen.',
            english: 'On the weekend I cooked and went for a walk in the park.',
            ruleNote: 'A1 Perfekt: haben/sein in #2 + Partizip II at the end (gemacht, gekauft, gegessen, gefahren, gegangen).',
          },
          {
            german: 'Komm bitte rein! Lies den Text! Sprecht langsam!',
            english: 'Please come in! Read the text! Speak slowly (you all)!',
            ruleNote: 'du-Imperative drops -st and "du" (du kommst → Komm!); ihr-Imperative keeps -t without "ihr" (Sprecht!).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Your First Past-Tense Sentences + Friendly Commands',
            explanation:
              'Goethe A1 expects you to understand and use core Perfekt verbs for daily life: "haben" + gemacht/gekauft/gelernt/gegessen, and "sein" + gegangen/gefahren/gewesen. For friendly commands to one friend (du), drop "-st" and "du" (Komm! Mach! Lies!); for a group (ihr), use the ihr-form without "ihr" (Kommt! Macht!).',
            tip: 'du-Imperative: du kommst → Komm! • du liest → Lies! • du fährst → Fahr! (drop umlaut ä→a).',
            examples: [
              { de: 'Ich habe gestern Deutsch gelernt und Pizza gegessen.', en: 'Yesterday I studied German and ate pizza.', phonetic: 'Ikh HAH-beh GES-tern doytsh geh-LERNT oont PIT-sah geh-GES-sen.' },
              { de: 'Wir sind am Sonntag nach Hamburg gefahren.', en: 'On Sunday we traveled to Hamburg.', phonetic: 'Veer zint am ZON-tahk nakh HAM-boork geh-FAH-ren.' },
              { de: 'Komm mal her und schau dir das an!', en: 'Come here and take a look at this! (du)', phonetic: 'Kom mahl hair oont show deer das an!' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Which is the correct informal "du" command for "kommen"?',
            germanAudio: 'Komm bitte schnell!',
            options: ['Komm bitte schnell!', 'Kommst bitte schnell!', 'Kommen bitte schnell!', 'Gekommen bitte schnell!'],
            answer: 'Komm bitte schnell!',
            explanation: 'For the du-Imperative, drop "-st" and the pronoun "du": du kommst → Komm!',
          },
          {
            type: 'build',
            prompt: 'Build in A1 Perfekt: "Yesterday I bought bread."',
            english: 'Yesterday I bought bread.',
            tokens: ['Gestern', 'habe', 'ich', 'Brot', 'gekauft.'],
            answer: 'Gestern habe ich Brot gekauft.',
            explanation: 'Helper "habe" stays in slot #2 and Partizip II "gekauft" goes to the very end.',
          },
          {
            type: 'speak',
            prompt: 'Share what you did yesterday in Perfekt:',
            german: 'Gestern habe ich eingekauft und einen Film gesehen.',
            english: 'Yesterday I went shopping and watched a movie.',
            phonetic: 'GES-tern HAH-beh ikh INE-geh-kowft oont EYE-nen film geh-ZAY-en.',
          },
        ],
      },
    ],
  },
]
