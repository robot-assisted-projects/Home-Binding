import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'comb',
  name: 'Plastic Comb Binding',
  family: 'Mechanical',
  equipment: 'Binding machine',
  difficulty: 'Beginner',
  summary: 'Uncurl a plastic comb, slip pages onto its teeth and let them curl closed again.',
  overview:
    'Also called Cerlox binding, this method uses a flat plastic spine with curved comb teeth. Each tooth curls through a rectangular slot in the paper. A comb opener lets you spread the teeth again to replace a page.',
  bestFor: ['Class workbooks', 'Training manuals', 'Community cookbooks'],
  pros: [
    'Inexpensive spines for making several copies',
    'Replace pages without cutting the spine',
    'Rest an open book flat on the table',
  ],
  cons: [
    'The solid spine gets in the way of folding the book back',
    'Plastic teeth can snag or crack in a bag',
    'Reopening a long comb is easiest with the machine nearby',
  ],
  paper: 'Loose sheets',
  capacity: '20–300 pages',
  opening: 'Flat',
  space: 'Table',
  workspace:
    'Allow 30 × 24 in (75 × 60 cm) for a desktop machine and a stack of paper. Leave room above the punch for vertically loaded sheets and beside it for the opener lever.',
  minutes: [10, 25],
  wait: 'None',
  suppliesCost: [1, 5],
  materials: [
    '40 sheets of 20 lb Letter paper, 8½ × 11 in (21.6 × 28 cm)',
    'Two light card covers of the same size',
    'One 11 in (28 cm) plastic comb with 19 teeth, ⅜ in (9.5 mm) diameter',
    'One scrap Letter sheet',
  ],
  gear: {
    basic: {
      cost: [40, 100],
      tools: ['Manual 19-hole Letter comb punch with built-in comb opener'],
      note: 'Choose a machine that both punches the pages and spreads the curved teeth. A small punch is enough if you work in thin batches.',
    },
    upgraded: {
      cost: [150, 380],
      tools: ['High-capacity comb punch and opener with adjustable edge guide', 'Comb sizing gauge'],
      note: 'A separate opener lever lets you keep the comb open while punching the next batch. Check maximum comb size if you plan to make thick books.',
    },
  },
  steps: [
    {
      title: 'Choose the comb',
      text: 'A ⅜ in (9.5 mm) comb takes about 55 sheets of ordinary copy paper, leaving room for 40 sheets and two light covers. Check the gauge with both covers included if you use thicker stock.',
    },
    {
      title: 'Check the slot pattern',
      text: 'Set the guide to Letter and punch the long side of the scrap sheet. Count 19 complete rectangular slots. If your machine also has a 21-hole A4 setting, check the end slots for partial cuts.',
    },
    {
      title: 'Punch in batches',
      text: 'Square the pages against the guide and punch in batches within the machine’s rating. Punch covers one at a time. Stack the punched edges together to check that all the slots line up.',
    },
    {
      title: 'Spread the teeth',
      text: 'Fit the solid backbone against the machine’s metal rack with the curled teeth pointing toward the opening hooks. Move the opener lever slowly until the tips clear the backbone and you have room for the paper.',
    },
    {
      title: 'Thread the pages',
      text: 'Gather the two covers and pages in reading order. Lower the slots over the tips and slide the stack down the curve. Check the first and last teeth in particular. Every tooth should pass through the whole book.',
    },
    {
      title: 'Release the comb',
      text: 'Return the opener lever gently so the teeth curl back against the spine. Lift the book off the rack and turn the covers. If a tooth missed its slot, put the book back on the opener and realign the pages.',
    },
  ],
  tip: 'Save the first punched sheet as a template. Before printing replacements, lay it over a draft to make sure the slots will miss your text.',
  references: [
    {
      name: '⅜ in plastic comb sizing and sheet capacity',
      url: 'https://www.mybinding.com/products/3-8-black-plastic-binding-combs-100pk',
    },
    {
      name: 'Fellowes Star+ 150 comb binder',
      url: 'https://www.mybinding.com/products/fellowes-star-150-manual-comb-binding-machine-5006501',
    },
  ],
} satisfies Technique
