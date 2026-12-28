import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'french-link',
  name: 'French Link Stitch',
  family: 'Sewn',
  equipment: 'Craft tools',
  difficulty: 'Intermediate',
  summary: 'Hook pairs of stitches together to draw a pattern of little Xs along the spine.',
  overview:
    'Each folded group of sheets is called a signature. A thread running along the first fold gives the next signature something to catch. Two columns of links and a knot at each end hold this pocket notebook together without glue.',
  bestFor: ['Pocket journals', 'Small sketchbooks', 'Handmade gifts'],
  pros: [
    'See the linking pattern form as you sew',
    'Write across an open spread',
    'Use the book as soon as you tie the last knot',
  ],
  cons: [
    'Loose links let the sections shift',
    'A needle can split a previous stitch',
    'Uncovered thread can catch in a bag',
  ],
  paper: 'Folded',
  capacity: '48–160 pages',
  opening: 'Flat',
  space: 'Small desk',
  workspace:
    'Clear 18 × 16 in (45 × 40 cm) for the folded groups and a thick punching pad. Leave room for your arm to draw the thread out sideways.',
  minutes: [45, 75],
  wait: 'None',
  suppliesCost: [2, 5],
  materials: [
    '16 sheets of writing paper, 8½ × 5½ in (216 × 140 mm)',
    'Two sheets of light colored card the same size',
    '36 in (91 cm) of lightly waxed linen thread in a contrasting color',
    'One scrap of paper for a hole guide',
  ],
  gear: {
    basic: {
      cost: [4, 12],
      tools: ['Fine awl', 'Blunt embroidery needle', 'Ruler and pencil', 'Scissors', 'Scrap cardboard', 'Spoon'],
      note: 'Use the bowl of a spoon to flatten the folds. A straight, blunt needle slips under the exposed thread without snagging its fibers.',
    },
    upgraded: {
      cost: [25, 55],
      tools: ['Punching cradle and awl', 'Curved bookbinding needle', 'Bone folder', 'Ruler and scissors'],
      note: 'A cradle keeps the folds centered as you pierce them. A curved needle can scoop up a loop without lifting the book.',
    },
  },
  steps: [
    {
      title: 'Fold a 64-page notebook',
      text: 'Bring the short edges of each sheet together and crease. Nest four sheets at a time to make four signatures. Wrap a folded card around the first and another around the last. Mark the top of each fold lightly in pencil.',
    },
    {
      title: 'Make six holes per fold',
      text: 'On a scrap strip mark ½, 1¼, 2, 3½, 4¼ and 5 in (13, 32, 51, 89, 108 and 127 mm) from the top. Number these holes 1 through 6. Open each signature on thick cardboard and pierce its fold through the guide. Keep hands clear of the awl.',
    },
    {
      title: 'Sew the foundation',
      text: 'Lay the first signature with its fold facing you. Thread the needle with a single strand. Start outside at hole 1 and leave a 4 in (10 cm) tail. Come out at 2, in at 3, out at 4, in at 5 and out at 6. You should see two short bars of thread outside.',
    },
    {
      title: 'Catch the first bar',
      text: 'Stack the second signature on top, matching the marks. Enter its hole 6 and exit at 5. Slide the needle between the first fold and the bar that joins holes 4 and 5. Draw the thread through, then enter hole 4 of the second signature.',
    },
    {
      title: 'Complete the return trip',
      text: 'Exit at 3, slip under the bar between 2 and 3 below, then enter 2 and exit at 1. Draw the thread gently along the fold. Tie it to the starting tail with a square knot, right over left and then left over right. Keep the needle threaded.',
    },
    {
      title: 'Link the third signature',
      text: 'Enter at 1 and exit at 2. Catch just the loop on the second signature between 2 and 3, then enter at 3. Exit at 4, catch the next loop and enter at 5. Exit at 6. The links should meet in the middle of each pair.',
    },
    {
      title: 'Lock the end',
      text: 'Slide the needle under the short bridge joining the first two signatures at hole 6. Leave a loop, take the needle through it and pull snug. This small knot is called a kettle stitch.',
    },
    {
      title: 'Add the last signature',
      text: 'Sew from 6 back to 1 as you did on the second signature, catching the loops on the third. At 1 make two kettle stitches around the join between signatures two and three. Trim the loose ends to ¼ in (6 mm).',
    },
  ],
  tip: 'Nudge each link sideways before tightening. If it will not slide at all, you may have pierced the strand below. Back the needle out and pass it behind the whole strand.',
  references: [
    {
      name: 'Handmade Books and Journals illustrated French link tutorial',
      url: 'https://www.handmadebooksandjournals.com/bindings/french-link-stitch-binding/',
    },
  ],
} satisfies Technique
