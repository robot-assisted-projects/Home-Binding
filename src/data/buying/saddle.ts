import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'For one small booklet, try an opening stapler and an eraser. For a stack of copies, a long arm reaches the fold and bends the staple legs in one press.',
  compatibility:
    'Measure from the edge of the unfolded sheet to the center crease. This is the reach you need. The project needs 4¼ in. Letter folded in half needs 5½ in. Match the staple legs to the stack and the stapler.',
  models: [
    {
      name: 'Novus B15',
      price: 36,
      url: 'https://www.mybinding.com/products/novus-b15-25-sheet-long-arm-stapler',
      capability:
        'A 9¾ in reach gets to the middle of an 11 × 17 in sheet. The B15 uses 24/6 staples and handles up to 25 sheets.',
      verdict: 'Enough for most home zines. This project only puts six sheets and a cover under the stapler.',
    },
    {
      name: 'Novus B17',
      price: 78,
      url: 'https://www.mybinding.com/products/novus-b17-long-arm-professional-stapler',
      capability: 'Reaches 11¾ in and staples up to 40 sheets. It accepts both 24/6 and longer 24/8 staples.',
      verdict:
        'Useful for oversized spreads or heavier covers. Fold a dummy copy before buying for thickness alone. Bulky booklets spring open and their inner pages stick out.',
    },
    {
      name: 'Staplex HD-101S',
      price: 246,
      url: 'https://www.mybinding.com/products/staplex-hd-101s-manual-heavy-capacity-saddle-flat-stapler',
      capability:
        'A raised saddle supports the open booklet along its fold. It also staples flat stacks and takes up to 50 sheets of 20 lb paper with the longest compatible HO staples.',
      verdict:
        'Consider it when you make the same booklet over and over. The saddle helps center every fold with less realignment. Budget for Staplex HO staples.',
    },
  ],
} satisfies BuyingGuide
