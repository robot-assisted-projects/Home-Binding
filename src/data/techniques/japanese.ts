import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'japanese',
  name: 'Japanese Stab Binding',
  family: 'Sewn',
  equipment: 'Craft tools',
  difficulty: 'Beginner',
  summary: 'Wrap thread around the edge of loose sheets to make a decorative stitched spine.',
  overview:
    'The classic four-hole pattern, yotsume toji, traces a row of small rectangles along the spine. The stitches lock a strip of every page in place, so leave a generous blank margin for the hinge.',
  bestFor: ['Loose prints', 'Photo albums', 'Recipe collections'],
  pros: [
    'Accepts individual sheets in any order',
    'The sewing doubles as decoration',
    'No glue or drying time',
  ],
  cons: [
    'Pages resist lying flat',
    'The binding takes up some of each page',
    'Thick stacks are hard to pierce evenly',
  ],
  paper: 'Loose sheets',
  capacity: '20–80 pages',
  opening: 'Limited',
  space: 'Small desk',
  workspace:
    'Allow 18 × 16 in (45 × 40 cm) for the stack and a thick punching pad. Leave one side clear to pull the thread through.',
  minutes: [30, 60],
  wait: 'None',
  suppliesCost: [2, 6],
  materials: [
    '20 loose sheets, 5 × 7 in (127 × 178 mm)',
    '2 flexible card covers the same size',
    '42 in (107 cm) of strong linen or cotton thread',
  ],
  gear: {
    basic: {
      cost: [5, 12],
      tools: ['Awl', 'Large sewing needle', 'Ruler and pencil', 'Binder clips', 'Scissors', 'Scrap cardboard'],
      note: 'A pushpin works on a few thin sheets at a time. Test that the threaded needle fits the holes before punching the full stack.',
    },
    upgraded: {
      cost: [30, 65],
      tools: ['Screw punch', 'Punching mat', 'Bone folder', 'Bookbinding needle', 'Wide clips'],
      note: 'A screw punch cuts a clean hole through small batches of heavy stock and leaves room for several passes of thread.',
    },
  },
  steps: [
    {
      title: 'Make a hinge',
      text: 'Keep the leftmost 1 in (25 mm) of each page blank. Crease each cover parallel to the left edge at that distance. Stack the 20 sheets between the covers and clip the right edge.',
    },
    {
      title: 'Mark four stations',
      text: 'Make a paper template with a line ½ in (12 mm) from the left edge. Mark four holes along it, ½ in (12 mm) from the top and bottom and evenly spaced between. Number them 1 to 4 from the top.',
    },
    {
      title: 'Punch in batches',
      text: 'Use the template to pierce the covers and a few sheets at a time on thick cardboard. Push down with fingers clear of the point. Realign the stack and clip it again.',
    },
    {
      title: 'Wrap hole 2',
      text: 'Sew from back to front through 2, leaving a 4 in (10 cm) tail on the back. Take the thread around the left edge to the back and pass through 2 again in the same direction.',
    },
    {
      title: 'Turn the top corner',
      text: 'Go down through 1 from the front. Wrap the left edge and pass down through 1 again. Wrap the top edge and pass down through 1 a third time. Come up through 2.',
    },
    {
      title: 'Work toward the bottom',
      text: 'Go down through 3, wrap the left edge and go down through 3 again. Come up through 4. Wrap the left edge and come up through 4, then wrap the bottom edge and come up through 4 once more.',
    },
    {
      title: 'Close the last gap',
      text: 'Go down through 3. On the back, run the thread up to 2 and slip the needle under the wrap there. Tie to the starting tail with a square knot and trim.',
    },
  ],
  tip: 'Keep the front cover facing up as you sew. Every wrap goes back through the same hole in the same direction as the previous pass.',
} satisfies Technique
