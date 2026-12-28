import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'slide',
  name: 'Slide Binding',
  family: 'Mechanical',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Slip a reusable plastic spine over a thin stack and slide it off to swap pages.',
  overview:
    'A slide bar, also sold as a slide-on binding spine or report binding bar, grips an unpunched edge by friction. You can assemble a short booklet by hand in minutes. The fit matters because there are no fasteners through the paper.',
  bestFor: ['Draft reports', 'Meeting handouts', 'Changing schedules'],
  pros: [
    'No punch, glue or machine to buy',
    'Pages can return to a loose stack',
    'Reuse the spine after each revision',
  ],
  cons: [
    'A loose bar lets pages slide out',
    'The inner margin stays clamped shut',
    'Repeated handling can dislodge sheets',
  ],
  paper: 'Loose sheets',
  capacity: '10–100 pages',
  opening: 'Limited',
  space: 'Small desk',
  workspace:
    'Allow 26 × 13 in (66 × 33 cm) to lay the spine end to end with the long edge of an A4 sheet. Turn the stack sideways if your desk is shallow.',
  minutes: [2, 5],
  wait: 'None',
  suppliesCost: [1, 3],
  materials: [
    '8 inside sheets of 80 gsm A4 paper, 210 × 297 mm (8¼ × 11¾ in)',
    'Two more sheets of the same weight for a title page and back cover',
    'One OPUS O.SLIDE A4 flat plastic spine, 3 mm size, rated for 10 sheets of 80 gsm paper',
  ],
  gear: {
    basic: {
      cost: [0, 0],
      tools: ['Flat tabletop', 'Two paper clips if the stack shifts'],
      note: 'Precut paper and a spine matching the binding edge are all you need. For Letter paper, buy an 11 in slide bar rated for your sheet count.',
    },
    upgraded: {
      cost: [15, 40],
      tools: ['Paper trimmer with a 12 in (30 cm) cutting length', 'Small binder clips'],
      note: 'A trimmer helps square stacks made from mixed paper sizes. For frequent page turning or a book that travels, consider a punched coil instead.',
    },
  },
  steps: [
    {
      title: 'Count every layer',
      text: 'Include the title sheet and back cover in the total of ten. Leave ½ in (13 mm) blank beside the spine. If you use card or plastic covers, check the bar’s capacity for that thicker stack.',
    },
    {
      title: 'Square the sheets',
      text: 'Put the pages in order, then tap the long binding edge and the bottom against the table. Hold the stack firmly or clip it on the opposite edge.',
    },
    {
      title: 'Start at one corner',
      text: 'Find the rounded entry end of the bar. With its slit facing the paper, ease that end over the top corner of the binding edge. Check that both outside sheets and every inside sheet are between the lips.',
    },
    {
      title: 'Slide along the edge',
      text: 'Keep the stack flat. Slide the bar lengthwise until both ends line up with the paper. If a sheet buckles, back the bar off and realign the stack. Avoid prying the plastic apart.',
    },
    {
      title: 'Check and revise',
      text: 'Remove the clips and gently tug a middle sheet. If it slips, try a tighter bar. To change a page, slide the spine all the way off, replace the sheet and square the stack again.',
    },
  ],
  tip: 'Use the sheet rating on the actual pack. Two brands can call a bar 3 mm and still recommend different stack sizes.',
  references: [
    {
      name: 'OPUS O.SLIDE sizes and sheet capacity (Polish)',
      url: 'https://opus.pl/listwa-wsuwana-o-slide-a4-50-sztuk',
    },
  ],
} satisfies Technique
