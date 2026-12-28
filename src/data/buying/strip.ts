import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'Ask a print shop for a quote per book before buying. Even the least expensive machine here needs a steady stream of finished reports to justify its cost.',
  compatibility:
    'For Letter paper, order 11 in, 11-pin VeloBind hot-knife strips. The 1 in pins in the project fit all three machines. Four-pin reclosable strips use a different punch and fastening method.',
  models: [
    {
      name: 'Tamerica V2000-PRO',
      price: 1299,
      url: 'https://www.mybinding.com/products/tamerica-v2000-pro-hot-knife-velobind-style-binding-machine',
      capability:
        'Punches up to 20 sheets of 20 lb paper by hand. The electric finisher accepts both 1 in and 2 in strips.',
      verdict:
        'The lowest price here also covers thick books. Allow 16 in of clearance for the raised handle and hold it down through the sealing cycle as the Tamerica manual directs.',
    },
    {
      name: 'GBC VeloBind System One',
      price: 2302,
      url: 'https://www.mybinding.com/products/gbc-v800pro-velobind-system-one-binding-machine-9707023',
      capability:
        'Combines a manual punch with an electric finisher. The handle stays down on its own while the machine seals 1 in strips, up to about 250 sheets.',
      verdict:
        'This is the model used in the walkthrough. The smaller 20 × 15 in footprint saves desk space, but the Tamerica handles thicker books for less.',
    },
    {
      name: 'GBC VeloBind System Two',
      price: 3459,
      url: 'https://www.mybinding.com/products/gbc-velobind-system-two-binding-machine-9707030',
      capability:
        'An electric punch handles up to 22 sheets per batch. With 2 in strips the finisher binds up to 500 sheets of 20 lb paper.',
      verdict:
        'A 500-sheet book takes at least 23 punching cycles. The button saves arm strain on repeated long jobs, but a hand punch is enough for occasional short reports.',
    },
  ],
} satisfies BuyingGuide
