import type { CurriculumModule } from './types'

/**
 * Complete CEFR B1 Curriculum (~1.5 Months · Weeks 7–14 at 1 hr/day).
 * Audited against the official Goethe-Zertifikat B1 syllabus (Strukturen & Sprechen Teil 1–3):
 *  - Genitive Case & Genitive Prepositions (wegen, trotz, während, statt)
 *  - Relative Clauses (Nom/Acc/Dat, Prepositions, Genitive dessen/deren, wo & was)
 *  - Passive Voice (Vorgangspassiv Present/Past/Modals & Zustandspassiv)
 *  - Konjunktiv II (Present Wishes/Advice & Past Hypotheticals hätte gemacht / wäre gegangen)
 *  - Infinitive Clauses (zu, um…zu, ohne…zu, statt…zu, damit)
 *  - Temporal/Conditional/Concessive Clauses (bevor, nachdem + Plusquamperfekt, seitdem, sobald, während, obwohl, falls)
 *  - Double Conjunctions (sowohl…als auch, weder…noch, entweder…oder, zwar…aber, nicht nur…sondern auch, je…desto)
 *  - Narrative Präteritum, Partizip I & II as Adjectives, Verbs with Fixed Prepositions (da-/wo-), Futur I & N-Declension
 *  - Goethe-Zertifikat B1 Speaking Exam Mastery (Teil 1 Planning, Teil 2 Presentation, Teil 3 Feedback & Questions).
 */
