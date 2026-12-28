import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'screw-post',
  name: 'Screw Post Binding',
  family: 'Mechanical',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Hold loose sheets between covers with metal posts you can unscrew to swap pages.',
  overview:
    'Each fastener has a hollow barrel and a short screw that fits into it. A crease in the cover acts as a hinge, while a narrow strip of paper stays clamped along the spine.',
  bestFor: ['Photo albums', 'Sample books', 'Design portfolios'],
  pros: [
    'Reorder pages with a screwdriver',
    'Mix thick card with thinner sheets',
    'Reuse the covers and hardware',
  ],
  cons: [
    'The posts take up part of the inner margin',
    'Stiff sheets resist opening flat',
    'A thicker stack may need longer posts',
  ],
  paper: 'Loose sheets',
  capacity: '20–200 pages',
  opening: 'Limited',
  space: 'Small desk',
  workspace:
    'Allow about 18 × 24 in (45 × 60 cm) for two stacks of paper. Keep the small screws in a shallow dish.',
  minutes: [20, 40],
  wait: 'None',
  suppliesCost: [4, 10],
  materials: [
    '40 landscape sheets, 8½ × 5½ in (21.6 × 14 cm)',
    'Two matching pieces of sturdy, flexible card',
    'Two screw posts sized to the finished stack',
    'A scrap of card for a punching template and shims',
  ],
  gear: {
    basic: {
      cost: [5, 15],
      tools: ['Single-hole punch', 'Matching screwdriver', 'Ruler and pencil', 'Metal spoon'],
      note: 'Check that the punch can reach your marks and makes holes just wider than the post barrels.',
    },
    upgraded: {
      cost: [30, 75],
      tools: ['Adjustable heavy-duty punch with paper guide', 'Scoring board', 'Screwdriver set'],
      note: 'A paper guide keeps the hole spacing consistent across batches. A scoring board gives both covers matching hinges.',
    },
  },
  steps: [
    {
      title: 'Size the hardware',
      text: 'Stack both covers around the pages and measure the thickness. Choose a post barrel close to that length, usually about 3⁄16 in (5 mm) for this project. Test the fit on scrap before punching the book.',
    },
    {
      title: 'Crease both covers',
      text: 'Mark a line parallel to the left short edge, 1 in (2.5 cm) in from it. Use a ruler and the rounded edge of a spoon to crease each cover there. Keep text and images clear of this strip.',
    },
    {
      title: 'Make a template',
      text: 'Cut scrap card to match a page. Mark two holes ½ in (13 mm) from the binding edge, one 1 in (2.5 cm) from the top and one the same distance from the bottom. Punch and test a post in each.',
    },
    {
      title: 'Punch small batches',
      text: 'Mark the top of the template so it always faces the same way. Line it up with each cover and each small stack of sheets. Mark and punch through only as many layers as the punch allows.',
    },
    {
      title: 'Assemble the book',
      text: 'Push the barrels up through the back cover. Drop the pages over them in order and add the front cover. Start both screws by hand and tighten gently until the stack feels secure.',
    },
    {
      title: 'Test the fit',
      text: 'Open the front cover at its crease and turn a few pages. If the screws bottom out while the pages still rattle, add punched strips of card under the back cover or switch to shorter barrels.',
    },
  ],
  tip: 'When making a photo album, measure the stack with the photos in place. Add punched spacer strips at the spine to balance the extra thickness at the outer edge.',
} satisfies Technique
