import type { Family } from '../domain/technique.ts'

export const families: Record<Family, { method: string; tradeoff: string }> = {
  Sewn: {
    method:
      'Thread passes through holes in the paper. Sew through a fold to open a book wide, or through a stack of loose sheets for a decorative edge.',
    tradeoff:
      'A needle and thread go a long way. Sewing several sections takes practice, especially if you want the thread tension even.',
  },
  Glued: {
    method:
      'Flexible glue holds a stack of sheets together or attaches a sewn book to its hard covers. A paperback and a cloth hardback look different, but both need time under pressure.',
    tradeoff:
      'You get a neat spine and plenty of room for pages. Leave space for drying and expect a glued paperback to resist opening flat.',
  },
  Mechanical: {
    method:
      'Staples, coils or removable metal posts hold the pages. Staples work through a fold. Coils and posts pass through holes along the edge of a stack.',
    tradeoff:
      'You can use the book immediately. Coils need a matching hole pattern, and posts take up space in the margin.',
  },
}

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
