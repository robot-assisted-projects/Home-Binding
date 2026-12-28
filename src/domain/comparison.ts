import { duration, price } from './format.ts'
import type { Technique } from './technique.ts'

export const comparisonLimit = 3
export const spineComparison = '#/compare/wire-o,comb,spiral'

type ComparisonSection = {
  title: string
  rows: {
    label: string
    value: (technique: Technique) => string | string[]
  }[]
}

export const comparisonSections: ComparisonSection[] = [
  {
    title: 'At a glance',
    rows: [
      { label: 'Family', value: (t) => t.family },
      { label: 'How it works', value: (t) => t.summary },
      { label: 'Starter equipment', value: (t) => t.equipment },
      { label: 'Skill level', value: (t) => t.difficulty },
      { label: 'Basic tool cost', value: (t) => price(t.gear.basic.cost) },
      { label: 'Supplies per book', value: (t) => price(t.suppliesCost) },
      { label: 'Hands-on time', value: (t) => duration(t.minutes) },
      { label: 'Extra wait', value: (t) => t.wait },
      { label: 'Space needed', value: (t) => t.space },
    ],
  },
  {
    title: 'The finished book',
    rows: [
      { label: 'Best for', value: (t) => t.bestFor },
      { label: 'Paper format', value: (t) => t.paper },
      { label: 'Typical length', value: (t) => t.capacity },
      { label: 'How it opens', value: (t) => t.opening },
      { label: 'Advantages', value: (t) => t.pros },
      { label: 'Drawbacks', value: (t) => t.cons },
    ],
  },
  {
    title: 'Tools and upgrades',
    rows: [
      { label: 'Workspace', value: (t) => t.workspace },
      { label: 'Basic tools', value: (t) => t.gear.basic.tools },
      { label: 'Starting small', value: (t) => t.gear.basic.note },
      { label: 'Upgraded tool cost', value: (t) => price(t.gear.upgraded.cost) },
      { label: 'Upgraded tools', value: (t) => t.gear.upgraded.tools },
      { label: 'What changes', value: (t) => t.gear.upgraded.note },
    ],
  },
]
