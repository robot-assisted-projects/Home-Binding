import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'saddle',
  name: 'Saddle Stitch',
  family: 'Mechanical',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Fasten a thin booklet with two staples through the center fold.',
  overview:
    'Nested sheets wrap around one another, with the middle spread opening onto the legs of two staples. Each sheet adds four pages, so this method suits small booklets printed in multiples of four.',
  bestFor: ['Zines', 'Event programs', 'Pocket notebooks'],
  pros: [
    'Finish several copies in one sitting',
    'Start with an ordinary opening stapler',
    'Open a thin booklet almost flat',
  ],
  cons: [
    'Inner sheets protrude as the stack thickens',
    'Printed pages need booklet ordering',
    'Staples can rust in damp storage',
  ],
  paper: 'Folded',
  capacity: '8–48 pages',
  opening: 'Mostly flat',
  space: 'Small desk',
  workspace:
    'A clear 12 × 18 in (30 × 45 cm) patch is enough. Use a firm surface under the eraser so it stays put.',
  minutes: [5, 15],
  wait: 'None',
  suppliesCost: [1, 3],
  materials: [
    'Six sheets, 8½ × 5½ in (21.6 × 14 cm)',
    'One light card cover of the same size',
    'Two staples sized for your stapler and stack',
  ],
  gear: {
    basic: {
      cost: [0, 10],
      tools: ['Stapler that opens flat', 'Thick block eraser', 'Metal spoon', 'Ruler and pencil'],
      note: 'With an opening stapler, the eraser catches the staple legs and a spoon folds them inward.',
    },
    upgraded: {
      cost: [20, 50],
      tools: ['Long-reach stapler with paper stop', 'Bone folder', 'Ruler'],
      note: 'Set the paper stop to half the sheet width. The stapler bends the legs for you and keeps repeated copies aligned.',
    },
  },
  steps: [
    {
      title: 'Plan the spreads',
      text: 'Six folded sheets give 24 inside pages. For a printed booklet, use the booklet option in your print dialog and test the order on scrap paper first.',
    },
    {
      title: 'Fold and nest',
      text: 'Fold each sheet across its long dimension to make a 4¼ × 5½ in (10.8 × 14 cm) page. Nest all six folds together inside the folded cover.',
    },
    {
      title: 'Mark two positions',
      text: 'Open the booklet with the outside cover facing up. Mark the fold 1 in (2.5 cm) from each end. Keep the pages aligned with clips if needed.',
    },
    {
      title: 'Drive the staples',
      text: 'For a long-reach stapler, set the stop to 4¼ in (10.8 cm) and staple both marks normally. With an ordinary opening stapler, place the thick eraser underneath the first mark and keep fingers clear. Open the stapler flat, align the metal crown along the crease, and press straight down. Lift the staple free of the eraser, move the eraser to the other mark and repeat.',
    },
    {
      title: 'Check the staple legs',
      text: 'Turn the booklet over. If you used an eraser, lift it away carefully and use the back of a spoon to press each staple leg inward toward its partner. With either stapler, check that no sharp tip stands up before folding the booklet closed.',
    },
  ],
  tip: 'If the legs barely emerge from the center spread, reduce the sheet count or use a stapler rated for a thicker stack.',
} satisfies Technique
