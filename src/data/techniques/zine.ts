import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'zine',
  name: 'One-Sheet Zine',
  family: 'Folded',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Make a single slit in a folded sheet to create an eight-page pocket book.',
  overview:
    'A cut through the middle of the sheet lets the panels swing out and stack into a book. All eight page faces live on one side of the paper. Unfold the finished zine to copy the whole design in one pass.',
  bestFor: ['Mini comics', 'Pocket guides', 'Classroom projects'],
  pros: ['One sheet makes all eight pages', 'Copy the zine on a single side', 'Hide a poster on the reverse'],
  cons: [
    'Only six inside pages between the covers',
    'Small panels limit writing space',
    'An overlong cut can tear the book apart',
  ],
  paper: 'Folded',
  capacity: '8 pages including covers',
  opening: 'Mostly flat',
  space: 'Small desk',
  workspace:
    'A clear 12 × 16 in (30 × 41 cm) surface lets you open out the sheet to check the cut and page order.',
  minutes: [5, 15],
  wait: 'None',
  suppliesCost: [0, 1],
  materials: ['One sheet of ordinary Letter copy paper, 8½ × 11 in (21.6 × 28 cm)'],
  gear: {
    basic: {
      cost: [0, 0],
      tools: ['Scissors', 'Pencil', 'Clean spoon'],
      note: 'A crease guides the cut. Use the rounded back of a spoon to press the edges.',
    },
    upgraded: {
      cost: [5, 15],
      tools: ['Bone folder', 'Fine-point scissors', 'Pencil'],
      note: 'A fine tip helps you stop at the crease. A folder flattens the spine after you collapse the pages.',
    },
  },
  steps: [
    {
      title: 'Fold eight equal panels',
      text: 'Lay the sheet sideways and fold the bottom long edge to the top. Unfold. Bring the short edges together and unfold. Fold each short edge to the center, then open. You should see two rows of four panels.',
    },
    {
      title: 'Cut the center slit',
      text: 'Bring the two short edges together again. Starting at the middle of the folded edge, cut through both layers along the horizontal crease. Stop at the first crossing crease, halfway to the loose edges.',
    },
    {
      title: 'Check the opening',
      text: 'Open the sheet flat. A single slit should run across the middle two panels of the horizontal crease. The panel at each end stays intact.',
    },
    {
      title: 'Push the ends together',
      text: 'Bring the long edges together, with the side you plan to draw on facing out. Stand the strip with its fold on top. Push the two short ends toward each other until the slit opens into a diamond and then a four-armed cross.',
    },
    {
      title: 'Wrap the pages',
      text: 'Pick one arm as the front cover. Swing the other three arms around the center until they sit behind it like pages. Press the spine. The closed book measures 2¾ × 4¼ in (7 × 10.8 cm).',
    },
    {
      title: 'Map the page order',
      text: 'Number the closed booklet from front to back, counting both covers. Mark the top of every page. Unfold it to see which drawings must face upside down on the flat sheet.',
    },
  ],
  tip: 'Make a numbered blank first and keep it as a folding map. When copying artwork, use the same paper size and leave room at the printer margins.',
} satisfies Technique
