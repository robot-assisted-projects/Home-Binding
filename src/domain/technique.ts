export type Family = 'Sewn' | 'Glued' | 'Folded' | 'Mechanical'
export const equipmentTypes = ['Household tools', 'Craft tools', 'Specialty punch', 'Binding machine'] as const
export const difficulties = ['Beginner', 'Intermediate', 'Advanced'] as const
export const spaces = ['Small desk', 'Table', 'Large table'] as const
export const paperFormats = ['Folded', 'Loose sheets'] as const
export const openings = ['Flat', 'Mostly flat', 'Limited'] as const
export type Difficulty = (typeof difficulties)[number]
export type Space = (typeof spaces)[number]
export type Range = readonly [min: number, max: number]

export interface Gear {
  cost: Range
  tools: string[]
  note: string
}

export interface Technique {
  id: string
  name: string
  family: Family
  equipment: (typeof equipmentTypes)[number]
  difficulty: Difficulty
  summary: string
  overview: string
  bestFor: string[]
  pros: string[]
  cons: string[]
  paper: (typeof paperFormats)[number]
  capacity: string
  opening: (typeof openings)[number]
  space: Space
  workspace: string
  minutes: Range
  wait: string
  suppliesCost: Range
  materials: string[]
  gear: {
    basic: Gear
    upgraded: Gear
  }
  steps: { title: string; text: string }[]
  tip: string
  references?: { name: string; url: string }[]
}
