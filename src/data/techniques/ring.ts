import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'ring',
  name: 'Ring Binding',
  family: 'Mechanical',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Build a refillable notebook with a three-ring binder and ready-punched sheets.',
  overview:
    'A standard US 3-ring binder holds loose-leaf paper on three metal rings fixed inside the cover. Open them together to add whole sections, punched dividers or clear sleeves. Pre-punched Letter paper fits straight from the pack.',
  bestFor: ['Reference collections', 'Household records', 'Course notes'],
  pros: [
    'Start without buying a punch',
    'Move whole sections between binders',
    'Protect unpunched originals in clear sleeves',
  ],
  cons: [
    'The rigid cover takes up shelf and desk space',
    'Large rings can get in the way of your writing hand',
    'Frequently turned sheets can tear around the holes',
  ],
  paper: 'Loose sheets',
  capacity: '40–400 pages',
  opening: 'Flat',
  space: 'Small desk',
  workspace:
    'Allow 24 × 18 in (60 × 45 cm) for the open binder. Keep both covers supported so the rings stay level while you load pages.',
  minutes: [5, 10],
  wait: 'None',
  suppliesCost: [4, 12],
  materials: [
    'One US Letter three-ring binder with ½ in (13 mm) round rings and release tabs',
    '60 pre-punched Letter sheets, 8½ × 11 in (21.6 × 28 cm)',
    'Three pre-punched tab dividers',
  ],
  gear: {
    basic: {
      cost: [0, 0],
      tools: ['No separate tools for pre-punched pages'],
      note: 'The binder includes the covers and ring mechanism. Its cost is in the project supplies. Reuse an empty one if all three rings still meet cleanly.',
    },
    upgraded: {
      cost: [10, 35],
      tools: ['Adjustable three-hole punch with a US Letter stop'],
      note: 'A desktop punch lets you add your own printouts. Set the outer holes 8½ in (21.6 cm) apart and test the alignment against a refill sheet.',
    },
  },
  steps: [
    {
      title: 'Check the hole spacing',
      text: 'Lay a punched sheet beside the closed rings. Standard US Letter holes are 4¼ in (10.8 cm) apart from center to center. Check that all three holes line up before loading the rest of the stack.',
    },
    {
      title: 'Arrange three sections',
      text: 'Divide the 60 sheets into groups of 20. Put a labeled divider in front of each group. If adding your own printouts, punch the long edge against the Letter stop and compare it with a refill sheet.',
    },
    {
      title: 'Open the mechanism',
      text: 'Lay the binder open and press the release tabs at the ends. Keep your fingers away from the ring tips. Check that all three joints open together before adding any sheets.',
    },
    {
      title: 'Load the binder',
      text: 'Slip the last section onto the right-hand ring halves first, then the middle section and finally the first. Lower the paper fully around the curve so the joints stay clear.',
    },
    {
      title: 'Close and check',
      text: 'Close the rings using the binder’s mechanism, keeping fingers clear of the joints. Turn each divider across the rings. If it catches, check for a trapped sheet or a gap between the metal tips.',
    },
  ],
  tip: 'Leave some empty room on the rings. When you close the binder, push the pages away from the hinge so the bottom sheets won’t buckle under the mechanism.',
  references: [
    {
      name: 'MyBinding US Letter three-hole spacing guide',
      url: 'https://www.mybinding.com/collections/3-hole-pre-punched-paper',
    },
  ],
} satisfies Technique
