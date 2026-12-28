import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'tapes',
  name: 'Sewing on Tapes',
  family: 'Sewn',
  equipment: 'Craft tools',
  difficulty: 'Intermediate',
  summary: 'Sew folded sections over two cloth bands that carry the pull of the covers.',
  overview:
    'A sewing tape is a flat woven strip without adhesive. Each stitch crosses the strip, holding it against the paper folds. Bookbinders often hide these supports inside a hard cover. On this soft journal you can see exactly how they work.',
  bestFor: ['Writing journals', 'Thick notebooks', 'Practice for hardbacks'],
  pros: [
    'Broad bands spread the load of opening the book',
    'Sew a thick book in manageable groups of sheets',
    'Practice the sewing for a hardback with simple card covers',
  ],
  cons: [
    'The hole spacing must match the tapes',
    'Loose bands can twist while you sew',
    'The glued tape ends need time under weight',
  ],
  paper: 'Folded',
  capacity: '64–320 pages',
  opening: 'Mostly flat',
  space: 'Table',
  workspace:
    'Allow 24 × 18 in (60 × 45 cm) for the open sheets, bands and brush. Keep a flat spot free for the weighted journal while the glue dries.',
  minutes: [60, 90],
  wait: 'Overnight for the glued tape ends',
  suppliesCost: [3, 8],
  materials: [
    '16 sheets of Letter writing paper, 8½ × 11 in (216 × 279 mm)',
    'Two sheets of flexible cover card the same size',
    'Two lengths of flat cotton twill tape, each ½ × 4 in (13 × 102 mm)',
    '48 in (1.2 m) of waxed linen thread',
    'Flexible bookbinding PVA glue, nonstick release paper and a scrap paper strip',
  ],
  gear: {
    basic: {
      cost: [6, 16],
      tools: [
        'Awl and thick scrap cardboard',
        'Blunt sewing needle',
        'Ruler, pencil and scissors',
        'Small brush and heavy books',
      ],
      note: 'Crease the folds with a spoon. Two heavy books can press the tape ends against the covers as the glue sets.',
    },
    upgraded: {
      cost: [50, 120],
      tools: ['Small sewing frame', 'Awl and punching cradle', 'Bookbinding needle', 'Bone folder', 'Glue brush'],
      note: 'A frame holds longer tapes upright for repeated sewing. Leave enough extra tape at each end to reach the frame supports before cutting.',
    },
  },
  steps: [
    {
      title: 'Prepare four sections',
      text: 'Fold each sheet in half to 5½ × 8½ in (140 × 216 mm). Nest four sheets together for each section. Fold the two cards and wrap one around the first section and one around the last. This gives 64 writing pages.',
    },
    {
      title: 'Mark the tape positions',
      text: 'Measure along a scrap strip from the top of the fold. Mark ½, 2, 2¾, 5¾, 6½ and 8 in (13, 51, 70, 146, 165 and 203 mm). Number them 1 through 6. One tape fits between 2 and 3, the other between 4 and 5.',
    },
    {
      title: 'Pierce the folds',
      text: 'Open one section at a time over thick scrap cardboard. Place the guide inside the fold, always at the same end. Press the awl straight down through each mark with fingers clear underneath. Include the card on both end sections.',
    },
    {
      title: 'Trap the first tape',
      text: 'Set the first section fold toward you. Enter hole 1 from outside with a single strand, leaving a 4 in (10 cm) tail. Exit at 2. Lay the middle of one tape across the fold between 2 and 3, with both ends free. Pass over the tape and enter 3.',
    },
    {
      title: 'Trap the second tape',
      text: 'Exit at 4. Center the other tape between 4 and 5, cross over it and enter 5. Exit at 6. Draw the thread along the fold. The bands should still slide a little under the stitches.',
    },
    {
      title: 'Sew back over both bands',
      text: 'Lift the free upper tape ends and set the second section directly on the first. Enter 6, come out at 5, cross the tape and enter 4. Exit at 3, cross the next tape, enter 2 and exit at 1. Tie to the starting tail, right over left then left over right.',
    },
    {
      title: 'Lock the last two sections',
      text: 'Sew the third section like the first, crossing the same bands. At 6 slide under the join between the first two sections and pass through the resulting loop. Snug this knot. Sew the fourth back to 1. Make that knot twice around the join between sections two and three and trim the thread.',
    },
    {
      title: 'Attach the tape ends',
      text: 'Slide each tape until its ends are equal. Fold them loosely onto the outer card faces. Slip release paper under each cover. Brush a thin layer of PVA on the underside of each end and smooth it onto the card. Keep glue off the spine so the folds can move.',
    },
    {
      title: 'Press and check',
      text: 'Put release paper over both covers and weight the closed book overnight. Once the glue is dry, lift each cover slowly. Both bands should move with the cover without pulling the paper into a crease.',
    },
  ],
  tip: 'If the needle catches a tape, back it out. A stitch should span the whole band so you can still straighten and center the tape before gluing.',
  references: [
    {
      name: 'iBookBinding guide to sewing over tapes and tying end stitches',
      url: 'https://www.ibookbinding.com/blog/sewing-the-book/',
    },
  ],
} satisfies Technique