export const B1_MODULES: CurriculumModule[] = [
  {
    id: 'b1-genitive-relative',
    level: 'B1',
    weekLabel: 'Weeks 7–8',
    title: 'Genitive Case & Relative Clauses',
    goal: 'Express possession/causes formally and describe people, places, or ideas smoothly in one sentence.',
    lessons: [
      {
        id: 'b1-l1-genitive',
        moduleId: 'b1-genitive-relative',
        level: 'B1',
        title: 'The Genitive Case & wegen / trotz / während / statt',
        subtitle: 'des + -s/-es (m/n) · der (f/pl) — essential for B1 reading & speaking',
        minutes: 5,
        xpReward: 45,
        srsCards: [
          {
            german: 'Wegen des schlechten Wetters bleiben wir zu Hause.',
            english: 'Because of the bad weather we are staying home.',
            ruleNote: 'Genitive: der/das → des (+ -s/-es on noun); die/plural → der. Trigger prepositions: wegen, trotz, während, statt.',
          },
          {
            german: 'Trotz der Arbeit habe ich jeden Tag Deutsch geübt.',
            english: 'Despite work, I practiced German every day.',
            ruleNote: '"trotz" (despite) + Genitive: die Arbeit → der Arbeit.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Genitive in 30 Seconds: des + -s/-es, der',
            explanation:
              'Genitive shows possession ("das Auto meines Vaters") and follows 4 high-frequency B1 prepositions: wegen (because of), trotz (despite), während (during), and statt (instead of). Masculine & Neuter take "des/eines" + "-s/-es" on the noun; Feminine & Plural take "der/einer".',
            tip: 'One-syllable masculine/neuter nouns usually add "-es" (des Tages, des Wetters/des Kindes).',
            examples: [
              { de: 'Während der Woche arbeite ich viel.', en: 'During the week I work a lot.', phonetic: 'VEH-rent dair VOKH-eh AR-by-teh ikh feel.' },
              { de: 'Statt eines Kaffees nehme ich einen Tee.', en: 'Instead of a coffee I will take a tea.', phonetic: 'Shtat EYE-nes KAF-fays NAY-meh ikh EYE-nen tay.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Complete (der Regen = masculine): "Wegen ___ Regens nehme ich den Bus."',
            germanAudio: 'Wegen des Regens nehme ich den Bus.',
            options: ['des', 'dem', 'den', 'der'],
            answer: 'des',
            explanation: '"wegen" takes Genitive; masculine "der Regen" becomes "des Regens".',
          },
          {
            type: 'speak',
            prompt: 'Speak a natural B1 Genitive sentence:',
            german: 'Trotz des schlechten Wetters gehe ich spazieren.',
            english: 'Despite the bad weather I am going for a walk.',
            phonetic: 'Trots des SHLEKH-ten VET-ters GAY-eh ikh shpah-TSEE-ren.',
          },
        ],
      },
      {
        id: 'b1-l2-relative',
        moduleId: 'b1-genitive-relative',
        level: 'B1',
        title: 'Relative Clauses (der, die, das, den, dem, denen)',
        subtitle: 'Describe people, jobs, and objects without chopping sentences in half',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Das ist der Kollege, mit dem ich arbeite.',
            english: 'That is the colleague with whom I work.',
            ruleNote: 'Relative pronoun gets GENDER/NUMBER from the noun it refers to, and CASE from its role inside the relative clause; verb goes to the END!',
          },
          {
            german: 'Ich suche eine Wohnung, die ruhig und hell ist.',
            english: 'I am looking for an apartment that is quiet and bright.',
            ruleNote: 'Relative clauses are always framed by commas and kick the conjugated verb to the end.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: '2 Steps to Pick Any Relative Pronoun',
            explanation:
              'Relative pronouns look just like der/die/das (except Dative Plural = "denen", Genitive = "dessen/deren"). 1) Match the gender of the noun in the main clause. 2) Match the case needed INSIDE the relative clause. Put the verb at the end!',
            tip: '"Das ist der Film, DEN ich gestern gesehen habe." (Film = masc, seen = Acc → den).',
            examples: [
              { de: 'Die Frau, die dort sitzt, ist meine Chefin.', en: 'The woman who is sitting there is my boss.', phonetic: 'Dee frow, dee dort zitst, ist MY-neh SHEF-in.' },
              { de: 'Der Freund, dem ich helfe, wohnt in Köln.', en: 'The friend whom I am helping lives in Cologne.', phonetic: 'Dair froynt, daym ikh HEL-feh, vohnt in köln.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build: "That is the book that I am reading." (das Buch)',
            english: 'That is the book that I am reading.',
            tokens: ['Das', 'ist', 'das', 'Buch,', 'das', 'ich', 'lese.'],
            answer: 'Das ist das Buch, das ich lese.',
            explanation: 'Neuter Accusative relative pronoun is "das", and "lese" goes to the end.',
          },
          {
            type: 'speak',
            prompt: 'Speak a B1 relative clause smoothly:',
            german: 'Ich suche einen Job, der mir Spaß macht.',
            english: 'I am looking for a job that is fun for me.',
            phonetic: 'Ikh ZOO-kheh EYE-nen job, dair meer shpahss makht.',
          },
        ],
      },
      {
        id: 'b1-l2b-relative-prepositions-wo-was',
        moduleId: 'b1-genitive-relative',
        level: 'B1',
        title: 'Relative Clauses with Prepositions, dessen/deren, wo & was',
        subtitle: 'in der, über den, dessen, alles was & cities with wo',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Das ist die Stadt, in der ich seit drei Jahren wohne.',
            english: 'That is the city in which I have been living for three years.',
            ruleNote: 'Place the preposition right BEFORE the relative pronoun; the preposition determines the case (in + Dat → die Stadt → in der).',
          },
          {
            german: 'Er hat alles erklärt, was für die Prüfung wichtig ist.',
            english: 'He explained everything that is important for the exam.',
            ruleNote: 'Use "was" (not "das") after alles, etwas, nichts, viel, or a whole clause. Use "wo" after place names without articles (Berlin, wo…).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Prepositions, "dessen/deren", "wo" & "was" in Relative Clauses',
            explanation:
              'When the verb inside a relative clause needs a preposition, put it right before the relative pronoun ("der Freund, auf den ich warte"). Use "dessen" (masc/neut) or "deren" (fem/pl) for "whose". Use "was" after alles/etwas/nichts or a whole sentence, and "wo" for places ("in München, wo ich studiere").',
            tip: 'Whole-sentence comment: "Sie kommt pünktlich, was mich sehr freut." (…which makes me very happy).',
            examples: [
              { de: 'Das ist der Kollege, dessen Idee gewonnen hat.', en: 'That is the colleague whose idea won.', phonetic: 'Das ist dair kol-LAY-geh, DES-sen ee-DAY geh-VON-nen hat.' },
              { de: 'Es gibt nichts, was mich mehr motiviert.', en: 'There is nothing that motivates me more.', phonetic: 'Es gipt nikhts, vas mikh mair moh-tee-VEERT.' },
            ],
          },
          {
            type: 'listen',
            german: 'Das ist die Stadt, in der ich wohne.',
            phonetic: 'Das ist dee shtat, in dair ikh VOH-neh.',
            options: [
              'That is the city in which I live.',
              'That is the city to which I am driving.',
              'That is the street where I work.',
              'That is the city whose name I forgot.',
            ],
            answer: 'That is the city in which I live.',
            explanation: '"wohnen in" takes Dative for location; feminine "die Stadt" becomes "in der".',
          },
          {
            type: 'mc',
            prompt: 'Choose the correct B1 relative pronoun: "Das ist alles, ___ ich dazu sagen kann."',
            germanAudio: 'Das ist alles, was ich dazu sagen kann.',
            options: ['was', 'das', 'wo', 'dessen'],
            answer: 'was',
            explanation: 'After indefinite pronouns like "alles", "etwas", or "nichts", German always uses "was".',
          },
          {
            type: 'speak',
            prompt: 'Speak a relative clause with a preposition:',
            german: 'Das ist das Thema, über das wir heute sprechen.',
            english: 'That is the topic about which we are speaking today.',
            phonetic: 'Das ist das TAY-mah, Ü-ber das veer HOY-teh SHPREH-khen.',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-passive-konjunktiv',
    level: 'B1',
    weekLabel: 'Weeks 9–10',
    title: 'Passive Voice & Konjunktiv II',
    goal: 'Describe processes and results objectively (Passive) and express wishes, advice, and past hypotheticals.',
    lessons: [
      {
        id: 'b1-l3-passive',
        moduleId: 'b1-passive-konjunktiv',
        level: 'B1',
        title: 'Passive Voice (werden + Partizip II)',
        subtitle: 'Present Passive (wird gemacht), Past Passive (wurde gemacht) & Modal Passive',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Hier wird Deutsch gesprochen. Das Haus wurde 1990 gebaut.',
            english: 'German is spoken here. The house was built in 1990.',
            ruleNote: 'Process Passive = werden (wird/wurde) in #2 + Partizip II at the end. Agent uses "von + Dative".',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Passive Formula: werden + Partizip II at the end',
            explanation:
              'Use Vorgangspassiv when the action matters more than who did it: Present = "wird/werden + Partizip II". Past = "wurde/wurden + Partizip II". With a modal verb: "Das muss heute erledigt werden."',
            tip: 'Present: "Das Auto wird repariert." • Past: "Das Auto wurde repariert." • Agent: "von einem Mechaniker".',
            examples: [
              { de: 'Hier wird nur Deutsch gesprochen.', en: 'Only German is spoken here.', phonetic: 'Heer virt noor doytsh geh-SHPROKH-en.' },
              { de: 'Der Termin wurde leider verschoben.', en: 'The appointment was unfortunately postponed.', phonetic: 'Dair tair-MEEN VOOR-deh LY-der fair-SHOH-ben.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'How do you say "My laptop was repaired yesterday"?',
            germanAudio: 'Mein Laptop wurde gestern repariert.',
            options: [
              'Mein Laptop wurde gestern repariert.',
              'Mein Laptop hat gestern repariert.',
              'Mein Laptop wird gestern repariert.',
              'Mein Laptop war gestern reparieren.',
            ],
            answer: 'Mein Laptop wurde gestern repariert.',
            explanation: 'Past process passive uses "wurde" + Partizip II ("repariert").',
          },
          {
            type: 'speak',
            prompt: 'Use Passive with a modal verb:',
            german: 'Das Problem muss schnell gelöst werden.',
            english: 'The problem must be solved quickly.',
            phonetic: 'Das proh-BLAYM moos shnel geh-LÖST VAIR-den.',
          },
        ],
      },
      {
        id: 'b1-l3b-zustandspassiv',
        moduleId: 'b1-passive-konjunktiv',
        level: 'B1',
        title: 'Zustandspassiv (State Passive: sein + Partizip II)',
        subtitle: 'Result vs. process: "Das Geschäft ist geöffnet" vs. "wird geöffnet"',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Das Fenster ist geöffnet und der Tisch ist schon reserviert.',
            english: 'The window is open and the table is already reserved.',
            ruleNote: 'Zustandspassiv (sein + Partizip II) describes a completed RESULT/STATE; Vorgangspassiv (werden + Partizip II) describes the ACTION in progress.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Process (werden) vs. Result (sein)',
            explanation:
              'German distinguishes between something BEING DONE right now (Vorgangspassiv: "Die Tür wird geschlossen" = is being closed) and the RESULTING STATE afterward (Zustandspassiv: "Die Tür ist geschlossen" = is closed). Past state uses "war + Partizip II".',
            tip: 'Ask yourself: Is someone actively doing it (werden), or is it already in that state (sein)?',
            examples: [
              { de: 'Das Geschäft ist sonntags geschlossen.', en: 'The shop is closed on Sundays.', phonetic: 'Das geh-SHEFT ist ZON-tahks geh-SHLOS-sen.' },
              { de: 'Die E-Mail war schon abgeschickt.', en: 'The email was already sent off.', phonetic: 'Dee EE-mayl vahr shohn AP-geh-shikt.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'You arrive at 9:30 and the table is already reserved (state/result). Which sentence fits?',
            germanAudio: 'Der Tisch ist schon reserviert.',
            options: [
              'Der Tisch ist schon reserviert.',
              'Der Tisch wird schon reserviert.',
              'Der Tisch hat schon reserviert.',
              'Der Tisch wurde gerade reservieren.',
            ],
            answer: 'Der Tisch ist schon reserviert.',
            explanation: 'Zustandspassiv uses "sein + Partizip II" ("ist reserviert") to describe the completed state.',
          },
          {
            type: 'build',
            prompt: 'Build: "All tickets are already sold out."',
            english: 'All tickets are already sold out.',
            tokens: ['Alle', 'Tickets', 'sind', 'schon', 'ausverkauft.'],
            answer: 'Alle Tickets sind schon ausverkauft.',
            explanation: 'Plural "sein" ("sind") + Partizip II ("ausverkauft") expresses the resulting state.',
          },
          {
            type: 'speak',
            prompt: 'State a result clearly with Zustandspassiv:',
            german: 'Die Wohnung ist frisch renoviert und sofort bezugsfertig.',
            english: 'The apartment is freshly renovated and ready to move into immediately.',
            phonetic: 'Dee VOH-noong ist frish reh-noh-VEERT oont zoh-FORT beh-TSOOKS-fair-tikh.',
          },
        ],
      },
      {
        id: 'b1-l4-konjunktiv2',
        moduleId: 'b1-passive-konjunktiv',
        level: 'B1',
        title: 'Konjunktiv II: Wishes, Hypotheticals & Advice',
        subtitle: 'würde + Infinitive, wäre, hätte, könnte, sollte',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Wenn ich mehr Zeit hätte, würde ich noch mehr reisen.',
            english: 'If I had more time, I would travel even more.',
            ruleNote: 'Konjunktiv II: wäre (would be), hätte (would have), könnte (could), sollte (should), würde + infinitive (would do).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Sound polite & express unreal "If… then…" ideas',
            explanation:
              'For 95% of verbs, Konjunktiv II is simply "würde + infinitive at the end". Only 5 high-frequency verbs use their own direct form: wäre (would be), hätte (would have), könnte (could), müsste (would have to), sollte (should).',
            tip: 'Giving friendly B1 advice: "An deiner Stelle würde ich…" (In your place, I would…).',
            examples: [
              { de: 'Wenn ich du wäre, würde ich das machen.', en: 'If I were you, I would do that.', phonetic: 'Ven ikh doo VEH-reh, VÜR-deh ikh das MAKH-en.' },
              { de: 'Du solltest mehr schlafen.', en: 'You should sleep more.', phonetic: 'Doo ZOL-test mair SHLAH-fen.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build: "If I had time, I would come along."',
            english: 'If I had time, I would come along.',
            tokens: ['Wenn', 'ich', 'Zeit', 'hätte,', 'würde', 'ich', 'mitkommen.'],
            answer: 'Wenn ich Zeit hätte, würde ich mitkommen.',
            explanation: 'Verb-Comma-Verb again: "hätte, würde" + infinitive "mitkommen" at the end.',
          },
          {
            type: 'speak',
            prompt: 'Give B1-level advice aloud:',
            german: 'An deiner Stelle würde ich jeden Tag zehn Minuten sprechen.',
            english: 'In your place, I would speak ten minutes every day.',
            phonetic: 'An DY-ner SHTEL-leh VÜR-deh ikh YAY-den tahk tsayn mee-NOO-ten SHPREH-khen.',
          },
        ],
      },
      {
        id: 'b1-l4b-konjunktiv2-past',
        moduleId: 'b1-passive-konjunktiv',
        level: 'B1',
        title: 'Konjunktiv II in the Past (hätte gemacht / wäre gegangen)',
        subtitle: 'Express regrets & "would have" scenarios naturally',
        minutes: 5,
        xpReward: 55,
        srsCards: [
          {
            german: 'Wenn ich früher losgefahren wäre, hätte ich den Zug erreicht.',
            english: 'If I had left earlier, I would have caught the train.',
            ruleNote: 'Past Konjunktiv II = hätte / wäre + Partizip II (mirrors Perfekt: haben→hätte, sein→wäre).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: '"Would have" & "Had I only…": hätte / wäre + Partizip II',
            explanation:
              'To talk about things that did NOT happen in the past (regrets, missed chances), simply swap Perfekt "habe/bin" for "hätte/wäre" and keep the Partizip II at the end! Never use "würde" with "hätte/wäre" here.',
            tip: 'Perfekt: "Ich bin früher gegangen." → Past Konjunktiv II: "Ich wäre früher gegangen."',
            examples: [
              { de: 'Ich hätte dir gern geholfen!', en: 'I would have gladly helped you!', phonetic: 'Ikh HET-teh deer gairn geh-HOL-fen!' },
              { de: 'Ohne deine Hilfe wäre ich zu spät gekommen.', en: 'Without your help I would have arrived too late.', phonetic: 'OH-neh DY-neh HIL-feh VEH-reh ikh tsoo shpayt geh-KOM-men.' },
            ],
          },
          {
            type: 'listen',
            german: 'Ich hätte das früher wissen müssen.',
            phonetic: 'Ikh HET-teh das FRÜ-er VIS-sen MÜS-sen.',
            options: [
              'I should have known that earlier.',
              'I will know that tomorrow.',
              'I already knew that yesterday.',
              'I do not need to know that.',
            ],
            answer: 'I should have known that earlier.',
            explanation: '"hätte … wissen müssen" expresses past regret/obligation ("should have known").',
          },
          {
            type: 'mc',
            prompt: 'Complete ("fahren" uses sein): "Wenn wir früher losgefahren ___, hätten wir keinen Stau gehabt."',
            germanAudio: 'Wenn wir früher losgefahren wären, hätten wir keinen Stau gehabt.',
            options: ['wären', 'hätten', 'würden', 'waren'],
            answer: 'wären',
            explanation: 'Movement verbs like "losfahren" take "sein" in Perfekt, so Past Konjunktiv II uses "wären".',
          },
          {
            type: 'speak',
            prompt: 'Express a polite past hypothetical aloud:',
            german: 'Wenn ich mehr Zeit gehabt hätte, wäre ich länger geblieben.',
            english: 'If I had had more time, I would have stayed longer.',
            phonetic: 'Ven ikh mair tsyt geh-HAPT HET-teh, VEH-reh ikh LENG-er geh-BLEE-ben.',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-infinitive-connectors',
    level: 'B1',
    weekLabel: 'Weeks 11–12',
    title: 'Infinitive Clauses (zu) & Double Conjunctions',
    goal: 'Build fluid B1 multi-clause arguments with um…zu, damit, temporal clauses, Plusquamperfekt, and double conjunctions.',
    lessons: [
      {
        id: 'b1-l5-infinitive-zu',
        moduleId: 'b1-infinitive-connectors',
        level: 'B1',
        title: 'Infinitive Clauses: zu, um…zu, ohne…zu, statt…zu',
        subtitle: 'Express goals ("in order to") and habits naturally — plus damit vs. um…zu',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Ich lerne Deutsch, um in Deutschland zu arbeiten.',
            english: 'I am learning German in order to work in Germany.',
            ruleNote: '"um … zu + Infinitive" = in order to (same subject). With separable verbs, "zu" goes in the middle: auf-zu-stehen!',
          },
          {
            german: 'Er ging weg, ohne sich zu verabschieden.',
            english: 'He left without saying goodbye.',
            ruleNote: 'ohne…zu = without doing; statt…zu = instead of doing. Use "damit" when the two clauses have DIFFERENT subjects.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Master "zu + Infinitive" for natural B1 speech',
            explanation:
              'Use "zu + Infinitive" after verbs/adjectives like versuchen, vergessen, vorhaben, wichtig sein ("Es ist wichtig, jeden Tag zu üben"). Use "um…zu" for purpose ("in order to") when both clauses have the same subject; use "damit" when subjects differ ("Ich spreche langsam, damit du mich verstehst")!',
            tip: 'Separable verb + zu: einkaufen → einzukaufen • anrufen → anzurufen!',
            examples: [
              { de: 'Ich versuche, jeden Tag eine Stunde zu lernen.', en: 'I try to study one hour every day.', phonetic: 'Ikh fair-ZOO-kheh, YAY-den tahk EYE-neh SHTOON-deh tsoo LER-nen.' },
              { de: 'Ich spreche deutlich, damit alle mich verstehen.', en: 'I speak clearly so that everyone understands me.', phonetic: 'Ikh SHPREH-kheh DOYT-likh, dah-MIT AL-leh mikh fair-SHTAY-en.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Two DIFFERENT subjects ("I" and "my friend"): "Ich rufe an, ___ mein Freund Bescheid weiß."',
            germanAudio: 'Ich rufe an, damit mein Freund Bescheid weiß.',
            options: ['damit', 'um', 'ohne', 'statt'],
            answer: 'damit',
            explanation: 'When the main clause and purpose clause have different subjects, use "damit" + conjugated verb at the end.',
          },
          {
            type: 'speak',
            prompt: 'Express your goal using "um…zu":',
            german: 'Ich lerne Deutsch, um mich im Alltag gut zu verständigen.',
            english: 'I am learning German in order to communicate well in daily life.',
            phonetic: 'Ikh LER-neh doytsh, oom mikh im AL-tahk goot tsoo fair-SHTEN-dee-gen.',
          },
        ],
      },
      {
        id: 'b1-l6-connectors-plusquamperfekt',
        moduleId: 'b1-infinitive-connectors',
        level: 'B1',
        title: 'obwohl, nachdem + Plusquamperfekt & je…desto',
        subtitle: 'Contrast ideas, sequence past-before-past, and link cause & effect',
        minutes: 6,
        xpReward: 55,
        srsCards: [
          {
            german: 'Obwohl ich müde war, habe ich meine Lektion gemacht.',
            english: 'Although I was tired, I did my lesson.',
            ruleNote: '"obwohl" (although) is a subordinator (verb to end); "trotzdem" (nevertheless) is an adverb in #1 followed by verb in #2.',
          },
          {
            german: 'Nachdem ich gefrühstückt hatte, bin ich zur Arbeit gefahren.',
            english: 'After I had eaten breakfast, I drove to work.',
            ruleNote: 'Plusquamperfekt (hatte/war + Partizip II) shows the earlier of two past events, especially with "nachdem".',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'B1 Power Connectors & Past-Before-Past (Plusquamperfekt)',
            explanation:
              'Contrast ideas with "obwohl" (although → verb at end) or "trotzdem" (nevertheless → verb in #2). Sequence two past events using "nachdem" + Plusquamperfekt ("hatte/war + Partizip II"). Show proportional change with "je…desto" (the more…the more).',
            tip: 'Je mehr ich spreche, desto leichter wird Deutsch! (Verb at end in "je"-clause, verb right after comparative in "desto"-clause.)',
            examples: [
              { de: 'Nachdem er geduscht hatte, trank er Kaffee.', en: 'After he had showered, he drank coffee.', phonetic: 'Nakh-DAYM air geh-DOOSHT HAT-teh, trahnk air KAF-fay.' },
              { de: 'Je öfter ich übe, desto besser spreche ich.', en: 'The more often I practice, the better I speak.', phonetic: 'Yay ÖF-ter ikh Ü-beh, DES-toh BES-ser SHPREH-kheh ikh.' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build: "Although it is raining, we are going out."',
            english: 'Although it is raining, we are going out.',
            tokens: ['Obwohl', 'es', 'regnet,', 'gehen', 'wir', 'raus.'],
            answer: 'Obwohl es regnet, gehen wir raus.',
            explanation: '"Obwohl" kicks "regnet" to the end, then main verb "gehen" immediately follows the comma.',
          },
          {
            type: 'speak',
            prompt: 'Speak this motivating B1 "je…desto" sentence:',
            german: 'Je mehr ich spreche, desto sicherer werde ich.',
            english: 'The more I speak, the more confident I become.',
            phonetic: 'Yay mair ikh SHPREH-kheh, DES-toh ZIKH-eh-rer VAIR-deh ikh.',
          },
        ],
      },
      {
        id: 'b1-l6b-temporal-conditional',
        moduleId: 'b1-infinitive-connectors',
        level: 'B1',
        title: 'Temporal & Conditional Clauses: bevor, seitdem, sobald, während, falls',
        subtitle: 'Tell clear timelines and real conditions in B1 stories & emails',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Seitdem ich in Berlin wohne, fahre ich jeden Tag Fahrrad.',
            english: 'Since I have been living in Berlin, I ride my bike every day.',
            ruleNote: 'All B1 temporal/conditional subordinators (bevor, seitdem, sobald, während, bis, falls) send the conjugated verb to the END.',
          },
          {
            german: 'Falls du Fragen hast, ruf mich einfach an.',
            english: 'In case you have questions, just call me.',
            ruleNote: '"falls" = in case (a slightly more formal/specific B1 alternative to "wenn").',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Master the 6 B1 Timeline & Condition Subordinators',
            explanation:
              'Connect events precisely: "bevor" (before), "seitdem" (since — ongoing until now), "sobald" (as soon as), "während" (while — simultaneous), "bis" (until), and "falls" (in case / if). Every single one kicks the conjugated verb to the end of its clause!',
            tip: 'Remember Verb-Comma-Verb when the subordinate clause comes first: "Sobald ich ankomme, schreibe ich dir."',
            examples: [
              { de: 'Bevor ich schlafe, lese ich noch zehn Seiten.', en: 'Before I sleep, I read ten more pages.', phonetic: 'Beh-FOR ikh SHLAH-feh, LAY-zeh ikh nokh tsayn ZY-ten.' },
              { de: 'Während ich koche, höre ich einen Podcast.', en: 'While I cook, I listen to a podcast.', phonetic: 'VEH-rent ikh KOKH-eh, HÖ-reh ikh EYE-nen POT-kahst.' },
            ],
          },
          {
            type: 'listen',
            german: 'Sobald ich zu Hause bin, rufe ich dich an.',
            phonetic: 'Zoh-BALT ikh tsoo HOW-zeh bin, ROO-feh ikh dikh an.',
            options: [
              'As soon as I am home, I will call you.',
              'Before I go home, I will call you.',
              'While I am at home, do not call me.',
              'Since I came home, nobody called.',
            ],
            answer: 'As soon as I am home, I will call you.',
            explanation: '"sobald" means "as soon as" and puts "bin" at the end of the first clause.',
          },
          {
            type: 'build',
            prompt: 'Build: "In case it rains, we stay inside."',
            english: 'In case it rains, we stay inside.',
            tokens: ['Falls', 'es', 'regnet,', 'bleiben', 'wir', 'drinnen.'],
            answer: 'Falls es regnet, bleiben wir drinnen.',
            explanation: '"Falls" sends "regnet" to the end, followed immediately by the main verb "bleiben".',
          },
          {
            type: 'speak',
            prompt: 'Practice a B1 "seitdem" sentence aloud:',
            german: 'Seitdem ich jeden Morgen übe, verstehe ich viel mehr.',
            english: 'Since I started practicing every morning, I understand much more.',
            phonetic: 'Zyt-DAYM ikh YAY-den MOR-gen Ü-beh, fair-SHTAY-eh ikh feel mair.',
          },
        ],
      },
      {
        id: 'b1-l6c-double-conjunctions',
        moduleId: 'b1-infinitive-connectors',
        level: 'B1',
        title: 'Double Conjunctions: entweder…oder, weder…noch, zwar…aber',
        subtitle: 'Pair arguments effortlessly with sowohl…als auch & nicht nur…sondern auch',
        minutes: 5,
        xpReward: 55,
        srsCards: [
          {
            german: 'Die Wohnung ist zwar klein, aber sie liegt sehr zentral.',
            english: 'The apartment is admittedly small, but it is very centrally located.',
            ruleNote: '"zwar…aber" concedes a point then balances it — a favorite structure for Goethe B1 pros & cons!',
          },
          {
            german: 'Ich trinke weder Kaffee noch schwarzen Tee am Abend.',
            english: 'I drink neither coffee nor black tea in the evening.',
            ruleNote: 'Double conjunctions: sowohl…als auch (both…and), weder…noch (neither…nor), entweder…oder (either…or), nicht nur…sondern auch (not only…but also).',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: '5 Two-Part Connectors That Instantly Sound B1',
            explanation:
              'Pair ideas like a native speaker: "sowohl…als auch" (both…and), "nicht nur…sondern auch" (not only…but also), "entweder…oder" (either…or), "weder…noch" (neither…nor — already negative, no "nicht"!), and "zwar…aber" (admittedly…but).',
            tip: 'Never add "nicht" or "kein" with "weder…noch" — it already means "neither…nor"!',
            examples: [
              { de: 'Wir fahren entweder mit dem Zug oder mit dem Auto.', en: 'We are going either by train or by car.', phonetic: 'Veer FAH-ren ENT-vay-der mit daym tsook OH-der mit daym OW-toh.' },
              { de: 'Der Kurs ist nicht nur günstig, sondern auch praxisnah.', en: 'The course is not only affordable, but also practical.', phonetic: 'Dair koors ist nikht noor GÜN-stikh, ZON-dern owkh PRAK-sis-nah.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Complete: "Er spricht ___ Französisch ___ Spanisch, nur Deutsch und Englisch."',
            germanAudio: 'Er spricht weder Französisch noch Spanisch, nur Deutsch und Englisch.',
            options: ['weder … noch', 'sowohl … als auch', 'zwar … aber', 'entweder … oder'],
            answer: 'weder … noch',
            explanation: '"weder … noch" means "neither … nor".',
          },
          {
            type: 'build',
            prompt: 'Build: "The job is admittedly stressful, but very interesting."',
            english: 'The job is admittedly stressful, but very interesting.',
            tokens: ['Der', 'Job', 'ist', 'zwar', 'stressig,', 'aber', 'sehr', 'interessant.'],
            answer: 'Der Job ist zwar stressig, aber sehr interessant.',
            explanation: '"zwar … aber" is the clearest B1 way to weigh pros and cons in one smooth sentence.',
          },
          {
            type: 'speak',
            prompt: 'Use "nicht nur…sondern auch" aloud:',
            german: 'Deutsch hilft mir nicht nur im Beruf, sondern auch im Alltag.',
            english: 'German helps me not only at work, but also in everyday life.',
            phonetic: 'Doytsh hilft meer nikht noor im beh-ROOF, ZON-dern owkh im AL-tahk.',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-prepositional-verbs-fluency',
    level: 'B1',
    weekLabel: 'Weeks 13–14',
    title: 'Verbs with Fixed Prepositions, Future I & B1 Opinions',
    goal: 'Master Präteritum narratives, Partizip adjectives, fixed prepositions (da-/wo-), Futur I, and N-Declension.',
    lessons: [
      {
        id: 'b1-l7-da-wo-futur',
        moduleId: 'b1-prepositional-verbs-fluency',
        level: 'B1',
        title: 'da-/wo- Compounds, Futur I & N-Declension',
        subtitle: 'warten auf → darauf/worauf · werden + Infinitive · der Kunde → den Kunden',
        minutes: 5,
        xpReward: 55,
        srsCards: [
          {
            german: 'Worauf freust du dich? — Ich freue mich darauf, fließend zu sprechen.',
            english: 'What are you looking forward to? — I look forward to speaking fluently.',
            ruleNote: 'For THINGS (not people): wo(r) + prep asks a question (worauf, worüber), da(r) + prep refers back (darauf, darüber).',
          },
          {
            german: 'In vier Monaten werde ich sicher auf Deutsch diskutieren können.',
            english: 'In four months I will be able to discuss confidently in German.',
            ruleNote: 'Futur I = werden (#2) + Infinitive (end) — used for promises, plans, and assumptions.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Stop translating "about it / for it" literally — use da- / wo-!',
            explanation:
              'When a verb has a fixed preposition (denken an, warten auf, sprechen über), combine "da(r)-" or "wo(r)-" with the preposition for things: "darüber" (about it), "worauf" (what…for?). Add "-r-" if the preposition starts with a vowel. Also watch N-Declension: masculine nouns like der Kunde, der Kollege, der Mensch add "-n" in Acc/Dat/Gen ("mit dem Kollegen").',
            tip: 'For PEOPLE keep the pronoun: "Ich warte auf IHN." For THINGS use da-: "Ich warte DARAUF."',
            examples: [
              { de: 'Woran denkst du? — Ich denke daran.', en: 'What are you thinking about? — I’m thinking about it.', phonetic: 'Voh-RAN denkst doo? — Ikh DEN-keh dah-RAN.' },
              { de: 'Ich spreche mit meinem Kollegen.', en: 'I am speaking with my colleague. (N-Declension)', phonetic: 'Ikh SHPREH-kheh mit MY-nem kol-LAY-gen.' },
            ],
          },
          {
            type: 'speak',
            prompt: 'Deliver a full B1 opinion statement aloud:',
            german: 'Meiner Meinung nach ist tägliches Sprechen der beste Weg.',
            english: 'In my opinion, daily speaking is the best way.',
            phonetic: 'MY-ner MY-noong nakh ist TAYK-likh-es SHPREH-khen dair BES-teh vayk.',
            coachTip: '"Meiner Meinung nach…" (In my opinion) is a top-scoring Goethe B1 speaking opener!',
          },
        ],
      },
      {
        id: 'b1-l8-praeteritum-narrative',
        moduleId: 'b1-prepositional-verbs-fluency',
        level: 'B1',
        title: 'Narrative Präteritum (Stories, News & Written Reports)',
        subtitle: 'Regular -te endings & core irregulars: ging, kam, sah, gab, nahm, blieb',
        minutes: 5,
        xpReward: 50,
        srsCards: [
          {
            german: 'Plötzlich begann es zu regnen, aber wir blieben draußen.',
            english: 'Suddenly it began to rain, but we stayed outside.',
            ruleNote: 'Präteritum is the standard past tense in German news, stories, and formal reports. Notice ich & er/sie/es share the exact same form!',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Read & Tell Past Stories Like a Newspaper: Präteritum',
            explanation:
              'While Perfekt rules everyday conversation, B1 reading texts, news, and narratives use Präteritum. Regular verbs add "-te/-test/-te/-ten" (machte, sagte). Strong irregular verbs change their stem vowel and take ZERO ending for ich & er/sie/es: ging (went), kam (came), sah (saw), gab (gave), blieb (stayed), dachte (thought).',
            tip: 'Golden pattern: in Präteritum, "ich" and "er/sie/es" are ALWAYS identical (ich ging / er ging, ich machte / sie machte).',
            examples: [
              { de: 'Am Abend gingen wir zusammen ins Kino.', en: 'In the evening we went to the cinema together.', phonetic: 'Am AH-bent GING-en veer tsoo-ZAM-men ins KEE-noh.' },
              { de: 'Niemand wusste, warum der Zug zu spät kam.', en: 'Nobody knew why the train came late.', phonetic: 'NEE-mant VOOS-teh, vah-ROOM dair tsook tsoo shpayt kahm.' },
            ],
          },
          {
            type: 'listen',
            german: 'Sie nahm den Schlüssel und ging schnell hinaus.',
            phonetic: 'Zee nahm dayn SHLÜS-sel oont ging shnel hee-NOWS.',
            options: [
              'She took the key and went outside quickly.',
              'She forgot the key and stayed inside.',
              'She will take the key tomorrow morning.',
              'She gave the key to her neighbor.',
            ],
            answer: 'She took the key and went outside quickly.',
            explanation: '"nahm" is Präteritum of "nehmen" (to take), and "ging" is Präteritum of "gehen" (to go).',
          },
          {
            type: 'mc',
            prompt: 'Which Präteritum form completes: "Früher ___ es in diesem Viertel nur kleine Läden." (geben)',
            germanAudio: 'Früher gab es in diesem Viertel nur kleine Läden.',
            options: ['gab', 'gebte', 'gegeben', 'gibt'],
            answer: 'gab',
            explanation: '"es gibt" in Präteritum is "es gab" (there was / there were) — one of the top B1 narrative forms.',
          },
          {
            type: 'speak',
            prompt: 'Narrate a short past moment in Präteritum:',
            german: 'Damals wohnte ich in Hamburg und fuhr jeden Tag mit der Bahn.',
            english: 'Back then I lived in Hamburg and took the train every day.',
            phonetic: 'DAH-mahls VOHN-teh ikh in HAM-boork oont foor YAY-den tahk mit dair bahn.',
          },
        ],
      },
      {
        id: 'b1-l9-partizip-adjectives',
        moduleId: 'b1-prepositional-verbs-fluency',
        level: 'B1',
        title: 'Partizip I & Partizip II as Adjectives',
        subtitle: 'der schlafende Hund (active/ongoing) vs. das geöffnete Fenster (completed/passive)',
        minutes: 5,
        xpReward: 55,
        srsCards: [
          {
            german: 'Die steigenden Preise und das geschlossene Geschäft überraschten uns.',
            english: 'The rising prices and the closed shop surprised us.',
            ruleNote: 'Partizip I (Infinitive + -d + adj ending) = active/ongoing. Partizip II (ge-...-t/-en + adj ending) = completed/passive.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Turn Any Verb into a Compact B1 Adjective',
            explanation:
              'German loves packing a whole relative clause into one adjective before a noun! Partizip I (Infinitive + "-d") means active & happening now ("ein lachendes Kind" = a laughing child). Partizip II means completed or passive ("ein repariertes Fahrrad" = a repaired bike). Both take normal adjective endings!',
            tip: 'Partizip I = "-ing" (kochendes Wasser = boiling water). Partizip II = "-ed" (gekochtes Wasser = boiled water).',
            examples: [
              { de: 'Der fahrende Zug hält erst in München.', en: 'The moving train does not stop until Munich.', phonetic: 'Dair FAH-ren-deh tsook helt airst in MÜN-khen.' },
              { de: 'Ich habe eine gebrauchte Kamera gekauft.', en: 'I bought a used camera.', phonetic: 'Ikh HAH-beh EYE-neh geh-BROWKH-teh KAH-meh-rah geh-KOWFT.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'How do you say "the sleeping dog" (active, happening right now)?',
            germanAudio: 'Der schlafende Hund liegt auf dem Teppich.',
            options: [
              'der schlafende Hund',
              'der geschlafene Hund',
              'der schlafen Hund',
              'der schläft Hund',
            ],
            answer: 'der schlafende Hund',
            explanation: 'Partizip I = infinitive "schlafen" + "-d" + adjective ending "-e" after "der" → "der schlafende Hund".',
          },
          {
            type: 'build',
            prompt: 'Build: "We read the written email carefully."',
            english: 'We read the written email carefully.',
            tokens: ['Wir', 'lesen', 'die', 'geschriebene', 'E-Mail', 'genau.'],
            answer: 'Wir lesen die geschriebene E-Mail genau.',
            explanation: 'Partizip II "geschrieben" + adjective ending "-e" after feminine Accusative "die".',
          },
          {
            type: 'speak',
            prompt: 'Speak a natural B1 sentence with Partizip I:',
            german: 'Wegen der steigenden Mieten suchen viele eine kleinere Wohnung.',
            english: 'Because of the rising rents, many people are looking for a smaller apartment.',
            phonetic: 'VAY-gen dair SHTY-gen-den MEE-ten ZOO-khen FEE-leh EYE-neh KLY-neh-reh VOH-noong.',
          },
        ],
      },
      {
        id: 'b1-l10-fixed-prepositions-mastery',
        moduleId: 'b1-prepositional-verbs-fluency',
        level: 'B1',
        title: 'High-Frequency B1 Verbs with Fixed Prepositions & N-Declension',
        subtitle: 'sich interessieren für, teilnehmen an, achten auf, abhängen von, sich kümmern um',
        minutes: 5,
        xpReward: 55,
        srsCards: [
          {
            german: 'Ich interessiere mich für Kultur und nehme an einem Kurs teil.',
            english: 'I am interested in culture and am taking part in a course.',
            ruleNote: 'Learn verb + preposition + case as one chunk: sich interessieren für (+Acc), teilnehmen an (+Dat), achten auf (+Acc), sich kümmern um (+Acc).',
          },
          {
            german: 'Ich helfe dem neuen Kunden und spreche mit dem Nachbarn.',
            english: 'I am helping the new customer and speaking with the neighbor.',
            ruleNote: 'N-Declension masculine nouns (der Kunde, Kollege, Mensch, Nachbar, Student, Patient) add -(e)n in Acc, Dat, and Gen!',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Master the Top B1 Verb-Preposition Chunks + N-Declension',
            explanation:
              'Never guess prepositions from English—memorize these 6 Goethe B1 staples with their case: sich interessieren für (+Acc), sich kümmern um (+Acc), achten auf (+Acc), sich bewerben um (+Acc), teilnehmen an (+Dat), abhängen von (+Dat). Watch N-Declension nouns (Kunde, Kollege, Patient, Student) taking "-n" everywhere except Nominative singular!',
            tip: 'Say the chunk aloud 3 times: "teilnehmen an + Dativ", "sich kümmern um + Akkusativ".',
            examples: [
              { de: 'Es hängt vom Wetter ab, ob wir grillen.', en: 'It depends on the weather whether we barbecue.', phonetic: 'Es hengkt fom VET-ter ap, op veer GRIL-len.' },
              { de: 'Sie bewirbt sich um eine Stelle im Marketing.', en: 'She is applying for a position in marketing.', phonetic: 'Zee beh-VIRPT zikh oom EYE-neh SHTEL-leh im MAR-keh-ting.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Choose the right preposition + case: "Nächstes Jahr nehme ich ___ einem Sprachkurs teil."',
            germanAudio: 'Nächstes Jahr nehme ich an einem Sprachkurs teil.',
            options: ['an', 'für', 'über', 'um'],
            answer: 'an',
            explanation: '"teilnehmen an + Dativ" = to take part in.',
          },
          {
            type: 'build',
            prompt: 'Build: "I am taking care of the new customer." (der Kunde = N-Declension)',
            english: 'I am taking care of the new customer.',
            tokens: ['Ich', 'kümmere', 'mich', 'um', 'den', 'neuen', 'Kunden.'],
            answer: 'Ich kümmere mich um den neuen Kunden.',
            explanation: '"sich kümmern um + Akkusativ" + N-Declension masculine noun "der Kunde → den Kunden".',
          },
          {
            type: 'speak',
            prompt: 'Use a fixed-preposition verb aloud:',
            german: 'Ich achte im Alltag auf eine gesunde Ernährung.',
            english: 'In daily life I pay attention to a healthy diet.',
            phonetic: 'Ikh AKH-teh im AL-tahk owf EYE-neh geh-ZOON-deh air-NEH-roong.',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-goethe-speaking-exam',
    level: 'B1',
    weekLabel: 'Exam Prep · Week 14',
    title: 'Goethe B1 Speaking Exam Mastery (Sprechen Teil 1–3)',
    goal: 'Ace all three official Goethe-Zertifikat B1 speaking tasks: planning together, presenting a 5-slide topic, and giving feedback & follow-up questions.',
    lessons: [
      {
        id: 'b1-l11-exam-planning',
        moduleId: 'b1-goethe-speaking-exam',
        level: 'B1',
        title: 'Goethe B1 Teil 1: Planning Together (Gemeinsam planen)',
        subtitle: 'Suggest ideas, politely disagree, negotiate & finalize a joint plan',
        minutes: 5,
        xpReward: 60,
        srsCards: [
          {
            german: 'Wie wäre es, wenn wir am Samstag eine Abschiedsparty organisieren?',
            english: 'How about if we organize a farewell party on Saturday?',
            ruleNote: 'Goethe B1 Teil 1 opener: "Wie wäre es, wenn…?" or "Ich schlage vor, dass…". Always negotiate instead of just saying "Ja"!',
          },
          {
            german: 'Das finde ich nicht so gut, weil viele am Sonntag arbeiten müssen.',
            english: 'I do not think that is so good because many have to work on Sunday.',
            ruleNote: 'Polite counter-proposal + reason ("weil…") earns top interaction marks in B1 Sprechen Teil 1.',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'How to Score Top Marks in Goethe B1 Sprechen Teil 1 (~3 min)',
            explanation:
              'In Teil 1 you and your partner plan an event (e.g., a farewell party, weekend trip, or study group) using 4–5 bullet points. Examiners grade active interaction: suggest ("Wie wäre es, wenn…?"), react ("Gute Idee!" / "Das finde ich nicht so gut, weil…"), propose alternatives ("Ich habe eine andere Idee…"), and close ("Sind wir uns also einig?").',
            tip: 'Never just agree immediately to every point—one polite counter-suggestion makes the dialogue sound authentic and B1!',
            examples: [
              { de: 'Ich schlage vor, dass wir Getränke und Snacks mitbringen.', en: 'I suggest that we bring drinks and snacks.', phonetic: 'Ikh SHLAH-geh for, das veer geh-TRENG-keh oont sneks MIT-bring-en.' },
              { de: 'Einverstanden! Sind wir uns also einig?', en: 'Agreed! So are we all in agreement?', phonetic: 'EYN-fair-shtan-den! Zint veer oons AL-zoh EYE-nikh?' },
            ],
          },
          {
            type: 'listen',
            german: 'Wie wäre es, wenn wir uns schon um vierzehn Uhr treffen?',
            phonetic: 'Vee VEH-reh es, ven veer oons shohn oom FEER-tsayn oor TREF-fen?',
            options: [
              'How about if we already meet at 2:00 PM?',
              'Why did we meet at 4:00 PM yesterday?',
              'I cannot meet at 2:00 PM today.',
              'We agreed to cancel the meeting.',
            ],
            answer: 'How about if we already meet at 2:00 PM?',
            explanation: '"Wie wäre es, wenn…?" is the gold-standard polite suggestion formula in B1 Teil 1.',
          },
          {
            type: 'build',
            prompt: 'Build a polite suggestion: "I suggest that we buy a gift."',
            english: 'I suggest that we buy a gift.',
            tokens: ['Ich', 'schlage', 'vor,', 'dass', 'wir', 'ein', 'Geschenk', 'kaufen.'],
            answer: 'Ich schlage vor, dass wir ein Geschenk kaufen.',
            explanation: 'Separable verb "vorschlagen" splits ("schlage … vor"), and "dass" sends "kaufen" to the end.',
          },
          {
            type: 'speak',
            prompt: 'Practice a polite counter-proposal for Teil 1:',
            german: 'Ich habe eine andere Idee: Wollen wir lieber im Park feiern?',
            english: 'I have another idea: shall we rather celebrate in the park?',
            phonetic: 'Ikh HAH-beh EYE-neh AN-deh-reh ee-DAY: VOL-len veer LEE-ber im park FY-ern?',
            coachTip: 'Sound warm and collaborative—great for negotiating in Goethe B1 Teil 1!',
          },
        ],
      },
      {
        id: 'b1-l12-exam-presentation',
        moduleId: 'b1-goethe-speaking-exam',
        level: 'B1',
        title: 'Goethe B1 Teil 2: Presenting a Topic (5-Slide Structure)',
        subtitle: 'Experience, home-country comparison, pros & cons, personal opinion & closing',
        minutes: 6,
        xpReward: 60,
        srsCards: [
          {
            german: 'Ein großer Vorteil ist die Flexibilität, aber ein Nachteil ist der Stress.',
            english: 'A big advantage is the flexibility, but a disadvantage is the stress.',
            ruleNote: 'Goethe B1 Teil 2 Slide 4 (Pros & Cons): pair "Ein großer Vorteil ist…" with "Ein Nachteil ist dagegen…".',
          },
          {
            german: 'Das war meine Präsentation. Vielen Dank fürs Zuhören. Haben Sie noch Fragen?',
            english: 'That was my presentation. Thank you very much for listening. Do you have any questions?',
            ruleNote: 'Memorize this exact 3-sentence closing to finish Goethe B1 Teil 2 with confidence!',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'The 5-Slide Goethe B1 Presentation Blueprint (~3 min)',
            explanation:
              'In Teil 2 you choose 1 of 2 everyday topics (e.g., Homeoffice, Social Media, Public Transport) and talk through 5 slides: 1) Intro ("Mein Thema ist…"), 2) Personal experience ("Ich selbst habe die Erfahrung gemacht, dass…"), 3) Home country ("In meinem Heimatland ist es üblich, dass…"), 4) Pros & Cons ("Einerseits… andererseits…"), 5) Opinion & Close ("Meiner Meinung nach… Vielen Dank fürs Zuhören!").',
            tip: 'Use clear signpost phrases before each slide so examiners immediately hear your structure.',
            examples: [
              { de: 'In meinem Heimatland arbeiten viele Menschen im Homeoffice.', en: 'In my home country many people work from home.', phonetic: 'In MY-nem HY-maht-lant AR-by-ten FEE-leh MEN-shen im HOHM-of-fis.' },
              { de: 'Einerseits spart man Zeit, andererseits fehlt der persönliche Kontakt.', en: 'On the one hand you save time, on the other hand personal contact is missing.', phonetic: 'EYN-er-zyts shpahrt mahn tsyt, AN-deh-rer-zyts faylt dair pair-ZÖN-likh-eh kon-TAKT.' },
            ],
          },
          {
            type: 'mc',
            prompt: 'Which phrase cleanly introduces Slide 4 (Pros & Cons) in a B1 presentation?',
            germanAudio: 'Ein großer Vorteil ist, dass man Zeit spart, aber ein Nachteil ist der Preis.',
            options: [
              'Ein großer Vorteil ist…, aber ein Nachteil ist…',
              'Entschuldigung, wie spät ist es?',
              'Ich schlage vor, dass wir Pizza bestellen.',
              'Gestern bin ich ins Kino gegangen.',
            ],
            answer: 'Ein großer Vorteil ist…, aber ein Nachteil ist…',
            explanation: 'Clearly contrasting advantages ("Vorteil") and disadvantages ("Nachteil") is required in Teil 2.',
          },
          {
            type: 'speak',
            prompt: 'Deliver a crisp Teil 2 pros & cons + closing aloud:',
            german: 'Ein großer Vorteil ist die Freiheit. Vielen Dank fürs Zuhören, haben Sie noch Fragen?',
            english: 'A big advantage is the freedom. Thank you very much for listening, do you have any questions?',
            phonetic: 'Eyn GROH-ser FOR-tyl ist dee FRY-hyt. FEE-len dank fürss TSOO-hö-ren, HAH-ben zee nokh FRAH-gen?',
            coachTip: 'Pause briefly before "Vielen Dank fürs Zuhören" to sound calm and polished.',
          },
        ],
      },
      {
        id: 'b1-l13-exam-feedback',
        moduleId: 'b1-goethe-speaking-exam',
        level: 'B1',
        title: 'Goethe B1 Teil 3: Reacting, Feedback & Follow-Up Questions',
        subtitle: 'Praise a specific point, ask a natural question & answer spontaneously',
        minutes: 5,
        xpReward: 60,
        srsCards: [
          {
            german: 'Danke für deine Präsentation! Besonders interessant fand ich den Punkt, dass du viel reist.',
            english: 'Thanks for your presentation! I found the point that you travel a lot especially interesting.',
            ruleNote: 'Goethe B1 Teil 3 formula: 1) Thank + specific compliment ("Besonders interessant fand ich…"), 2) Ask 1 follow-up question ("Dazu habe ich eine Frage: …").',
          },
        ],
        steps: [
          {
            type: 'bit',
            title: 'Shine in Teil 3: Specific Feedback + 1 Smart Question (~2 min)',
            explanation:
              'Right after your partner finishes Teil 2, you give brief positive feedback ("Deine Präsentation hat mir sehr gut gefallen, besonders der Punkt über…") and ask ONE spontaneous question ("Dazu habe ich noch eine Frage: …"). Then you calmly answer questions about your own topic ("Das ist eine gute Frage! Meiner Meinung nach…").',
            tip: 'Buy 2 natural seconds to think when answering: "Das ist eine sehr gute Frage. Also, ich denke, dass…"',
            examples: [
              { de: 'Besonders spannend fand ich den Vergleich mit deinem Heimatland.', en: 'I found the comparison with your home country especially exciting.', phonetic: 'Beh-ZON-ders SHPAN-nent fant ikh dayn fair-GLYKHE mit DY-nem HY-maht-lant.' },
              { de: 'Dazu habe ich eine Frage: Wie machst du das im Alltag?', en: 'I have a question about that: how do you do that in everyday life?', phonetic: 'Dah-TSOO HAH-beh ikh EYE-neh FRAH-geh: Vee makhst doo das im AL-tahk?' },
            ],
          },
          {
            type: 'build',
            prompt: 'Build a B1 Teil 3 follow-up opener: "I have a question about that."',
            english: 'I have a question about that.',
            tokens: ['Dazu', 'habe', 'ich', 'noch', 'eine', 'Frage.'],
            answer: 'Dazu habe ich noch eine Frage.',
            explanation: 'Starting with the da-compound "Dazu" puts the conjugated verb "habe" directly in position #2.',
          },
          {
            type: 'speak',
            prompt: 'Give warm, specific B1 feedback and ask a follow-up question:',
            german: 'Deine Präsentation war sehr informativ. Dazu habe ich noch eine Frage.',
            english: 'Your presentation was very informative. I still have one question about that.',
            phonetic: 'DY-neh pray-zen-tah-TSYOHN vahr zair in-for-mah-TEEF. Dah-TSOO HAH-beh ikh nokh EYE-neh FRAH-geh.',
            coachTip: 'Pairs effortlessly with any partner topic in Goethe B1 Sprechen Teil 3!',
          },
        ],
      },
    ],
  },
]
