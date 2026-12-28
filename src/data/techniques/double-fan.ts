import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'double-fan',
  name: 'Double-Fan Binding',
  family: 'Glued',
  equipment: 'Craft tools',
  difficulty: 'Intermediate',
  summary: 'Bend a stack both ways so glue reaches a narrow strip on each face of every sheet.',
  overview:
    'Double-fan adhesive binding, or DFAB, lets you bind loose pages in reading order. When you bend the stack, the sheet edges form tiny steps. Glue on those steps gives each sheet more contact with its neighbors than glue on the edge alone.',
  bestFor: ['Family histories', 'Printed stories', 'Collected essays'],
  pros: [
    'Bind individual sheets without folding or punching',
    'Make a flexible spine that opens wide',
    'Keep most of the inside margin available for reading',
  ],
  cons: [
    'Coated or glossy sheets can release from the glue',
    'Both passes need to happen before the glue sets',
    'A deep stripe of glue can stick pages together',
  ],
  paper: 'Loose sheets',
  capacity: '60–240 pages',
  opening: 'Mostly flat',
  space: 'Table',
  workspace:
    'Allow 30 × 24 in (75 × 60 cm) on a protected table. Leave space to bend the stack in either direction and a level spot for overnight drying.',
  minutes: [30, 50],
  wait: '12–24 hours for the glue to cure',
  suppliesCost: [3, 8],
  materials: [
    '48 loose sheets of uncoated writing paper, 5½ × 8½ in (140 × 216 mm)',
    'Two flexible, uncoated card covers the same size',
    'Flexible bookbinding PVA glue and two pieces of nonstick release paper',
    'Self-adhesive book repair cloth tape, 1½ in (38 mm) wide and 8½ in (216 mm) long',
  ],
  gear: {
    basic: {
      cost: [5, 15],
      tools: [
        'Two thin, rigid scrap boards, 4 × 8½ in (102 × 216 mm)',
        'Four large binder clips',
        'Two heavy books',
        'Small flat brush, ruler and scissors',
      ],
      note: 'Try the clips over both boards and the stack before gluing. Two heavy books can hold the clipped boards upright while you work.',
    },
    upgraded: {
      cost: [35, 85],
      tools: ['Two smooth plywood boards', 'Small bar clamps', 'Wide glue brush', 'Paper trimmer', 'Bone folder'],
      note: 'Bar clamps accommodate thicker boards. A trimmer helps every sheet meet the brush and a bone folder smooths the cloth firmly over the cover edges.',
    },
  },
  steps: [
    {
      title: 'Square the book',
      text: 'Keep ½ in (13 mm) of blank margin along the binding edge. Put the 48 sheets in order between the covers for 96 pages. Tap the long edge and then the bottom on the table. Check for any recessed sheets along the spine.',
    },
    {
      title: 'Leave room to fan',
      text: 'Lay the stack between the boards, aligning them with the edge opposite the spine. The binding edge should project 1½ in (38 mm). Clip both short ends over the boards and prop the assembly securely between heavy books with the spine up.',
    },
    {
      title: 'Practice the bend',
      text: 'Press the exposed paper gently toward one cover until you see a tiny ledge on each sheet. Release it and bend toward the other cover. The pages should spring back square. If a sheet slips, tighten the clips and realign the stack.',
    },
    {
      title: 'Brush both sides',
      text: 'Bend the stack to one side. Brush a thin coat of PVA along the stepped edge from end to end. Immediately bend the other way and brush the newly exposed ledges. Keep the glue on those fine steps so it cannot pool between pages.',
    },
    {
      title: 'Close the gaps',
      text: 'Return the sheets upright. Place release paper against the outside of each cover and gently pinch the stack together along the whole spine. Add the two remaining clips at the short ends just below the wet edge. Check that the spine is straight.',
    },
    {
      title: 'Let the glue cure',
      text: 'Keep the stack supported until the adhesive has cured for the time on its label. Remove the clips, boards and release paper. Gently turn a few leaves and check that each holds before adding cloth.',
    },
    {
      title: 'Wrap the spine',
      text: 'Lay the cloth tape sticky side up. Stand the closed book squarely along its centerline, matching the ends. Press the spine down, then smooth the tape onto each cover from the spine outward. Open the covers gently to form the hinges.',
    },
  ],
  tip: 'Use a few unprinted offcuts to rehearse both glue passes. Once they dry, pull gently on a middle sheet. A loose page can mean it sat below the others when the brush passed.',
  references: [
    {
      name: 'HF Group overview of double-fan adhesive binding and paper choice',
      url: 'https://hfgroup.com/library-binding/edition-binding/',
    },
  ],
} satisfies Technique
