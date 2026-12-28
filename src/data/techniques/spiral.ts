import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'spiral',
  name: 'Spiral Binding',
  family: 'Mechanical',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Twist a continuous plastic coil through punched holes for a notebook that folds back.',
  overview:
    'A single coil threads through all the holes. It can be metal or plastic. This project uses a flexible plastic coil. You can try the method with pre-punched paper and covers, then invest in a matching punch if you want to use your own stock.',
  bestFor: ['Desk planners', 'Recipe books', 'Field notebooks'],
  pros: [
    'Fold the cover all the way behind the pages',
    'Mix loose pages, dividers and pockets',
    'Use the notebook immediately after assembly',
  ],
  cons: [
    'The coil sticks out beyond the page edges',
    'Paper and coil hole spacing must match',
    'Punching custom sheets takes special equipment',
  ],
  paper: 'Loose sheets',
  capacity: '40–300 pages',
  opening: 'Flat',
  space: 'Small desk',
  workspace:
    'For pre-punched sheets, allow 18 × 24 in (45 × 60 cm) to feed the coil. A desktop punch needs additional space for its handle.',
  minutes: [10, 20],
  wait: 'None',
  suppliesCost: [4, 12],
  materials: [
    '40 pre-punched Letter sheets, 8½ × 11 in (21.6 × 28 cm)',
    'Two matching pre-punched covers',
    'One 12 in (30.5 cm) plastic coil, about 8 mm in diameter, with the same pitch as the paper',
  ],
  gear: {
    basic: {
      cost: [0, 20],
      tools: ['Needle-nose pliers with side cutters', 'Two binder clips', 'Ruler', 'Safety glasses'],
      note: 'Buy a pre-punched set or have a copy shop punch your stack. Existing craft pliers can trim and turn the ends.',
    },
    upgraded: {
      cost: [90, 220],
      tools: ['Manual coil punch', 'Coil crimping pliers', 'Coil sizing guide', 'Safety glasses'],
      note: 'Choose a punch that matches your coil pitch. Crimping pliers cut and turn each end in a single squeeze.',
    },
  },
  steps: [
    {
      title: 'Match the pitch',
      text: 'Pitch means the number of holes per inch. For a 4-to-1 set, check that the pages, covers and plastic coil all say 4-to-1. Put both covers on the stack and check that every hole lines up.',
    },
    {
      title: 'Size the coil',
      text: 'Measure the stack including covers without squeezing. Allow roughly ⅛ in (3 mm) of clearance inside the coil. An 8 mm coil is a starting point for a 5 mm stack. Check the maker’s chart.',
    },
    {
      title: 'Line up the pages',
      text: 'Put the front cover on top and the back cover underneath. Clip the unpunched edge at both ends. Gently curve the punched edge around a pencil and remove it to help the coil pass.',
    },
    {
      title: 'Spin in the coil',
      text: 'Feed the tip through the first hole and roll the coil so it advances through each hole in turn. If it skips a page, reverse a few turns and align the stack again.',
    },
    {
      title: 'Check the turn',
      text: 'Remove the clips. Flip both covers behind the stack and turn a few sheets from the middle. If the holes tug or tear, unthread the coil and use a larger diameter with the same pitch.',
    },
    {
      title: 'Secure both ends',
      text: 'Center the coil. Wear eye protection, hold the offcut, and trim each end about ¼ in (6 mm) beyond the last hole. Turn each tip inward with pliers so the coil cannot unwind.',
    },
  ],
  tip: 'Test the coil on the first few holes before ordering a large batch. Wire loops and plastic combs use different hole patterns.',
  references: [
    {
      name: '8 mm spiral coil specifications',
      url: 'https://www.mybinding.com/products/8mm-black-4-1-pitch-spiral-binding-coil-100pk',
    },
    {
      name: 'MyBinding 43-hole coil paper and pitch guide',
      url: 'https://www.mybinding.com/collections/43-hole-coil-pre-punched-paper',
    },
  ],
} satisfies Technique
