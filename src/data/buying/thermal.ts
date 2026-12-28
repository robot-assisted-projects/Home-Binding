import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'A heater pays off when you make the same report repeatedly. For a single paperback, a brush, clamps and flexible bookbinding glue cost much less.',
  compatibility:
    'Buy thermal covers with adhesive already in the spine. Match the spine width to the filled stack. The 25-sheet project takes a ⅛ in Fellowes 5222701 cover on either machine.',
  models: [
    {
      name: 'Fellowes Helios 30',
      price: 224,
      url: 'https://www.mybinding.com/products/fellowes-helios-30-thermal-binding-machine-5219301',
      capability:
        'Heats up to 300 sheets of 20 lb paper per batch. Measure the stack with the built-in guide and select the timer setting by hand.',
      verdict:
        'Choose this for short, softcover books. If all your copies have the same thickness, you only need to set the timer once.',
    },
    {
      name: 'Fellowes Helios 60',
      price: 307,
      url: 'https://www.mybinding.com/products/fellowes-helios-60-thermal-binding-machine-5219501',
      capability:
        'Senses the thickness and selects the heating cycle automatically. Holds up to 600 sheets across multiple books.',
      verdict:
        'The extra money buys a wider heating channel and fewer timer adjustments. It helps with batches of different thicknesses. A single thin report still needs the same cooling time.',
    },
  ],
} satisfies BuyingGuide
