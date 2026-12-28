import { ezWire34 } from './shared.ts'
import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'The spine snaps closed by hand. For a one-off book, ask a copy shop to punch the pages and covers for ProClick. Keep a few punched sheets for updates.',
  compatibility:
    'This ProClick spine needs 32 holes at three per inch along the Letter edge. If using a wire punch, check the hole size and alignment with an actual spine before purchasing. Leave the wire closer unused.',
  models: [
    {
      name: 'GBC ProClick P50',
      price: 145,
      url: 'https://www.mybinding.com/products/proclick-p50-32-hole-paper-punch-gbc',
      capability:
        'A portable sliding punch makes 32 round holes in up to six sheets at a time. It takes Letter paper and oversized covers.',
      verdict:
        'A straightforward choice for occasional revisions. The 60 inside sheets take at least ten passes, so allow more time for a batch of books.',
    },
    {
      ...ezWire34,
      capability:
        'This 3-to-1 wire machine punches 4 mm square holes in up to 20 sheets of 20 lb paper. Switch off the extra pins for a 32-hole Letter pattern.',
      verdict:
        'Consider this if you also make wire notebooks and the sample fits your snap spine. Three pulls can punch the 60 inside sheets. For snap binding alone the P50 is simpler.',
    },
  ],
} satisfies BuyingGuide
