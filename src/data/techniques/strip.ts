import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'strip',
  name: 'Strip Binding',
  family: 'Mechanical',
  equipment: 'Binding machine',
  difficulty: 'Intermediate',
  summary: 'Seal two slim plastic strips through a punched stack for a firm, permanent edge.',
  overview:
    'In hot-knife strip binding, often called VeloBind, eleven plastic studs pass through holes in the pages and a matching receiving strip. A heated blade trims the studs and fuses their ends into small rivets. The finished book has a narrow strip on each face.',
  bestFor: ['Reference files', 'Research reports', 'Bound records'],
  pros: [
    'Slim spines stack neatly',
    'One pin length accommodates several book thicknesses',
    'Pages are hard to remove unnoticed',
  ],
  cons: [
    'You need a hot-knife machine or a print shop',
    'The strip holds the inner margin tightly shut',
    'Page changes require removing and replacing the strips',
  ],
  paper: 'Loose sheets',
  capacity: '40–500 pages',
  opening: 'Limited',
  space: 'Large table',
  workspace:
    'Clear 36 × 24 in (91 × 61 cm) on a sturdy table near a grounded outlet. The System One base is 20 × 15 in (51 × 38 cm). Allow room above it for the handle and beside it for punched pages.',
  minutes: [10, 20],
  wait: 'None',
  suppliesCost: [2, 6],
  materials: [
    '60 sheets of 20 lb Letter paper, 8½ × 11 in (216 × 279 mm), plus one scrap sheet',
    'Two unpunched Letter card covers',
    'One pair of 11-pin VeloBind hot-knife strips, such as GBC 9741010, with 1 in (25 mm) studs on an 11 in (279 mm) strip',
  ],
  gear: {
    basic: {
      cost: [1250, 2500],
      tools: [
        'Manual 11-hole punch with a hot-knife finisher, such as the Tamerica V2000-PRO or GBC VeloBind System One',
      ],
      note: 'The steps below use GBC machines. Follow your own manual for the sealing cycle. The Tamerica needs you to hold its handle down. For a single book, ask a print shop for 11-pin hot-knife binding.',
    },
    upgraded: {
      cost: [3000, 4000],
      tools: ['GBC VeloBind System Two with electric punch and hot-knife finisher'],
      note: 'The electric punch saves effort on repeated batches. This model also handles books up to 2 in (51 mm) thick with longer studs.',
    },
  },
  steps: [
    {
      title: 'Test the punch guide',
      text: 'Allow a blank ¾ in (19 mm) binding margin. Set the guide for the 11 in (279 mm) edge and punch the scrap sheet. Fold it end to end so the holes line up. The corners should meet evenly. Adjust and retest if needed.',
    },
    {
      title: 'Punch the book',
      text: 'Push each batch of up to 15 sheets fully into the slot and left against the guide. Lower and raise the punch handle, or press Punch on System Two. Punch each cover separately. Keep fingers out of the slot.',
    },
    {
      title: 'Seat the receiving strip',
      text: 'Lay the strip with holes textured side down in the recess. Fit its small locating hole over the pin on the left. Check that the strip cannot slide right. A misplaced strip can damage the machine.',
    },
    {
      title: 'Line up the pages',
      text: 'Align the punched scrap with the receiving strip, set the bind guide and remove the scrap. Stack the back cover face down, then the pages with the last page at the bottom, then the front cover face up.',
    },
    {
      title: 'Insert the studs',
      text: 'Pass all eleven studs through the stack and into the receiving strip. Check both ends. If a stud catches, lift the strip and realign the sheets before pressing down.',
    },
    {
      title: 'Seal the strips',
      text: 'Pull the pressure bar toward you and lower it onto the book. Keep clear of the heated cutter. On GBC System One, lower the handle smoothly and leave it down. On System Two, press Bind. For other machines, follow the sealing instructions in your manual. Wait until the indicator goes out.',
    },
    {
      title: 'Check the rivets',
      text: 'Raise the handle if fitted, then the pressure bar. Lift the book by its free edge. Check the back strip for eleven sealed ends. Let them cool before touching them.',
    },
  ],
  tip: 'Keep the separate punch and bind guides in position for the entire batch. Recheck both if you switch between Letter and Legal pages.',
  references: [
    {
      name: 'Tamerica V2000-PRO operating instructions (PDF)',
      url: 'https://manuals.mybinding.com/tamerica-v2000-pro-hot-knife-velobind-style-binding-machine-user-manual.pdf',
    },
    {
      name: 'GBC VeloBind System One manual (PDF)',
      url: 'https://manuals.mybinding.com/gbc-velobind-system-one-users-manual.pdf',
    },
    {
      name: 'GBC VeloBind System Two manual (PDF)',
      url: 'https://manuals.mybinding.com/gbc-velobind-system-two-users-manual.pdf',
    },
    {
      name: 'GBC 11-pin strip specifications',
      url: 'https://www.mybinding.com/products/gbc-premium-black-1-x-11-velobind-binding-strips-9741010',
    },
  ],
} satisfies Technique
