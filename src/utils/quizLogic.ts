import {
  FACTION_PROFILES,
  QUIZ_QUESTIONS,
  type FactionId,
  type Language,
  type QuizChoice,
} from '../data/quizData'

const FACTION_ORDER: FactionId[] = ['karui', 'ezomyte', 'maraketh']

/** Fisher-Yates shuffle returning a new array */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function buildShuffledChoicesMap(): Record<number, QuizChoice[]> {
  const map: Record<number, QuizChoice[]> = {}
  for (const q of QUIZ_QUESTIONS) {
    map[q.id] = shuffleArray(q.choices)
  }
  return map
}

export interface QuizScoreResult {
  winner: FactionId
  counts: Record<FactionId, number>
  percentages: Record<FactionId, number>
  ranked: Array<{
    faction: FactionId
    count: number
    percentage: number
  }>
}

export function calculateVerdict(
  answers: Record<number, FactionId>,
): QuizScoreResult {
  const counts: Record<FactionId, number> = {
    karui: 0,
    ezomyte: 0,
    maraketh: 0,
  }

  for (const q of QUIZ_QUESTIONS) {
    const choice = answers[q.id]
    if (choice) {
      counts[choice] += 1
    }
  }

  const total = QUIZ_QUESTIONS.length

  const q8Pick = answers[8]
  const q1Pick = answers[1]

  const compareTieBreak = (a: FactionId, b: FactionId): number => {
    if (counts[b] !== counts[a]) return counts[b] - counts[a]
    if (a === q8Pick) return -1
    if (b === q8Pick) return 1
    if (a === q1Pick) return -1
    if (b === q1Pick) return 1
    return 0
  }

  const raw = FACTION_ORDER.map((faction) => ({
    faction,
    exact: (counts[faction] / total) * 100,
    floor: Math.floor((counts[faction] / total) * 100),
  }))

  const remainder = 100 - raw.reduce((sum, item) => sum + item.floor, 0)
  const byFraction = [...raw].sort((a, b) => {
    const diff = b.exact - b.floor - (a.exact - a.floor)
    if (Math.abs(diff) > 1e-9) return diff
    return compareTieBreak(a.faction, b.faction)
  })
  for (let i = 0; i < remainder; i++) {
    byFraction[i % byFraction.length].floor += 1
  }

  const percentages: Record<FactionId, number> = {
    karui: 0,
    ezomyte: 0,
    maraketh: 0,
  }
  for (const item of raw) {
    percentages[item.faction] = item.floor
  }

  const ranked = [...FACTION_ORDER]
    .sort(compareTieBreak)
    .map((faction) => ({
      faction,
      count: counts[faction],
      percentage: percentages[faction],
    }))

  return {
    winner: ranked[0].faction,
    counts,
    percentages,
    ranked,
  }
}

export function formatShareText(
  result: QuizScoreResult,
  lang: Language,
): string {
  const profile = FACTION_PROFILES[result.winner]
  const breakdown = result.ranked
    .map(
      (r) =>
        `${FACTION_PROFILES[r.faction].name[lang]} ${r.percentage}%`,
    )
    .join(' / ')

  const rivalLine = profile.rivalPropaganda[0]

  if (lang === 'th') {
    return [
      `PoE 2: Conquerors of Wraeclast (Faction Spirit Trial)`,
      `จิตวิญญาณของข้าคือฝั่ง **${profile.name.th}** (${profile.stronghold.th})`,
      `${profile.motto.th}`,
      `สัดส่วน: ${breakdown}`,
      `${rivalLine.speaker.th}: ${rivalLine.quote.th}`,
    ].join('\n')
  }

  return [
    `PoE 2: Conquerors of Wraeclast (Faction Spirit Trial)`,
    `My spirit belongs to the **${profile.name.en}** (${profile.stronghold.en})`,
    `${profile.motto.en}`,
    `Alignment: ${breakdown}`,
    `${rivalLine.speaker.en}: ${rivalLine.quote.en}`,
  ].join('\n')
}
