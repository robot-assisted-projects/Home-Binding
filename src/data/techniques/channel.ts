import type { Technique } from '../../domain/technique.ts'

export default {
  id: 'channel',
  name: 'Channel Binding',
  family: 'Mechanical',
  equipment: 'Binding machine',
  difficulty: 'Intermediate',
  summary: 'Crimp a metal channel around loose pages and two covers to make a hardback.',
  overview:
    'A manual channel binder squeezes a U-shaped metal spine around the stack. In the OPUS METALBIND system, the covers sit between the metal and the paper, so the pages stay unpunched. A matching de-binding tool can open the channel for revisions.',
  bestFor: ['Family histories', 'Theses', 'Presentation portfolios'],
  pros: [
    'A hard cover without glue or drying time',
    'Original pages stay intact',
    'The press needs no electricity',
  ],
  cons: [
    'The clamped edge limits how far the pages open',
    'The heavy press needs sturdy support',
    'A poor fit can let the middle sheets slip out',
  ],
  paper: 'Loose sheets',
  capacity: '36–370 pages',
  opening: 'Limited',
  space: 'Large table',
  workspace:
    'Clear 36 × 24 in (91 × 61 cm) and leave room for the handle to stand upright. The Atlas 190 weighs about 35 lb (16 kg) and takes up 17 × 13 in (44 × 32 cm). Use a solid table.',
  minutes: [10, 20],
  wait: 'None',
  suppliesCost: [6, 15],
  materials: [
    '40 sheets of 80 gsm A4 paper, 210 × 297 mm (8¼ × 11¾ in)',
    'One pair of OPUS O.HARD COVER Classic A4+ portrait boards, 212 × 304 mm (8⅜ × 12 in)',
    'One OPUS O.CHANNEL Classic spine, 7 mm wide and 304 mm long (about ¼ × 12 in)',
  ],
  gear: {
    basic: {
      cost: [750, 1100],
      tools: ['OPUS Atlas 190 manual channel binding press', 'METALBIND cover guide and channel sizing gauge'],
      note: 'Check local availability of the matching channels and covers before buying. For one thesis or keepsake, a shop with a channel press may be cheaper.',
    },
    upgraded: {
      cost: [1000, 1600],
      tools: ['OPUS Atlas 300 mono press', 'METALBIND guide bars and channel sizing gauge'],
      note: 'The larger press is useful for books over 190 sheets. Fit its magnetic guide and the thick guide bar for this 7 mm channel, following the Atlas 300 diagram.',
    },
  },
  steps: [
    {
      title: 'Size the channel',
      text: 'Use the hard-cover column of the METALBIND chart. A 7 mm channel holds 32–60 sheets of standard paper between two hard covers. Check the fit with the sizing gauge if your paper is thicker.',
    },
    {
      title: 'Set up the press',
      text: 'For the Atlas 190, fit the cover guide with its ruler facing you and sloped edge toward the jaw. Lift the handle upright and move the clamp lever all the way left until it locks. Keep fingers out of the slot.',
    },
    {
      title: 'Seat the metal spine',
      text: 'Set the channel open side up against the right stop with its front against the cover guide. Lower and raise the handle once to hold the empty channel in position.',
    },
    {
      title: 'Align the book',
      text: 'Tap the long binding edge of the 40 sheets even. Sandwich them between the boards, flush at the spine and centered from top to bottom. The boards should extend a little beyond the pages on the other three sides.',
    },
    {
      title: 'Load the stack',
      text: 'With the back cover facing you, lower the binding edge into the channel between its two end stops. Check that both boards and every sheet have reached the bottom along the whole spine.',
    },
    {
      title: 'Crimp the channel',
      text: 'Keep hands above the jaws and press the handle down. You should feel resistance. If the handle moves freely, raise it and press once more. Return it upright and lock the clamp lever to the left before lifting out the book.',
    },
    {
      title: 'Test the grip',
      text: 'Gently tug several middle sheets. If they slip, seat the book in the press again and repeat the crimp. If it still slips, check the channel size and follow the press manual to de-bind and refit it.',
    },
  ],
  tip: 'Look for the word COVER in O.HARD COVER Classic. The similar O.HARD Classic is a C-BIND case with the channel already inside and needs different press inserts.',
  references: [
    {
      name: 'OPUS Atlas 190 manual (PDF)',
      url: 'https://static.opus.pl/public/products/1/1/files/atlas-190-instrukcja-en_pl-16.12.2026-1797513726.pdf',
    },
    {
      name: 'OPUS Atlas 300 mono specifications (Polish)',
      url: 'https://opus.pl/bindownica-kanalowa-opus-atlas-300-mono',
    },
    {
      name: 'OPUS O.CHANNEL Classic sizing (Polish)',
      url: 'https://opus.pl/kanal-oklejany-o-channel-classic-304-mm-a3-poziomo-a4-pionowo-10-sztuk',
    },
  ],
} satisfies Technique
