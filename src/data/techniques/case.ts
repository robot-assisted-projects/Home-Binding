import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'case',
  name: 'Case Binding',
  family: 'Glued',
  equipment: 'Craft tools',
  difficulty: 'Advanced',
  summary: 'Fit a sewn book into a cloth-covered hard case with glued endpapers.',
  overview:
    'The case is the pair of rigid covers joined by a flexible spine. Make it separately while the sewn pages dry, then glue a folded sheet at each end of the book to the inside of each cover. This small hardback uses a flexible cloth spine without a stiff insert.',
  bestFor: ['Keepsake journals', 'Family histories', 'Hardcover sketchbooks'],
  pros: [
    'Rigid covers protect the page corners',
    'Sewing keeps the pages secure through repeated use',
    'Cloth and patterned endpapers are easy to personalize',
  ],
  cons: [
    'Several glue stages need drying time',
    'Misplaced boards can stop the covers from opening',
    'Board and cloth add weight and expense',
  ],
  paper: 'Folded',
  capacity: '64–320 pages',
  opening: 'Mostly flat',
  space: 'Large table',
  workspace:
    'Clear 30 × 48 in (75 × 120 cm) for sewing and covering the boards. Keep a separate clean, flat spot for pressing overnight.',
  minutes: [150, 240],
  wait: 'Allow two days for pressing and drying',
  suppliesCost: [8, 20],
  materials: [
    '24 short-grain Letter sheets, 8½ × 11 in (216 × 279 mm), plus two heavier sheets for endpapers',
    '72 in (1.8 m) of waxed linen thread and two 4 in (10 cm) lengths of ⅜ in (10 mm) cotton tape',
    'Two 2 mm book boards cut to 5⅜ × 8¾ in (137 × 222 mm)',
    'Paper-backed bookcloth, 16 × 11 in (41 × 28 cm)',
    'Flexible bookbinding PVA, waste paper and nonstick release paper',
  ],
  gear: {
    basic: {
      cost: [10, 25],
      tools: [
        'Awl and thick scrap cardboard',
        'Blunt sewing needle',
        'Ruler, pencil and scissors',
        'Spoon and glue brush',
        'Two flat boards and heavy books',
      ],
      note: 'Ask an art shop to cut the cover boards to size. Heavy books on a flat board make a simple press.',
    },
    upgraded: {
      cost: [65, 160],
      tools: [
        'Punching cradle and awl',
        'Bookbinding needle',
        'Bone folder',
        'Glue brush and roller',
        'Book press',
      ],
      note: 'A cradle aligns the holes in each fold. A press holds both covers evenly while the glue dries.',
    },
  },
  steps: [
    {
      title: 'Fold six sections',
      text: 'Fold each sheet to 5½ × 8½ in (14 × 21.6 cm) with the grain running along the fold. Nest groups of four sheets to make six sections, or signatures. Press them under books for an hour.',
    },
    {
      title: 'Punch the sewing holes',
      text: 'Mark a paper template ½ in (13 mm) from both ends. Add two pairs of marks, 2½ and 3 in (64 and 76 mm) from each end. Open each section on thick scrap cardboard and pierce all six marks in the fold, keeping fingers clear.',
    },
    {
      title: 'Sew over the tapes',
      text: 'Center one tape between each pair of holes, crossing the first fold at right angles on the outside. Enter the bottom hole from outside, leaving a 4 in (10 cm) tail. Sew out the next hole, across the tape and back in. Repeat over the second tape and exit at the top.',
    },
    {
      title: 'Link the sections',
      text: 'Stack the next section on top. Enter its top hole and sew back down over the same tapes. Tie the working thread to the tail, right over left and then left over right. Add the third section, sewing back up.',
    },
    {
      title: 'Lock each end',
      text: 'At the top, slide the needle under the short thread joining the previous two sections. Pass it through the loop you just made and snug it down. Sew the remaining sections in alternating directions, making this knot as you finish each section. Knot twice at the finish and trim.',
    },
    {
      title: 'Attach the endpapers',
      text: 'Fold both heavier sheets to match the book. Glue one to the front and one to the back along a narrow ⅛ in (3 mm) strip beside the fold. Glue the tape ends flat onto the outer faces. Brush a thin coat of PVA along the sewn spine and let it dry.',
    },
    {
      title: 'Fit the case',
      text: 'Center the book between the cover boards. Leave ⅛ in (3 mm) of board projecting at the top, bottom and outer edge. Wrap the bookcloth snugly around the closed book, paper side in. Mark both board positions on the backing and lift out the book.',
    },
    {
      title: 'Cover the boards',
      text: 'Lay the cloth face down and glue the boards to their marks. Trim to a ¾ in (2 cm) border. Cut diagonally across each corner, leaving ⅛ in (3 mm) beyond the board tip. Glue and fold in the long edges, tuck the corners, then fold in the sides. Press flat until dry.',
    },
    {
      title: 'Glue the book into its case',
      text: 'Dry-fit the book and check both hinges. Slip waste paper under the outer endpaper, brush glue over its entire outer face, replace the waste sheet with release paper and close the cover onto it. Turn over and repeat. Leave the spine free of glue between the book and cloth.',
    },
    {
      title: 'Press overnight',
      text: 'Smooth the cloth beside each board with the back of a spoon to define the hinges. Press the closed book between flat boards under weight overnight. Remove the release sheets and open each cover gently when dry.',
    },
  ],
  tip: 'Before applying glue, hold the boards in place with the cloth wrapped around them. If the cover tugs on the first page as you open it, move the boards a little farther from the spine.',
} satisfies Technique
