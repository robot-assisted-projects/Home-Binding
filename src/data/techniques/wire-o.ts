import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'wire-o',
  name: 'Twin-Loop Wire Binding',
  family: 'Mechanical',
  equipment: 'Binding machine',
  difficulty: 'Intermediate',
  summary: 'Close paired metal loops around punched pages for a notebook that folds right back.',
  overview:
    'You’ll see this sold as Wire-O, double loop or twin wire. A spiral winds through the pages one hole at a time. Here the whole stack slips onto a row of open wire loops, then a machine squeezes them shut together.',
  bestFor: ['Desk calendars', 'Sketchbooks', 'Presentation books'],
  pros: [
    'Turn the cover a full 360 degrees',
    'Keep facing pages level with each other',
    'Hide the wire seam inside the back cover',
  ],
  cons: [
    'A crushed wire can catch turning pages',
    'Changing pages usually means fitting a fresh wire',
    'The punch and closer take up table space',
  ],
  paper: 'Loose sheets',
  capacity: '20–220 pages',
  opening: 'Flat',
  space: 'Table',
  workspace:
    'Allow 30 × 24 in (75 × 60 cm) on a sturdy table for the machine and a Letter stack. Check that the handle can swing its full arc beneath any shelf.',
  minutes: [15, 30],
  wait: 'None',
  suppliesCost: [2, 6],
  materials: [
    '40 sheets of 20 lb Letter paper, 8½ × 11 in (21.6 × 28 cm)',
    'Two light card covers of the same size',
    'One ⅜ in (9.5 mm) twin-loop wire, 32 loops, 3-to-1 pitch',
    'One Letter sheet for a test punch',
  ],
  gear: {
    basic: {
      cost: [100, 230],
      tools: ['Manual 3-to-1 wire binding machine with a punch and adjustable wire closer'],
      note: 'Look for a Letter setting that punches 32 holes and a closer that accepts ⅜ in wire. A machine that only punches leaves the loops open.',
    },
    upgraded: {
      cost: [330, 480],
      tools: ['Heavy-duty 3-to-1 punch and closer with selectable punch pins', 'Wire hanger'],
      note: 'Switch individual pins off for shorter books. A hanger supports the open loops while you load several batches of pages.',
    },
  },
  steps: [
    {
      title: 'Match the wire and punch',
      text: 'Choose 3-to-1 pitch, meaning three holes per inch. A 2-to-1 wire has wider spacing and will miss the holes. Check the size chart against the stack including covers before setting the closer.',
    },
    {
      title: 'Test the long edge',
      text: 'Set the side guide to US Letter. Punch scrap along the 11 in (28 cm) edge. Count 32 complete holes and lay the open wire over them. Adjust the guide or switch off extra pins if a hole clips either end.',
    },
    {
      title: 'Punch the pages',
      text: 'Tap each batch square and seat it fully against the same guide. Stay within the punch rating for your paper weight. Punch each cover separately and check the holes against the test sheet.',
    },
    {
      title: 'Hide the join',
      text: 'Stack the book in reading order, front cover facing up. Lift the back cover from underneath and lay it on top without turning it over. The outside faces of the covers should touch.',
    },
    {
      title: 'Load the loops',
      text: 'Hold the open wire with its narrow double prongs pointing up, using the hanger if available. Lower the stack onto the prongs. Check that each prong comes through its own hole in both covers.',
    },
    {
      title: 'Close the wire',
      text: 'Set the closer to ⅜ in (9.5 mm). Seat the entire wire evenly in the closing channel as shown on your machine. Keep fingers clear and lower the handle slowly until the tips meet the opposite side without crossing.',
    },
    {
      title: 'Check the seam',
      text: 'Swing the back cover around to the rear. The join now sits inside it. Turn a few pages at each end. A gap can release a sheet, while flattened loops can stop it turning.',
    },
  ],
  tip: 'If you’re unsure about the closer setting, try a spare wire first. You can close a small gap with another light press, but a crushed loop usually needs replacing.',
  references: [
    {
      name: 'GBC ⅜ in, 3-to-1 twin-loop wire specifications',
      url: 'https://www.mybinding.com/products/gbc-premium-bronze-3-8-3-1-twin-loop-wire-9774024',
    },
    {
      name: 'Tamerica EZ-Wire 34 punch and closer',
      url: 'https://www.mybinding.com/products/tamerica-ez-wire-34-manual-3-1-wire-punch-and-bind-machine',
    },
  ],
} satisfies Technique
