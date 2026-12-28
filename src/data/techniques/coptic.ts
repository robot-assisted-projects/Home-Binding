import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'coptic',
  name: 'Coptic Stitch',
  family: 'Sewn',
  equipment: 'Craft tools',
  difficulty: 'Advanced',
  summary: 'Link folded sections into an exposed chain that lets the book open flat.',
  overview:
    'Each new section hooks onto the stitches below it. Small columns of chain stitches join the pages and two separate covers, leaving the folds visible between them. The flexible spine makes it easy to draw across a spread.',
  bestFor: ['Sketchbooks', 'Art journals', 'Guest books'],
  pros: ['Lies flat at any spread', 'Can hold many folded sections', 'Rigid covers need no glued spine'],
  cons: [
    'Exposed thread can snag in a bag',
    'Uneven tension leaves gaps between sections',
    'Attaching the last cover takes practice',
  ],
  paper: 'Folded',
  capacity: '48–200 pages',
  opening: 'Flat',
  space: 'Table',
  workspace:
    'Allow about 30 × 20 in (75 × 50 cm) to stack the sections and turn the covers. Keep the thread path clear to one side.',
  minutes: [90, 180],
  wait: 'None',
  suppliesCost: [4, 12],
  materials: [
    '16 sheets of letter-size writing paper, 8½ × 11 in (216 × 279 mm)',
    '2 precut light book boards, 5½ × 8½ in (140 × 216 mm)',
    '80 in (2 m) of lightly waxed linen thread',
  ],
  gear: {
    basic: {
      cost: [8, 18],
      tools: ['Awl', 'Blunt sewing needle', 'Ruler and pencil', 'Scissors', 'Scrap cardboard', 'Binder clips'],
      note: 'A straight blunt needle works if you open a small gap between sections to catch each stitch.',
    },
    upgraded: {
      cost: [35, 75],
      tools: ['Curved binding needle', 'Punching cradle', 'Awl', 'Bone folder', 'Punching mat'],
      note: 'A curved needle reaches behind the loops without lifting the stack. A cradle holds each fold at the same angle for punching.',
    },
  },
  steps: [
    {
      title: 'Fold four sections',
      text: 'Fold each sheet in half by bringing the short edges together. Nest four sheets at a time to form four sections, called signatures. This makes a 64-page book.',
    },
    {
      title: 'Align the sewing holes',
      text: 'Mark a paper strip 1, 3, 5½ and 7½ in (25, 76, 140 and 191 mm) from the top. Number the marks 1–4. On thick cardboard, pierce each fold at those marks. Repeat on both boards ¼ in (6 mm) from the spine edge. Keep hands clear below.',
    },
    {
      title: 'Anchor the first cover',
      text: 'Lay the first section on the back board. Sew out of hole 1 from inside the fold, leaving a 4 in (10 cm) tail. Take the needle around the board edge and through its hole from the outer face into the gap beneath the section.',
    },
    {
      title: 'Work across the board',
      text: 'Slip under the thread at the board edge, return inside the same fold hole and tie to the tail. Travel inside to hole 2. Repeat the board loop at holes 2, 3 and 4. At 4, go straight into hole 4 of the second section after looping.',
    },
    {
      title: 'Build the first links',
      text: 'Come out of hole 3 of the second section. Slide the needle behind the stitch joining the board to the first section at 3, then reenter the hole you just left. Repeat at 2. At 1, make the link and enter hole 1 of the third section.',
    },
    {
      title: 'Add the third section',
      text: 'Sew out of hole 2. Hook behind the thread between sections one and two at that position, then go back into hole 2. Repeat at 3. Come out at 4 and hook behind the link below. Stay outside for the cover.',
    },
    {
      title: 'Attach the final cover',
      text: 'Stack the fourth section and front board on top. Wrap around the board and sew through its hole 4 from the outside in. Slip under the wrap and enter hole 4 of the fourth section.',
    },
    {
      title: 'Complete the chain',
      text: 'Exit at 3, hook behind the join between sections two and three, make the board loop and return inside at 3. Repeat at 2 and 1. Inside the fold, tie two half hitches around the nearest stitch and trim the thread.',
    },
  ],
  tip: 'Pull each stitch parallel to the spine until the new section just touches the stack. If the covers curl upward, ease the last few stitches before continuing.',
} satisfies Technique
