import type { BuyingGuide } from '../../domain/buying.ts'

export default {
  advice:
    'A basic comb opener and punch will handle this 40-sheet project. For a run of workbooks, compare the number of sheets you can punch per pull. The big number on the box often describes the finished book.',
  compatibility:
    'The project uses a ⅜ in comb with 19 teeth along the 11 in Letter edge. On a machine that also punches 21 slots for A4, set the guide to Letter and check the end slots on scrap.',
  models: [
    {
      name: 'VEVOR STB12A',
      price: 44,
      url: 'https://www.vevor.com/binding-machine-c_10880/vevor-binding-machine-comb-binding-machine-21-holes-binding-450-sheets-book-binder-machine-with-100-pcs-3-8-comb-binding-spines-for-letter-size-a4-a5-p_010218695301',
      capability:
        'Punches up to 12 sheets at once and opens combs from ⅜ to 2 in. The same lever operates the punch and opener.',
      verdict:
        'Good for a first workbook. Punch all the pages before spreading the comb, and allow four pulls for the 40 inside sheets.',
    },
    {
      name: 'Fellowes Star+ 150',
      price: 179,
      url: 'https://www.mybinding.com/products/fellowes-star-150-manual-comb-binding-machine-5006501',
      capability:
        'Paper drops vertically into a 19-slot Letter punch. A built-in gauge helps size the comb for stacks up to 150 sheets of 20 lb paper.',
      verdict:
        'The drop-in guide helps when aligning many batches of Letter handouts. Skip it if you routinely need combs larger than ¾ in.',
    },
    {
      name: 'Fellowes Pulsar+ 300',
      price: 247,
      url: 'https://www.mybinding.com/products/fellowes-pulsar-300-manual-comb-binding-machine-5006801',
      capability:
        'Punches up to 20 sheets per pull and opens 19-tooth combs up to 1½ in. That size holds about 300 sheets of 20 lb paper.',
      verdict:
        'Choose this for repeated batches of manuals. The 40 inside sheets take two pulls. Over ten copies that saves 20 pulls compared with the VEVOR.',
    },
  ],
} satisfies BuyingGuide
