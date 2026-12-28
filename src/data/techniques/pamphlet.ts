import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'pamphlet',
  name: 'Pamphlet Stitch',
  family: 'Sewn',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Three holes and one length of thread turn folded sheets into a slim notebook.',
  overview:
    'Nest the folded sheets inside one another to make a single section, called a signature. Two long stitches hold the cover and pages together, with a small knot tucked into the center spread.',
  bestFor: ['Pocket notebooks', 'Poetry chapbooks', 'Zines'],
  pros: ['Needs very few tools', 'Opens wide for writing across the fold', 'Easy to unpick and resew'],
  cons: [
    'Thick stacks spring open',
    'Inner pages stick out a little farther',
    'A paper cover can wear through at the holes',
  ],
  paper: 'Folded',
  capacity: '12–40 pages',
  opening: 'Mostly flat',
  space: 'Small desk',
  workspace: 'Clear about 18 × 12 in (45 × 30 cm) for the open booklet and a pad underneath.',
  minutes: [15, 30],
  wait: 'None',
  suppliesCost: [1, 3],
  materials: [
    '6 sheets of letter-size writing paper, 8½ × 11 in (216 × 279 mm)',
    '1 sheet of light card the same size',
    '26 in (66 cm) of strong cotton or linen thread',
  ],
  gear: {
    basic: {
      cost: [0, 5],
      tools: ['Large sewing needle', 'Ruler and pencil', 'Scissors', 'Spoon', 'Scrap cardboard'],
      note: 'Use the back of a spoon to press folds and several layers of cardboard to catch the needle.',
    },
    upgraded: {
      cost: [15, 30],
      tools: ['Fine awl', 'Blunt bookbinding needle', 'Bone folder', 'Binder clips'],
      note: 'Pierce the folds with a fine awl before switching to a blunt needle. A blunt needle is less likely to split the thread on its second pass.',
    },
  },
  steps: [
    {
      title: 'Fold a 24-page booklet',
      text: 'Bring the short edges of each sheet together and crease the fold. Nest all six sheets inside the folded card. Tap the top edges even.',
    },
    {
      title: 'Make three holes',
      text: 'Open to the center on thick scrap cardboard. Mark the fold halfway down and 1 in (25 mm) from each end. Press the needle straight down through each mark, keeping fingers clear underneath.',
    },
    {
      title: 'Start in the middle',
      text: 'Thread the needle with a single strand. Go from inside to outside through the middle hole. Leave a 3 in (8 cm) tail inside the booklet.',
    },
    {
      title: 'Sew the long stitch',
      text: 'Come back inside through the top hole. Run down the entire inside fold, skipping the middle hole, and go out through the bottom hole.',
    },
    {
      title: 'Return to the center',
      text: 'Come in through the middle hole without piercing the first thread. Place one loose end on each side of the long inside stitch. Pull gently along the fold to take up slack.',
    },
    {
      title: 'Tie off',
      text: 'Tie a square knot across the long stitch, right over left and then left over right. Trim both ends to ½ in (12 mm).',
    },
  ],
  tip: 'If the booklet keeps popping open, remove a sheet or two before sewing. Extra thread tension can tear the fold.',
} satisfies Technique
