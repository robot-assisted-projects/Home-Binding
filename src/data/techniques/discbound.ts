import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'discbound',
  name: 'Discbound Binding',
  family: 'Mechanical',
  equipment: 'Specialty punch',
  difficulty: 'Beginner',
  summary: 'Move single pages by peeling them off a row of discs and pressing them back in place.',
  overview:
    'A disc punch cuts mushroom-shaped slots that grip the rims of separate discs. You can peel out one page while the rest stay attached. Systems such as Circa, Arc and Happy Planner use this idea, with different page sizes and punch guides.',
  bestFor: ['Modular planners', 'Class notes', 'Project journals'],
  pros: [
    'Move individual pages in seconds',
    'Fold the notebook back for one-handed use',
    'Swap in larger discs as the notebook grows',
  ],
  cons: [
    'Thin paper can tear at the narrow slots',
    'Exposed discs can catch on bag linings',
    'Adding loose printouts requires a matching punch',
  ],
  paper: 'Loose sheets',
  capacity: '40–240 pages',
  opening: 'Flat',
  space: 'Small desk',
  workspace:
    'Allow 18 × 24 in (45 × 60 cm) for the punch and an open Letter notebook. Keep the loose discs in a shallow dish until the first sheet holds them together.',
  minutes: [15, 30],
  wait: 'None',
  suppliesCost: [5, 12],
  materials: [
    '40 unpunched Letter sheets, 8½ × 11 in (21.6 × 28 cm), preferably 24 lb (90 gsm)',
    'Two contrasting Letter sheets of the same weight for flexible covers',
    '11 matching ½ in (13 mm) plastic notebook discs',
    'One spare sheet to check the slots',
  ],
  gear: {
    basic: {
      cost: [20, 35],
      tools: ['Portable disc punch with an 11-slot US Letter guide'],
      note: 'Check the paper weight rating. A single-sheet travel punch works for paper covers. Heavy card and plastic can jam a light punch.',
    },
    upgraded: {
      cost: [55, 100],
      tools: ['Desktop disc punch with adjustable size guide and multi-sheet capacity'],
      note: 'A lever punch saves time on refills. Match its slot shape to your discs and confirm the weight limit before trying heavier covers.',
    },
  },
  steps: [
    {
      title: 'Check the fit',
      text: 'Set the guide to Letter and punch the long edge of a spare sheet. Count 11 complete slots. Press a slot onto a disc and turn the sheet. The rim should stay inside the wide part of the slot as the page pivots.',
    },
    {
      title: 'Punch one sheet at a time',
      text: 'Seat the paper against the stop with the same end at the top on each pass. Press every section of the punch before moving the sheet. Repeat for the two colored covers and empty the scrap tray as needed.',
    },
    {
      title: 'Set the first discs',
      text: 'Lay the back cover inside face up with the slots at the left. Add two pages on top. Hold a disc upright on its edge and press the slots around its rim. Fit the top, bottom and middle discs first to hold the stack square.',
    },
    {
      title: 'Build the notebook',
      text: 'Fit the remaining eight discs. Place a few more sheets over them and press along the punched edge with your fingertips, one disc at a time. Repeat with the rest of the pages and finish with the front cover.',
    },
    {
      title: 'Practice moving a page',
      text: 'Hold the notebook open. Lift a sheet beside the top disc and peel it away down the row, releasing one slot at a time. Move it to a new spot and press the edge back onto the rims.',
    },
  ],
  tip: 'If the pages turn freely at first and then start to drag, remove a few sheets. If that solves it, leave more room on the discs or move up a size.',
  references: [
    {
      name: 'Levenger Circa disc sizes and sheet capacity',
      url: 'https://www.levenger.com/products/circa-discs-set-of-22-black',
    },
    {
      name: 'Levenger Circa 1-2-3 portable punch',
      url: 'https://www.levenger.com/products/circa-1-2-3-portable-punch',
    },
  ],
} satisfies Technique
