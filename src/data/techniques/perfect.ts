import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'perfect',
  name: 'Perfect Binding',
  family: 'Glued',
  equipment: 'Craft tools',
  difficulty: 'Intermediate',
  summary: 'Glue loose pages into a soft cover for a paperback with a smooth, square spine.',
  overview:
    'A thin layer of flexible glue holds each sheet by its edge. At home you can roughen the spine by hand and brush on bookbinding glue. This works best with uncoated paper and a generous inside margin.',
  bestFor: ['Short novels', 'Printed manuals', 'Poetry collections'],
  pros: [
    'Print pages in ordinary reading order',
    'Use a single wraparound cover design',
    'Keep a thick stack compact on the shelf',
  ],
  cons: [
    'The book tends to close on its own',
    'A sheet can pull loose if glue misses its edge',
    'The spine needs time to cure before use',
  ],
  paper: 'Loose sheets',
  capacity: '80–240 pages',
  opening: 'Limited',
  space: 'Table',
  workspace:
    'Allow 24 × 30 in (60 × 75 cm) for the clamps and unfolded cover. Protect the table from glue and leave the book flat overnight.',
  minutes: [35, 60],
  wait: '12–24 hours to dry',
  suppliesCost: [3, 9],
  materials: [
    '48 uncoated sheets, 5½ × 8½ in (14 × 21.6 cm)',
    'One sheet of light cover stock, 12 × 8½ in (30.5 × 21.6 cm)',
    'Flexible bookbinding PVA glue',
    '120-grit sandpaper and two scraps of release paper',
  ],
  gear: {
    basic: {
      cost: [5, 15],
      tools: ['Two flat scrap boards', 'Two large binder clips', 'Small brush', 'Ruler, spoon and scissors'],
      note: 'Use thin, rigid boards that fit inside the clips. Prop the boards upright between heavy books. The rounded edge of a spoon can crease the cover.',
    },
    upgraded: {
      cost: [40, 90],
      tools: ['Two wooden boards and bar clamps', 'Wide glue brush', 'Bone folder', 'Paper trimmer'],
      note: 'Clamps keep a thicker stack square. A trimmer helps every sheet reach the glue line.',
    },
  },
  steps: [
    {
      title: 'Prepare 96 pages',
      text: 'Leave at least ¾ in (2 cm) clear beside the spine. Stack the pages in reading order and tap the binding edge against the table until every sheet touches it.',
    },
    {
      title: 'Measure the cover',
      text: 'Measure the compressed stack. Mark two parallel folds on the cover, starting 5½ in (14 cm) from the left edge and spacing them one stack thickness apart. Trim the other panel to match the first.',
    },
    {
      title: 'Crease the hinges',
      text: 'Run a blunt spoon edge along a ruler at each mark. Add a lighter crease ¼ in (6 mm) outside each fold so the cover can open without bending the spine. Test the fit.',
    },
    {
      title: 'Clamp the stack',
      text: 'Put release paper on both faces. Sandwich the stack between boards, leaving just ⅛ in (3 mm) of spine exposed. Clip at both ends and stand the assembly securely with the spine up.',
    },
    {
      title: 'Prepare the spine',
      text: 'Lightly sand across the page edges along the whole spine. Remove loose dust with a dry brush. Brush a thin coat of PVA across the exposed edges in both directions, checking for dry gaps.',
    },
    {
      title: 'Attach the cover',
      text: 'Once the first coat is clear and dry to the touch, apply a second thin coat. Center the cover’s spine strip over the wet glue and press it down along its length. Keep the panels open over the boards.',
    },
    {
      title: 'Let the glue cure',
      text: 'When the cover holds, release the clips, remove the boards and release paper, and fold the cover closed. Rest the book flat beneath a weight for the full drying time on the glue label.',
    },
  ],
  tip: 'Before committing a printed stack, glue a small pad of offcuts. After it cures, tug a middle sheet to check that the paper and glue hold together.',
} satisfies Technique
