import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'slot',
  name: 'Slot and Tab Binding',
  family: 'Folded',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Slip one folded sheet through a slot in another to lock a booklet together.',
  overview:
    'In this two-sheet version of a slit binding, the middle of the inner fold catches in a long slit in the cover. Two short uncut ends of the cover form the locks. The sheets come apart again with a little care.',
  bestFor: ['Folded invitations', 'Short stories', 'Removable inserts'],
  pros: ['No glue, staples or sewing', 'Mix two colors of paper', 'Take the booklet apart for copying'],
  cons: ['The ends of the slot can tear', 'Stiff stock is hard to thread', 'Only a few sheets fit comfortably'],
  paper: 'Folded',
  capacity: '8 pages with two sheets',
  opening: 'Mostly flat',
  space: 'Small desk',
  workspace: 'Allow 18 × 12 in (46 × 30 cm) so the outer sheet can lie flat while you thread the inner one.',
  minutes: [10, 20],
  wait: 'None',
  suppliesCost: [0, 1],
  materials: ['Two Letter sheets of light copy paper, 8½ × 11 in (21.6 × 28 cm), in different colors'],
  gear: {
    basic: {
      cost: [0, 0],
      tools: ['Scissors', 'Ruler', 'Pencil'],
      note: 'Choose ordinary flexible paper for both sheets. A contrasting cover makes it easy to see where the two folds interlock.',
    },
    upgraded: {
      cost: [5, 15],
      tools: ['Fine-point scissors', 'Bone folder', 'Ruler and pencil'],
      note: 'A narrow scissor tip helps you end each slit exactly at its mark. Make a paper measuring strip for repeated copies.',
    },
  },
  steps: [
    {
      title: 'Make matching folds',
      text: 'Fold each sheet separately by bringing the short edges together. Open them out. Both center creases should measure 8½ in (21.6 cm). Mark the outer sheet as the cover.',
    },
    {
      title: 'Cut the cover slot',
      text: 'Mark the cover crease 1 in (2.5 cm) in from each end. Gently bend the sheet across the middle so the marks meet. Snip into the crease at its midpoint, then open out and cut along the crease to each mark. Leave both 1 in ends intact.',
    },
    {
      title: 'Cut the insert from both ends',
      text: 'On the other sheet cut in from both ends of the crease by about 1⅛ in (2.9 cm). The middle stays joined. This bridge is slightly shorter than the slot in the cover.',
    },
    {
      title: 'Thread the insert',
      text: 'Lay the cover outside face up. Curl one half of the open insert loosely from top to bottom to make it short enough to slip through the slot. Feed that half through until the two creases meet, leaving the other half above the cover.',
    },
    {
      title: 'Seat the locks',
      text: 'Let the curled paper spring flat. Ease the uncut ends of the cover fold into the two short cuts in the insert. Fold the sheets together so the cover wraps around the insert. Turn each page slowly and check both locks.',
    },
  ],
  tip: 'If the paper buckles near a lock, pull the insert out and lengthen that short cut a hair. Pulling harder can split the cover.',
} satisfies Technique
