import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'thermal',
  name: 'Thermal Binding',
  family: 'Glued',
  equipment: 'Binding machine',
  difficulty: 'Beginner',
  summary: 'Heat a pre-glued cover to turn loose sheets into a smooth-spined paperback.',
  overview:
    'A thermal binder melts a strip of hot-melt adhesive inside a ready-made cover. The page edges settle into the glue as it cools. This short report uses a clear front, so your first printed sheet becomes the cover design.',
  bestFor: ['Project reports', 'Family recipe collections', 'Presentation booklets'],
  pros: [
    'No holes or sewing',
    'A neat, printable title page shows through the cover',
    'Make the next copy while the first one cools',
  ],
  cons: [
    'Each thickness needs a matching cover',
    'Coated paper can pull away from the glue',
    'The book tends to close on its own',
  ],
  paper: 'Loose sheets',
  capacity: '20–300 pages',
  opening: 'Limited',
  space: 'Table',
  workspace:
    'Allow 32 × 24 in (81 × 61 cm) on a dry, stable table near an outlet. The Helios 30 takes about 21 × 9½ in (53 × 24 cm) before opening the lid and extending the rear cooling rack.',
  minutes: [5, 10],
  wait: 'About 4 minutes to warm up and at least 5 minutes for the book to cool',
  suppliesCost: [3, 6],
  materials: [
    '25 uncoated sheets of 20 lb Letter paper, 8½ × 11 in (216 × 279 mm), including the title page',
    'One ⅛ in (3 mm) Letter thermal presentation cover with glue in the spine, such as Fellowes 5222701 for 16–30 sheets',
  ],
  gear: {
    basic: {
      cost: [200, 300],
      tools: ['Fellowes Helios 30 thermal binding machine with built-in cooling rack'],
      note: 'This is useful for repeat print runs. For a single paperback, hand-glued perfect binding takes longer but saves the cost of a heater.',
    },
    upgraded: {
      cost: [300, 500],
      tools: ['Fellowes Helios 60 thermal binder with automatic thickness sensing and cooling rack'],
      note: 'A wider heating channel lets you bind several copies together. Check the combined thickness against the machine’s limit.',
    },
  },
  steps: [
    {
      title: 'Check the contents',
      text: 'Put the 25 sheets in reading order. Remove every clip and staple. Photocopy any heat-sensitive inserts, such as receipts, and bind the copies.',
    },
    {
      title: 'Fit the cover',
      text: 'Slide the sheets into the cover with the title facing the clear front. Tap the closed spine against a flat surface. Every sheet should touch the glue strip without bowing or slipping sideways.',
    },
    {
      title: 'Warm up the binder',
      text: 'Extend the cooling rack, open the lid and turn on the rear switch. Press Power on the front panel. Wait for the green light and three beeps. Keep your hands away from the heating plate.',
    },
    {
      title: 'Set the cycle',
      text: 'On the Helios 30, check the filled cover against the thickness guide. Select setting 1 for this single booklet up to ¼ in (6 mm) thick. The Helios 60 senses the thickness when you load it.',
    },
    {
      title: 'Heat the spine',
      text: 'Pull back the heat shield using its handle. Lower the booklet spine first until the entire spine rests on the plate. Release the clamp and press Select / OK. Wait for three beeps and the blue light to go out.',
    },
    {
      title: 'Cool before opening',
      text: 'Immediately lift the booklet by its cool edges and stand it spine down in the rack. Switch the machine off and leave it to cool. Let the book cool completely before opening it and checking several pages near the middle.',
    },
  ],
  tip: 'If one page lifts free, check the cover size and tap the edges even. Fellowes allows a second heating cycle to reseat loose sheets. Let the book cool again before testing.',
  references: [
    {
      name: 'Fellowes Helios 30 manual (PDF)',
      url: 'https://manuals.mybinding.com/fellowes-helios-30-bind-1020-manual.pdf',
    },
    {
      name: 'Fellowes Helios 60 manual (PDF)',
      url: 'https://manuals.mybinding.com/fellowes-helios-60-bind-2010-manual.pdf',
    },
    {
      name: 'Fellowes ⅛ in thermal cover specifications',
      url: 'https://www.mybinding.com/products/fellowes-1-8-black-linen-thermal-binding-covers-10pk-5222701',
    },
  ],
} satisfies Technique
