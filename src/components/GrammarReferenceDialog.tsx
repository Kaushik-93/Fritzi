import { BookMarked } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

/** Definite and indefinite article forms across all four German grammatical cases. */
const CASE_TABLE_ROWS = [
  {
    caseName: 'Nominativ',
    role: 'Subject (Wer / Was?)',
    masculine: 'der / ein',
    feminine: 'die / eine',
    neuter: 'das / ein',
    plural: 'die / keine',
    highlightAcc: false,
  },
  {
    caseName: 'Akkusativ',
    role: 'Direct Object (Wen / Was?)',
    masculine: 'den / einen',
    feminine: 'die / eine',
    neuter: 'das / ein',
    plural: 'die / keine',
    highlightAcc: true,
  },
  {
    caseName: 'Dativ',
    role: 'Indirect Object (Wem?)',
    masculine: 'dem / einem',
    feminine: 'der / einer',
    neuter: 'dem / einem',
    plural: 'den (+n) / keinen',
    highlightAcc: false,
  },
  {
    caseName: 'Genitiv',
    role: 'Possession (Wessen?)',
    masculine: 'des (+s) / eines',
    feminine: 'der / einer',
    neuter: 'des (+s) / eines',
    plural: 'der / keiner',
    highlightAcc: false,
  },
] as const

/** High-reliability noun suffix shortcuts for guessing grammatical gender. */
const GENDER_SHORTCUTS = [
  {
    article: 'der',
    label: 'Masculine',
    endings: '-er, -ig, -ling, -or, -ismus, days, months, seasons',
    example: 'der Lehrer, der Montag',
  },
  {
    article: 'die',
    label: 'Feminine',
    endings: '-ung, -heit, -keit, -schaft, -tion, -tät, -ik, most -e',
    example: 'die Wohnung, die Freiheit',
  },
  {
    article: 'das',
    label: 'Neuter',
    endings: '-chen, -lein, -ment, -um, -tum, Ge- collectives, infinitive nouns',
    example: 'das Mädchen, das Gespräch',
  },
] as const

/** Regular present-tense personal verb endings. */
const PRESENT_ENDINGS = [
  { pronoun: 'ich', ending: '-e', example: 'lerne' },
  { pronoun: 'du', ending: '-st', example: 'lernst' },
  { pronoun: 'er / sie / es', ending: '-t', example: 'lernt' },
  { pronoun: 'wir', ending: '-en', example: 'lernen' },
  { pronoun: 'ihr', ending: '-t', example: 'lernt' },
  { pronoun: 'sie / Sie', ending: '-en', example: 'lernen' },
] as const

/** High-frequency Präteritum forms used in everyday spoken and written German. */
const PRAETERITUM_MODALS = [
  { infinitive: 'sein', ichErSie: 'war', wir: 'waren' },
  { infinitive: 'haben', ichErSie: 'hatte', wir: 'hatten' },
  { infinitive: 'können', ichErSie: 'konnte', wir: 'konnten' },
  { infinitive: 'müssen', ichErSie: 'musste', wir: 'mussten' },
  { infinitive: 'wollen', ichErSie: 'wollte', wir: 'wollten' },
  { infinitive: 'dürfen', ichErSie: 'durfte', wir: 'durften' },
  { infinitive: 'sollen', ichErSie: 'sollte', wir: 'sollten' },
] as const

/**
 * Self-contained A1–B1 Quick Grammar Reference Dialog.
 * Renders a compact trigger button suitable for the top navigation bar (icon + "Grammar" on
 * desktop, icon-only on mobile) and opens a tabbed cheat sheet covering Cases, Verbs, and Word Order.
 */
