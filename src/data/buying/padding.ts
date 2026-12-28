import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'Start with flat boards and clamps. A dedicated press becomes useful when you need to keep many pads square at once while the glue dries.',
  compatibility:
    'Measure the full width of the edges you plan to glue side by side. Check the stack height separately. Use flexible padding compound so each sheet releases cleanly.',
  models: [
    {
      name: 'MyBinding 12 in Padding Clamp Press',
      price: 78,
      url: 'https://www.mybinding.com/products/12-padding-clamp-press-with-2oz-bottle-padding-adhesive-and-brush',
      capability:
        'The bolts are 12 in apart. The clamp holds a stack up to 7½ in high and includes a brush and 2 oz of padding adhesive.',
      verdict:
        'A compact choice for a small batch. Two pads with 4¼ in edges fit side by side. You still need to square the paper before tightening the clamp.',
    },
    {
      name: 'Martin Yale J1811',
      price: 283,
      url: 'https://www.mybinding.com/products/martin-yale-j1811-padding-press',
      capability:
        'A metal press holds stacks up to 17¾ in wide and 5¾ in high. There’s room for four 4¼ in pads in a row.',
      verdict:
        'The extra width helps when you glue a wide row in one pass. If you stack narrow pads vertically, the less expensive clamp actually has more height.',
    },
  ],
} satisfies BuyingGuide
