import vocabBankRaw from './vocab-bank.json'

/**
 * Open-source Goethe-Institut A1–B1 German vocabulary bank (1,462 cards).
 * Source: abdullahbutt/deutsch-lernen-goethe-a1-c2 (CC BY-NC 4.0).
 * Loaded 100% locally — zero network or LLM required.
 */
export type Cefr = 'A1' | 'A2' | 'B1'

export interface VocabCard {
  id: string
  level: Cefr
  german: string
  english: string
  example: string | null
  exampleTokens: string[] | null
  topic: string | null
}

export const VOCAB_BANK = vocabBankRaw as VocabCard[]

const BY_ID = new Map(VOCAB_BANK.map((card) => [card.id, card]))

/** Looks up a single vocabulary card by ID. */
export function getCard(id: string): VocabCard | undefined {
  return BY_ID.get(id)
}

/** Returns all cards matching a specific CEFR level. */
export function cardsByCefr(level: Cefr): VocabCard[] {
  return VOCAB_BANK.filter((card) => card.level === level)
}