export function GrammarReferenceDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label="Open A1–B1 Grammar Reference"
          title="A1–B1 Grammar Reference"
          className="h-8 gap-1.5 px-2 text-xs sm:px-2.5"
        >
          <BookMarked className="size-3.5 shrink-0" />
          <span className="hidden sm:inline">Grammar</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto p-5 sm:p-6">
        <DialogHeader className="pr-6">
          <div className="flex items-center gap-2">
            <DialogTitle className="font-editorial text-2xl font-normal">
              A1–B1 Grammar Cheat Sheet
            </DialogTitle>
            <Badge variant="secondary" className="text-[10px]">
              Quick Ref
            </Badge>
          </div>
          <DialogDescription>
            Essential German cases, verb endings, tenses, and word order—always one click away.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="cases" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="cases" className="text-xs sm:text-sm">
              Articles &amp; Cases
            </TabsTrigger>
            <TabsTrigger value="verbs" className="text-xs sm:text-sm">
              Verbs &amp; Tenses
            </TabsTrigger>
            <TabsTrigger value="word-order" className="text-xs sm:text-sm">
              Word Order
            </TabsTrigger>
          </TabsList>

          {/* Tab 1: Articles & 4 Cases */}
          <TabsContent value="cases" className="space-y-4 pt-2">
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/60 text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Case</th>
                    <th className="px-3 py-2 font-medium">Masc. (der)</th>
                    <th className="px-3 py-2 font-medium">Fem. (die)</th>
                    <th className="px-3 py-2 font-medium">Neut. (das)</th>
                    <th className="px-3 py-2 font-medium">Plural (die)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {CASE_TABLE_ROWS.map((row) => (
                    <tr key={row.caseName} className="bg-card/60">
                      <td className="px-3 py-2 align-top">
                        <div className="font-medium text-foreground">{row.caseName}</div>
                        <div className="text-[11px] text-muted-foreground">{row.role}</div>
                      </td>
                      <td
                        className={
                          row.highlightAcc
                            ? 'px-3 py-2 font-semibold text-primary'
                            : 'px-3 py-2 text-foreground'
                        }
                      >
                        {row.masculine}
                      </td>
                      <td className="px-3 py-2 text-foreground">{row.feminine}</td>
                      <td className="px-3 py-2 text-foreground">{row.neuter}</td>
                      <td className="px-3 py-2 text-foreground">{row.plural}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-secondary/40 p-3">
                <p className="font-medium text-foreground">Common Dativ Prepositions</p>
                <p className="mt-1">
                  <strong className="text-foreground">aus, bei, mit, nach, seit, von, zu</strong>{' '}
                  (always trigger Dativ).
                </p>
              </div>
              <div className="rounded-lg border border-border bg-secondary/40 p-3">
                <p className="font-medium text-foreground">Common Akkusativ Prepositions</p>
                <p className="mt-1">
                  <strong className="text-foreground">durch, für, gegen, ohne, um</strong> (always
                  trigger Akkusativ).
                </p>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Gender Ending Shortcuts
              </h3>
              <div className="grid gap-2 sm:grid-cols-3">
                {GENDER_SHORTCUTS.map((item) => (
                  <div
                    key={item.article}
                    className="rounded-lg border border-border bg-background/60 p-3 text-xs"
                  >
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="font-semibold">
                        {item.article}
                      </Badge>
                      <span className="font-medium text-foreground">{item.label}</span>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{item.endings}</p>
                    <p className="mt-1 italic text-foreground/80">{item.example}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Tab 2: Verb Endings & Tenses */}
          <TabsContent value="verbs" className="space-y-4 pt-2">
            {/* Present Tense */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  Present Tense (Präsens) Endings
                </h3>
                <Badge variant="secondary" className="text-[10px]">
                  A1 Core
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {PRESENT_ENDINGS.map((row) => (
                  <div
                    key={row.pronoun}
                    className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs"
                  >
                    <span className="text-muted-foreground">{row.pronoun}</span>
                    <span className="font-semibold text-foreground">
                      {row.ending}{' '}
                      <span className="font-normal text-muted-foreground">({row.example})</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Perfekt (Spoken Past) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  Perfekt (Spoken Past): haben / sein + Partizip II
                </h3>
                <Badge variant="secondary" className="text-[10px]">
                  A1–A2
                </Badge>
              </div>
              <div className="grid gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-background/60 p-3">
                  <p className="font-medium text-foreground">Use haben (most verbs)</p>
                  <p className="mt-1 text-muted-foreground">
                    Regular: <strong className="text-foreground">ge- + stem + -t</strong> (gemacht)
                  </p>
                  <p className="mt-1 italic text-foreground/80">
                    Ich habe Deutsch gelernt.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-background/60 p-3">
                  <p className="font-medium text-foreground">Use sein (motion A→B &amp; change)</p>
                  <p className="mt-1 text-muted-foreground">
                    Also <strong className="text-foreground">sein, bleiben, passieren</strong>. No{' '}
                    <code className="text-foreground">ge-</code> with{' '}
                    <code className="text-foreground">be-, ver-, er-, -ieren</code>.
                  </p>
                  <p className="mt-1 italic text-foreground/80">
                    Wir sind nach Berlin gefahren.
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Präteritum Modals */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  Präteritum: Auxiliaries &amp; Modal Verbs
                </h3>
                <Badge variant="secondary" className="text-[10px]">
                  A2–B1
                </Badge>
              </div>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border bg-secondary/60 text-muted-foreground">
                      <th className="px-3 py-1.5 font-medium">Infinitive</th>
                      <th className="px-3 py-1.5 font-medium">ich / er / sie / es</th>
                      <th className="px-3 py-1.5 font-medium">wir / sie / Sie</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {PRAETERITUM_MODALS.map((m) => (
                      <tr key={m.infinitive} className="bg-card/60">
                        <td className="px-3 py-1.5 font-medium text-foreground">{m.infinitive}</td>
                        <td className="px-3 py-1.5 text-foreground">{m.ichErSie}</td>
                        <td className="px-3 py-1.5 text-muted-foreground">{m.wir}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <Separator />

            {/* Konjunktiv II */}
            <div className="rounded-lg border border-border bg-secondary/40 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-foreground">
                  Konjunktiv II (Polite Requests &amp; Hypotheticals)
                </p>
                <Badge variant="secondary" className="text-[10px]">
                  B1
                </Badge>
              </div>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                Use <strong className="text-foreground">würde + Infinitiv</strong> for most verbs,
                and direct forms for <strong className="text-foreground">wäre</strong> (would be),{' '}
                <strong className="text-foreground">hätte</strong> (would have),{' '}
                <strong className="text-foreground">könnte</strong> (could), and{' '}
                <strong className="text-foreground">möchte</strong> (would like).
              </p>
              <p className="mt-1 italic text-foreground/80">
                &ldquo;Könnten Sie mir bitte helfen? Wenn ich Zeit hätte, würde ich mehr lesen.&rdquo;
              </p>
            </div>
          </TabsContent>

          {/* Tab 3: Word Order & Connectors */}
          <TabsContent value="word-order" className="space-y-3 pt-2 text-xs">
            <div className="rounded-lg border border-border bg-secondary/40 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  1. V2 Rule (Main Clauses)
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  Position 2
                </Badge>
              </div>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                The conjugated verb is <strong className="text-foreground">always in Position 2</strong>
                . If you move Time or Place to Position 1, the subject moves right after the verb
                (Inversion). Order adverbs as{' '}
                <strong className="text-foreground">Time – Manner – Place (TeKaMoLo)</strong>.
              </p>
              <p className="mt-2 rounded-md bg-background/80 px-2.5 py-1.5 font-medium text-foreground">
                Heute <span className="text-primary">fahre</span> ich mit dem Zug nach München.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/40 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  2. Nebensatz (Verb-Final Connectors)
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  Verb at End
                </Badge>
              </div>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                Subordinating connectors kick the conjugated verb to the{' '}
                <strong className="text-foreground">very end</strong> of the clause:{' '}
                <strong className="text-foreground">
                  weil, dass, obwohl, wenn, als, ob, bevor, nachdem
                </strong>
                . (Contrast with Position-0 connectors:{' '}
                <code className="text-foreground">und, oder, aber, denn, sondern</code> — normal V2
                order.)
              </p>
              <p className="mt-2 rounded-md bg-background/80 px-2.5 py-1.5 font-medium text-foreground">
                Ich lerne Deutsch, <span className="text-primary">weil</span> ich in Berlin arbeiten{' '}
                <span className="text-primary">möchte</span>.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/40 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  3. Verb-Comma-Verb Rule
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  Nebensatz First
                </Badge>
              </div>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                When a sentence starts with a Nebensatz (occupying all of Position 1), the main
                clause verb comes <strong className="text-foreground">immediately after the comma</strong>
                —creating the signature <em>Verb, Verb</em> pattern.
              </p>
              <p className="mt-2 rounded-md bg-background/80 px-2.5 py-1.5 font-medium text-foreground">
                Obwohl es <span className="text-primary">regnet, gehen</span> wir spazieren.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/40 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  4. Purpose Clauses: um … zu + Infinitiv
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  B1
                </Badge>
              </div>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                Use <strong className="text-foreground">um … zu + Infinitiv</strong> (&ldquo;in
                order to&rdquo;) when both clauses share the same subject. For separable verbs,{' '}
                <code className="text-foreground">zu</code> goes between prefix and stem (
                <em>einzukaufen</em>). Use <strong className="text-foreground">damit</strong> when
                the subjects differ.
              </p>
              <p className="mt-2 rounded-md bg-background/80 px-2.5 py-1.5 font-medium text-foreground">
                Ich übe jeden Tag, <span className="text-primary">um</span> fließend Deutsch{' '}
                <span className="text-primary">zu sprechen</span>.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
