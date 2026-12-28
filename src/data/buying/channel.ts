import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'Check the delivered price of matching channels and boards first. For one hardback, a local thesis bindery can spare you the cost and storage space of a 35 lb press.',
  compatibility:
    'Both presses take separate METALBIND covers and channels. For this project, pair A4+ portrait boards with a 304 mm channel. C-BIND covers have a built-in channel and require different inserts.',
  priceNote:
    'OPUS Poland prices include Polish VAT. Converted at 4.1433 PLN per US dollar, before international shipping or import charges.',
  models: [
    {
      name: 'OPUS Atlas 190',
      price: 735,
      url: 'https://opus.pl/bindownica-kanalowa-opus-atlas-190',
      capability:
        'Hand-operated press for binding and reopening channels up to 20 mm wide. Rated for up to 190 sheets of 80 gsm paper, depending on the covers.',
      verdict:
        'Plenty of capacity for the 40-sheet hardback. Its de-binding function lets you correct page order without buying a separate press.',
    },
    {
      name: 'OPUS Atlas 300 mono',
      price: 919,
      url: 'https://opus.pl/bindownica-kanalowa-opus-atlas-300-mono',
      capability:
        'Takes channels up to 32 mm wide and stacks up to 300 sheets of 80 gsm paper. Switch guide bars to accommodate different channel widths.',
      verdict:
        'Spend more if you often exceed 190 sheets. A short portfolio gets the same metal spine on either press, and both require hand pressure.',
    },
  ],
} satisfies BuyingGuide
