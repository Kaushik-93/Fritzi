// Parses the raw Goethe-Zertifikat A1/A2/B1 vocabulary markdown (from
// abdullahbutt/deutsch-lernen-goethe-a1-c2, CC BY-NC 4.0) into a flat JSON
// vocab bank bundled with the app. Run with: node scripts/build-vocab-bank.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rawDir = join(__dirname, 'raw')
const outPath = join(__dirname, '..', 'src', 'lessons', 'vocab-bank.json')

function cleanHeadword(s) {
  return s.split(',')[0].trim()
}

function tokenizeExample(example) {
  if (!example) return null
  const withSpacedPunct = example.trim().replace(/([.,!?])$/g, ' $1')
  return withSpacedPunct.split(/\s+/).filter(Boolean)
}

let idCounter = 0
function nextId() {
  idCounter += 1
  return `w${idCounter}`
}

function parseA1(text) {
  const entries = []
  const rows = text.split('\n').filter((l) => l.startsWith('|') && !l.startsWith('|---') && !/^\|\s*Deutsch/.test(l))
  for (const row of rows) {
    const cells = row.split('|').map((c) => c.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1)
    if (cells.length < 4) continue
    const [deutsch, , englisch, beispiel] = cells
    if (!deutsch || !englisch) continue
    const tokens = tokenizeExample(beispiel)
    entries.push({
      id: nextId(),
      level: 'A1',
      german: cleanHeadword(deutsch),
      english: englisch,
      example: beispiel && beispiel !== '—' ? beispiel : null,
      exampleTokens: tokens,
      topic: null,
    })
  }
  return entries
}

function parseTopicalLevel(text, level) {
  const entries = []
  let topic = null
  const lines = text.split('\n')
  for (const line of lines) {
    const topicMatch = /^##\s+\d+\.\s*(.+)$/.exec(line.trim())
    if (topicMatch) {
      topic = topicMatch[1].split('/')[0].trim()
      continue
    }
    if (!line.startsWith('|') || line.startsWith('|---') || /^\|\s*Deutsch/.test(line)) continue
    const cells = line.split('|').map((c) => c.trim()).filter((_, i, arr) => i > 0 && i < arr.length - 1)
    if (cells.length < 2) continue
    // Rows are pairs: [de1, en1, de2, en2] (second pair optional)
    for (let i = 0; i + 1 < cells.length; i += 2) {
      const de = cells[i]
      const en = cells[i + 1]
      if (!de || !en || de === '—') continue
      entries.push({
        id: nextId(),
        level,
        german: cleanHeadword(de),
        english: en,
        example: null,
        exampleTokens: null,
        topic,
      })
    }
  }
  return entries
}

const a1 = parseA1(readFileSync(join(rawDir, 'A1.md'), 'utf8'))
const a2 = parseTopicalLevel(readFileSync(join(rawDir, 'A2.md'), 'utf8'), 'A2')
const b1 = parseTopicalLevel(readFileSync(join(rawDir, 'B1.md'), 'utf8'), 'B1')

const all = [...a1, ...a2, ...b1]
// Drop accidental duplicates (same german+level)
const seen = new Set()
const deduped = all.filter((e) => {
  const key = `${e.level}|${e.german}`
  if (seen.has(key)) return false
  seen.add(key)
  return true
})

writeFileSync(outPath, JSON.stringify(deduped, null, 2))
console.log(`A1: ${a1.length}  A2: ${a2.length}  B1: ${b1.length}  total (deduped): ${deduped.length}`)
console.log(`written to ${outPath}`)
