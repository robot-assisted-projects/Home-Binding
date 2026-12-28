import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'If you use ready-made refills, buy discs and covers first. A punch earns its place when you want to add your own printouts, sketches or planner inserts.',
  compatibility:
    'These punches use the Circa pattern with 11 slots for US Letter. If you own another brand of discs, test a punched sheet for an easy turn and a secure grip. Stick to paper for the covers.',
  models: [
    {
      name: 'Levenger Circa 1-2-3 Portable Punch',
      price: 21,
      url: 'https://www.levenger.com/products/circa-1-2-3-portable-punch',
      capability:
        'Punches one sheet at a time. Its levers lock down for carrying and the guides include Junior and Letter sizes.',
      verdict:
        'Handy for adding a page during class. For the full notebook you’ll feed all 42 sheets through individually, including the covers.',
    },
    {
      name: 'Levenger Circa Universal Desk Punch',
      price: 55,
      url: 'https://www.levenger.com/products/circa-universal-desk-punch',
      capability:
        'A metal desktop punch handles up to six sheets together. Use smaller batches with heavy paper.',
      verdict:
        'A practical choice for regular refills. At full capacity you can punch the whole 42-sheet notebook in seven batches.',
    },
    {
      name: 'Levenger Circa Leverage Punch',
      price: 90,
      url: 'https://www.levenger.com/products/circa-leverage-punch',
      capability:
        'A long lever punches up to 15 sheets of standard copy paper at a time. It handles paper only.',
      verdict:
        'Worth the upgrade from the desk punch if you regularly make entire planners. For a few new pages each week, the smaller punch does the same job.',
    },
  ],
} satisfies BuyingGuide
