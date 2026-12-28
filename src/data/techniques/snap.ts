import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'snap',
  name: 'Snap Binding',
  family: 'Mechanical',
  equipment: 'Specialty punch',
  difficulty: 'Beginner',
  summary: 'Snap a row of plastic rings shut and unzip the spine when you need to make a change.',
  overview:
    'A zip-style spine such as GBC ProClick has two matching rows of plastic teeth. Each pair clicks together to form a closed ring. You can reopen the spine with your fingers or a small zipper tool and reuse it for the next revision.',
  bestFor: ['Lesson plans', 'Price lists', 'Workshop handouts'],
  pros: [
    'Revise pages away from the punching machine',
    'Fold the covers back for writing in tight spaces',
    'Close the spine by hand without a wire closer',
  ],
  cons: [
    'Replacement spines cost more than basic combs',
    'An unlatched tooth can let pages slip out',
    'Few spine sizes suit very thick books',
  ],
  paper: 'Loose sheets',
  capacity: '40–200 pages',
  opening: 'Flat',
  space: 'Small desk',
  workspace:
    'Reserve 24 × 18 in (60 × 45 cm) for a portable punch and the pages. Leave the full length of the punch clear so its slider can travel from end to end.',
  minutes: [15, 25],
  wait: 'None',
  suppliesCost: [3, 8],
  materials: [
    '60 sheets of 20 lb Letter paper, 8½ × 11 in (21.6 × 28 cm)',
    'Two light Letter covers within the punch rating',
    'One ½ in (13 mm) ProClick-style spine with 32 snap rings',
    'One scrap Letter sheet for testing',
  ],
  gear: {
    basic: {
      cost: [100, 160],
      tools: ['Portable 32-hole ProClick-compatible Letter punch'],
      note: 'A sliding punch handles a few sheets per pass. If you own a 3-to-1 wire punch, test its hole count, size and spacing with a spare spine before buying another punch.',
    },
    upgraded: {
      cost: [210, 380],
      tools: ['Desktop 3-to-1 punch verified for 32-hole snap spines', 'Matching zipper tool'],
      note: 'A lever punch can take larger batches. A zipper tool, sometimes included with the spines, helps open and close several books quickly.',
    },
  },
  steps: [
    {
      title: 'Match all 32 rings',
      text: 'Punch the long edge of a scrap sheet. The Letter pattern uses 32 holes at three holes per inch. Fit the sheet over one open row of teeth. A 4-to-1 spiral punch leaves the holes too close together.',
    },
    {
      title: 'Size the spine',
      text: 'Count covers and dividers as part of the stack. A ½ in (13 mm) ProClick spine holds about 85 sheets of 20 lb paper, leaving turning room for this 60-sheet book and its covers.',
    },
    {
      title: 'Punch each batch',
      text: 'Slide the long edge fully into the punch and snug the top against the guide. On a sliding punch, move the slider through its full travel before removing the sheets. Keep each batch within the rated capacity and punch covers separately.',
    },
    {
      title: 'Fit the pages',
      text: 'Open the spine flat. Set the back cover on one row of teeth, outside face down. Add the pages in reading order with the last sheet at the bottom, then the front cover. Check both ends for a skipped hole.',
    },
    {
      title: 'Click the spine closed',
      text: 'Bring the two rows of teeth together. Pinch each matching pair until it clicks, working from one end to the other. Inspect the seam for gaps and turn both covers all the way around.',
    },
    {
      title: 'Try an edit',
      text: 'Lay the book flat before opening it. Part the first pair of tabs with your fingers and work along the seam, or slide the matching opening tool along it. Keep the stack on one row while swapping the page, then snap it shut again.',
    },
  ],
  tip: 'Save the punched test sheet with your spare spines. You can take it along to check the hole pattern when using a different machine.',
  references: [
    {
      name: 'GBC ProClick P50 punch specifications',
      url: 'https://www.mybinding.com/products/proclick-p50-32-hole-paper-punch-gbc',
    },
    {
      name: 'GBC ½ in ProClick spine capacity',
      url: 'https://www.mybinding.com/products/gbc-black-1-2-proclick-spines-25pk-2515660',
    },
  ],
} satisfies Technique
