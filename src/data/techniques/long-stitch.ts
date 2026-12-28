import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'long-stitch',
  name: 'Long Stitch',
  family: 'Sewn',
  equipment: 'Craft tools',
  difficulty: 'Intermediate',
  summary: 'Sew several folded sections through a wraparound cover in long parallel lines.',
  overview:
    'Each group of pages has its own row of holes in a flexible cover. The long strands on the outside hold the sections in place and make a striking pattern down the spine.',
  bestFor: ['Travel journals', 'Field notebooks', 'Mixed-paper journals'],
  pros: [
    'One piece makes the entire cover',
    'Opens wide for writing',
    'Thread color and spacing change the design',
  ],
  cons: [
    'Long strands can catch on other objects',
    'Thin covers can tear along the holes',
    'Hole spacing must suit the thickness of each group',
  ],
  paper: 'Folded',
  capacity: '48–160 pages',
  opening: 'Mostly flat',
  space: 'Table',
  workspace:
    'Clear about 24 × 18 in (60 × 45 cm) for the unfolded cover, paper template and four stacks of pages.',
  minutes: [60, 120],
  wait: 'None',
  suppliesCost: [3, 8],
  materials: [
    '24 sheets of letter-size writing paper, 8½ × 11 in (216 × 279 mm)',
    '1 piece of sturdy, flexible card, about 8½ × 11½ in (216 × 292 mm)',
    '60 in (1.5 m) of waxed linen thread',
    '1 strip of scrap paper for a template',
  ],
  gear: {
    basic: {
      cost: [6, 15],
      tools: ['Fine awl', 'Large sewing needle', 'Ruler and pencil', 'Scissors', 'Spoon', 'Scrap cardboard'],
      note: 'Use the rounded handle of a spoon against a ruler to mark the two bends in the cover.',
    },
    upgraded: {
      cost: [25, 55],
      tools: ['Bone folder', 'Punching mat', 'Fine awl', 'Blunt binding needle', 'Metal ruler'],
      note: 'A bone folder gives the spine clean hinges. Small, even holes help keep the card intact between stitches.',
    },
  },
  steps: [
    {
      title: 'Fold four sections',
      text: 'Bring the short edges of each sheet together and crease. Nest six sheets at a time to make four sections, called signatures, for a 96-page journal.',
    },
    {
      title: 'Fit the cover',
      text: 'Stand the four folds together on the middle of the card. Mark the width of the stack, about ½ in (12 mm), and crease the cover along both marks. Test the fit before trimming any overhang.',
    },
    {
      title: 'Punch the folds',
      text: 'Mark a strip of paper at ¾, 1½, 7 and 7¾ in (19, 38, 178 and 197 mm) from the top. Number these positions 1–4. Use the strip to pierce each fold on thick cardboard. Keep fingers clear underneath.',
    },
    {
      title: 'Map the spine',
      text: 'Open the cover flat. Divide the spine into four equal vertical strips, one per section. Center the template in each strip and pierce all four positions. You should have 16 holes in the cover.',
    },
    {
      title: 'Sew the first long line',
      text: 'Hold the first fold against its column of holes. Go through the cover and fold at 1 from outside, leaving a 4 in (10 cm) tail. Exit through both layers at 2, enter at 3 and exit at 4. The longest stitch sits outside.',
    },
    {
      title: 'Reverse direction',
      text: 'Cross to hole 4 in the next column and sew in through the cover and second fold. Come out at 3, go in at 2 and come out at 1. Pull the thread snug after each pass.',
    },
    {
      title: 'Fill the last two columns',
      text: 'Cross into hole 1 of the third column and sew that section like the first. Sew the fourth like the second. Finish outside at the top with four parallel long stitches.',
    },
    {
      title: 'Secure the ends',
      text: 'Slip the needle under the short bridge between the two middle columns at the top. Tie the working end to the starting tail with a square knot. Trim to ½ in (12 mm).',
    },
  ],
  tip: 'Make a paper mock-up of the cover first. Bend it around the stacked sections to see where the spine needs to flex before you pierce the final cover.',
} satisfies Technique
