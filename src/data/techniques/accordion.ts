import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'accordion',
  name: 'Accordion Book',
  family: 'Folded',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Fold one strip back and forth so a picture can run across every panel.',
  overview:
    'An accordion book, also called a concertina or leporello, opens one panel at a time or stretches out into a panorama. The creases alternate directions. There is no fixed spine and you can use both faces of the strip.',
  bestFor: ['Panoramas', 'Timelines', 'Travel sketches'],
  pros: [
    'One sheet and no fasteners',
    'Open the entire story in one view',
    'Stand the zigzag on a shelf for display',
  ],
  cons: [
    'A wide spread needs room to unfold',
    'The folds can wear thin',
    'Extra pages require a longer strip or a join',
  ],
  paper: 'Folded',
  capacity: '4–8 panels per strip',
  opening: 'Flat',
  space: 'Small desk',
  workspace: 'Allow 18 × 12 in (46 × 30 cm) to fold a Letter sheet and draw on the fully opened strip.',
  minutes: [5, 10],
  wait: 'None',
  suppliesCost: [0, 1],
  materials: ['One sheet of uncoated Letter paper, 11 × 8½ in (28 × 21.6 cm), laid sideways'],
  gear: {
    basic: {
      cost: [0, 0],
      tools: ['Fingertips or the back of a clean spoon'],
      note: 'Use a full Letter sheet for a tall book. For shorter panels, cut the sheet lengthwise in half before folding.',
    },
    upgraded: {
      cost: [5, 15],
      tools: ['Bone folder', 'Ruler'],
      note: 'A smooth folder sharpens the creases. A ruler helps if you want six panels or another number that is difficult to get by halving.',
    },
  },
  steps: [
    {
      title: 'Find the center',
      text: 'With the long edges horizontal, bring the left short edge to the right edge. Line up the corners and press the fold from the middle out. Keep the sheet folded with the crease on your left.',
    },
    {
      title: 'Fold the front flap',
      text: 'Bring the right edge of just the top layer back to the crease on the left. Press this new vertical fold. Turn the packet over from left to right.',
    },
    {
      title: 'Fold the other flap',
      text: 'Bring the loose left edge to the center crease, now on the right. Sharpen the fold. From the top, the opened strip should trace a W or an M.',
    },
    {
      title: 'Check the sequence',
      text: 'Spread the four panels across the desk. Each is 2¾ in (7 cm) wide. Draw a line across the folds or number the panels before you start a story. Collapse the strip along the same creases.',
    },
  ],
  tip: 'If a fold starts to drift, line up the corners before pressing it flat. Even a small error at one end can leave the closed book leaning.',
} satisfies Technique
