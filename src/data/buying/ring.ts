import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'Start with pre-punched refills. Choose a punch if you add original printouts, dividers or worksheets. A big lever handles thick batches. A motor helps if pressing down is difficult.',
  compatibility:
    'For US Letter, the three hole centers sit 4¼ in apart. Test a scrap against the actual binder rings. A European two-hole or four-hole punch uses different spacing.',
  models: [
    {
      name: 'Swingline Light Duty 74015',
      price: 17,
      url: 'https://www.mybinding.com/products/swingline-10-sheet-light-duty-hole-punch-74015',
      capability:
        'Set the heads for two or three 9⁄32 in holes. The punch takes up to ten sheets of 20 lb paper per stroke.',
      verdict: 'Four presses take care of 40 sheets. For a few extra pages each week, this is all you need.',
    },
    {
      name: 'CARL HC-340',
      price: 69,
      url: 'https://www.mybinding.com/products/carl-heavy-duty-40-sheet-3-hole-punch',
      capability: 'A large handle and paper guide line up three 9⁄32 in holes in up to 40 sheets at once.',
      verdict:
        'A good fit for a thick stack of handouts. Use smaller batches for heavy paper and card dividers.',
    },
    {
      name: 'Swingline Portable Electric 74515',
      price: 90,
      url: 'https://www.mybinding.com/products/swingline-electric-portable-desktop-3-hole-punch-a7074515',
      capability:
        'This electric punch makes three 9⁄32 in holes through up to 15 sheets. It runs on an adapter or six AA batteries.',
      verdict:
        'The motor does the pressing. Choose it to reduce hand effort, but expect three batches for the same 40 sheets the CARL can punch in one.',
    },
  ],
} satisfies BuyingGuide
