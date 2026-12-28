import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'Try a pre-punched set and thread the coil by hand. Buy a punch when you want to bind your own printouts. A powered roller feeds the coil, while an electric punch saves the effort of making the holes.',
  compatibility:
    'Use 4-to-1 plastic coil with these machines. Test the hole spacing against your coil and any pre-punched covers. Even with a roller you still need to cut and turn in both ends.',
  models: [
    {
      name: 'VEVOR S20A',
      price: 121,
      url: 'https://www.vevor.com/binding-machine-c_10880/vevor-coil-spiral-binding-machine-manual-book-maker-with-electric-binding-46-holes-binding-500-sheets-punch-binder-with-100pcs-5-16-coil-binding-spines-for-letter-size-a4-a5-p_010726776751',
      capability:
        'Manually punch up to 20 sheets, then use the powered roller. The bundle includes pliers and 100 coils. VEVOR specifies 42 holes for Letter.',
      verdict:
        'Good value if you punch both pages and covers yourself. Check the pattern first if you plan to mix in 43-hole pre-punched supplies.',
    },
    {
      name: 'Tamerica EZ-Coil 46',
      price: 239,
      url: 'https://www.mybinding.com/products/tamerica-ez-coil-46-manual-4-1-coil-punch-and-bind-machine-w-electric-inserter',
      capability:
        'A manual punch cuts oval holes in up to 15 sheets per stroke. An electric roller feeds the coil. All 46 punch pins switch off individually.',
      verdict:
        'Choose it for oval holes that give the coil room to slip through. The cheaper VEVOR takes more sheets per pull and also has a roller.',
    },
    {
      name: 'Tamerica OfficePro 46Ei',
      price: 929,
      url: 'https://www.mybinding.com/products/tamerica-officepro-46ei-4-1-pitch-electric-coil-binding-machine-with-foot-pedal',
      capability:
        'A button runs the electric punch, rated for 20 sheets of 20 lb paper. A foot pedal controls the coil roller, leaving both hands free to guide the book.',
      verdict:
        'Consider it for repeated production or if pulling a lever is painful. Tamerica recommends batches of 12 to 15 sheets, so the main benefit is less effort per batch.',
    },
  ],
} satisfies BuyingGuide
