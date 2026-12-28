import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'padding',
  name: 'Tear-Off Pad Binding',
  family: 'Glued',
  equipment: 'Household tools',
  difficulty: 'Beginner',
  summary: 'Brush a removable glue along one edge so notes peel away one sheet at a time.',
  overview:
    'Padding compound dries into a flexible strip that grips the top edge of each sheet. A stiff card underneath gives you a surface to write against. Use this method when you want to give a page away and keep the rest of the pad intact.',
  bestFor: ['Shopping lists', 'Memo pads', 'Daily checklists'],
  pros: [
    'Turn clean paper scraps into a useful pad',
    'Write on a flat surface with no spine in the way',
    'Remove a note without leaving a torn edge',
  ],
  cons: [
    'Pages can come loose in a bag',
    'Every sheet needs a flush edge',
    'Regular permanent book glue can make notes hard to remove',
  ],
  paper: 'Loose sheets',
  capacity: '20–100 sheets',
  opening: 'Flat',
  space: 'Small desk',
  workspace:
    'A 12 × 16 in (30 × 40 cm) patch of desk is enough. Protect it with scrap paper and keep the wet edge clear of the surface.',
  minutes: [10, 20],
  wait: 'Allow 1–2 hours or the drying time on the compound label',
  suppliesCost: [1, 3],
  materials: [
    '40 uncoated sheets, 4¼ × 5½ in (108 × 140 mm), or ten Letter sheets cut into quarters',
    'One piece of stiff backing card the same size',
    'Water-based padding compound for tear-off paper pads',
    'Two scraps of nonstick release paper',
  ],
  gear: {
    basic: {
      cost: [0, 6],
      tools: ['Two large binder clips', 'Two stiff scrap cards', 'Small paintbrush', 'Ruler and scissors'],
      note: 'A piece of clean cereal box makes a useful backing. Stiff cards under the clips spread the pressure and help prevent dents.',
    },
    upgraded: {
      cost: [20, 50],
      tools: ['Paper trimmer with a sizing guide', 'Two small spring clamps', 'Flat brush', 'Smooth boards'],
      note: 'A trimmer gives several pads identical edges. Clamps and boards hold a wider pad in line while you brush on the compound.',
    },
  },
  steps: [
    {
      title: 'Prepare 40 notes',
      text: 'If using Letter paper, cut each sheet in half in both directions. Choose a straight factory-cut edge on the short side of each piece for the glued top. Put all writing faces up and the stiff backing underneath.',
    },
    {
      title: 'Align the top edge',
      text: 'Stand the stack on its top edge and tap it lightly on the table. Look across the edge at eye level. Slide any recessed sheets down until all of them, including the backing, touch the table.',
    },
    {
      title: 'Hold it flat',
      text: 'Put release paper and then a stiff scrap card on each outside face, leaving just ⅛ in (3 mm) of the top exposed. Clip both sides close to the top. Set the stack flat with the exposed edge overhanging a thick book.',
    },
    {
      title: 'Brush on the compound',
      text: 'Load the brush lightly. Brush from the center of the top edge out to each corner, catching the backing too. Aim for a thin, even film. Keep the sheets pressed together so the compound stays at the edge.',
    },
    {
      title: 'Dry and peel',
      text: 'Leave the pad clipped for the full drying time on the label. Remove the clips, scrap cards and release paper. Hold the pad down and peel the top sheet from one corner across the glued edge. The next sheet should stay in place.',
    },
  ],
  tip: 'If several notes lift together, try a thinner coat and firmer pressure near the glued edge on the next pad. If loose sheets fall out, check the alignment before brushing.',
  references: [
    {
      name: 'Lineco instructions for Glaze Padding Compound',
      url: 'https://www.lineco.com/glaze-padding-compound.html',
    },
  ],
} satisfies Technique
