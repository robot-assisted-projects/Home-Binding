import type { Difficulty, Family, Space, Technique } from './technique.ts'

export interface Filters {
  family?: Family
  query?: string
  difficulty?: Difficulty
  equipment?: Technique['equipment']
  paper?: Technique['paper']
  opening?: Technique['opening']
  space?: Space
  budget?: number
  minutes?: number
}

export function matches(technique: Technique, filters: Filters) {
  const { query, family, difficulty, paper, opening, space, budget, minutes } = filters
  if (family && technique.family !== family) return false
  if (filters.equipment && technique.equipment !== filters.equipment) return false
  if (difficulty && technique.difficulty !== difficulty) return false
  if (paper && technique.paper !== paper) return false
  if (opening && technique.opening !== opening) return false
  if (space && technique.space !== space) return false
  if (budget !== undefined && technique.gear.basic.cost[1] > budget) return false
  if (minutes !== undefined && technique.minutes[1] > minutes) return false
  if (!query?.trim()) return true
  const searchable = [
    technique.name,
    technique.family,
    technique.equipment,
    technique.summary,
    technique.overview,
    ...technique.bestFor,
    ...technique.gear.basic.tools,
    ...technique.gear.upgraded.tools,
  ]
    .join(' ')
    .toLowerCase()
    .replaceAll('-', ' ')
  return query
    .trim()
    .toLowerCase()
    .split(/[\s-]+/)
    .every((word) => searchable.includes(word))
}

export function selectByIds(catalog: readonly Technique[], ids: string[]) {
  const records = new Map(catalog.map((item) => [item.id, item]))
  return Array.from(new Set(ids)).flatMap((id) => records.get(id) ?? [])
}
