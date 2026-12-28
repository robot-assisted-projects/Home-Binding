import { ezWire34 } from './shared.ts'
import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'For an occasional Letter notebook, a small manual machine does both jobs. Spend more if you often switch paper sizes or need to bind a longer edge.',
  compatibility:
    'Match the ⅜ in wire to a 3-to-1 punch and an adjustable wire closer. Check for 32 complete holes along the Letter edge. A machine advertised with 34 holes can include extra punches for A4.',
  models: [
    {
      name: 'VEVOR STD12B',
      price: 59,
      url: 'https://www.vevor.com/binding-machine-c_10880/vevor-coil-spiral-binding-machine-manual-book-maker-34-holes-letter-size-a4-a5-p_010908838387',
      capability:
        'Punches up to 12 sheets per pull and closes 3-to-1 double-loop wire from 3⁄16 to 9⁄16 in. The listing calls it a coil machine, so check the model number.',
      verdict:
        'Four pulls cover the 40 inside sheets. That’s a reasonable amount of work for a single notebook, with two more pulls for the covers.',
    },
    {
      ...ezWire34,
      capability:
        'Punches up to 20 sheets of 20 lb paper per pull. All 34 pins switch off individually, and three depth settings control how far the holes sit from the edge.',
      verdict:
        'Two pulls cover the 40 inside sheets. The adjustable pins help with a mix of pocket books and full-size planners. Turn off the end pins to avoid clipping a corner on short pages.',
    },
    {
      name: 'Akiles WireMac 3:1',
      price: 426,
      url: 'https://www.mybinding.com/products/akiles-wiremac-3-1-manual-double-loop-wire-binding-machine',
      capability:
        'A 14 in punch with open sides handles long edges and takes up to 20 sheets of 20 lb paper per pull. The built-in closer accepts wire up to 9⁄16 in.',
      verdict:
        'Consider this for wide calendars or landscape sketchbooks. For Letter notebooks the Tamerica takes just as many sheets per pull.',
    },
  ],
} satisfies BuyingGuide
