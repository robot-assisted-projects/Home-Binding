import type { Family } from '../domain/technique.ts'

export const families: Record<Family, { method: string; tradeoff: string }> = {
  Sewn: {
    method:
      'Thread passes through holes in the paper. Sew through a fold to open a book wide, or through a stack of loose sheets for a decorative edge.',
    tradeoff:
      'A needle and thread go a long way. Try French link for a decorative exposed spine or sew over cloth tapes to support a thicker journal. Both take practice to keep the thread tension even.',
  },
  Glued: {
    method:
      'Adhesive holds sheets together or attaches a sewn book to its case. A brush and clamps work for many paperbacks. Double-fan binding works glue just between the pages. A thermal binder heats the glue in a ready-made cover.',
    tradeoff:
      'For a permanent book, let flexible glue dry fully before opening it. For notes you want to pull out, use padding compound that releases one sheet at a time.',
  },
  Folded: {
    method:
      'The paper itself holds the book together. One strip can open out in a zigzag. A slit lets a single sheet collapse into pages or lets two sheets lock together.',
    tradeoff:
      'These are quick projects with no drying time. They suit short stories and small sketches. Repeated flexing wears through a crease, and adding pages is difficult.',
  },
  Mechanical: {
    method:
      'A fastener holds the pages. A folded booklet can take staples. Loose sheets can sit on wire loops, combs, discs or rings. Slide bars and metal channels grip the edge without holes.',
    tradeoff:
      'Choose discs or snap spines if you change pages often. Wire makes a compact notebook that folds back. The punch pattern has to match the fastener, so choose the spine before buying a machine.',
  },
}

export const spineExamples = [
  {
    id: 'wire-o',
    title: 'Paired metal loops',
    text: 'Wire-O folds all the way back. A closer squeezes the loops shut. Revisions usually need a new wire.',
  },
  {
    id: 'comb',
    title: 'Curved plastic teeth',
    text: 'A comb has one solid back. Spread the teeth on an opener to replace pages in a workbook.',
  },
  {
    id: 'spiral',
    title: 'One continuous coil',
    text: 'A spiral twists through the stack like a screw. A flexible plastic coil works well in a backpack.',
  },
]

export const tools = [
  [
    'Crease paper',
    'Press the fold with the back of a clean spoon.',
    'A bone folder gives more control over a long crease.',
  ],
  [
    'Make sewing holes',
    'Use a large sewing needle or pushpin on a few sheets over thick scrap cardboard.',
    'A fine awl makes it easier to pierce thicker sections evenly.',
  ],
  [
    'Sew a spine',
    'Use strong cotton thread and a needle with an eye large enough to thread comfortably.',
    'Waxed linen tangles less. A curved needle helps you catch earlier stitches.',
  ],
  [
    'Align and press',
    'Hold the stack with binder clips. Lay a board and heavy books on top to press it flat.',
    'Clamps or a book press apply more even pressure across thick books.',
  ],
  [
    'Cut to size',
    'Start with precut paper and use scissors for light cover stock.',
    'A paper trimmer speeds up repeated cuts. Have heavy boards cut to size at an art shop.',
  ],
  [
    'Apply glue',
    'Spread flexible bookbinding glue with a small clean brush. Protect the table with scrap paper.',
    'A wider brush or roller helps coat large areas before the glue starts drying.',
  ],
  [
    'Punch for a coil',
    'Start with pre-punched supplies or pay a copy shop to punch one stack.',
    'Buy a matching coil punch if you often bind your own paper sizes.',
  ],
]

export const glossary = [
  [
    'Pitch',
    'The spacing of the holes along the binding edge. A 3-to-1 pattern has three holes per inch. The shape, count and margins also need to match your spine.',
  ],
  [
    'Punch capacity',
    'The number of sheets a machine can punch in one stroke. A small punch can handle a thick book in several batches. Punch covers separately.',
  ],
  [
    'Binding capacity',
    'The thickness a spine or machine can hold. Size the actual stack with covers included. A sheet printed on both sides counts as two pages.',
  ],
  [
    'Closer and opener',
    'A wire closer compresses open metal loops into rings. A comb opener spreads curved plastic teeth to load or remove pages. Machines may include one of these tools alongside a punch.',
  ],
  ['Signature', 'One group of folded sheets nested together. A single signature can be a complete booklet.'],
  ['Spine', 'The bound edge of a book. The opposite edge where you turn the pages is the fore edge.'],
  [
    'Grain',
    'The direction most paper fibers run. Gently bend a sheet both ways without creasing it. The easier fold usually runs with the grain. Align that fold with the spine.',
  ],
  ['Text block', 'All the pages assembled as a unit before the cover goes on.'],
  ['Endpapers', 'Folded sheets at the front and back of a hardback that attach the text block to the covers.'],
  [
    'PVA',
    'Polyvinyl acetate, a common white adhesive. Choose flexible, acid-free bookbinding PVA for a spine that needs to bend.',
  ],
  [
    'Release paper',
    'A nonstick sheet that keeps wet glue off the other pages. Silicone-coated baking parchment works for many small projects.',
  ],
]
