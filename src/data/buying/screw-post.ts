import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'For a single album, a one-hole punch and a card template work well. A lever punch earns its place when you repeat exactly the same hole pattern across many copies.',
  compatibility:
    'Check three measurements on scrap. The barrel has to pass through the hole, the head has to overlap it, and the punch must reach the marks ½ in from the edge. Test the cover separately.',
  models: [
    {
      name: 'Swingline Low Force 74017',
      price: 10,
      url: 'https://www.mybinding.com/products/swingline-low-force-1-hole-punch-74017',
      capability:
        'This hand punch reaches up to 1 in from the edge and cuts one hole through up to 20 sheets of ordinary paper.',
      verdict:
        'Place holes anywhere along the spine, even on an unusually shaped album. You’ll need to line up each hole separately using the template.',
    },
    {
      name: 'Swingline Lever Handle 74350',
      price: 56,
      url: 'https://www.mybinding.com/products/swingline-lever-handle-heavy-duty-hole-punch-74350',
      capability:
        'Adjustable heads punch 9⁄32 in holes through up to 32 sheets in one stroke. Set two heads to match your template and use the guide to repeat the spacing.',
      verdict:
        'Both post holes can line up in a single press. Check that the post heads are wide enough to hold a page with this hole size, and test the depth setting before committing to the design.',
    },
  ],
} satisfies BuyingGuide
