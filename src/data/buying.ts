import type { BuyingGuide } from '../domain/buying.ts'
import channel from './buying/channel.ts'
import comb from './buying/comb.ts'
import discbound from './buying/discbound.ts'
import padding from './buying/padding.ts'
import ring from './buying/ring.ts'
import saddle from './buying/saddle.ts'
import screwPost from './buying/screw-post.ts'
import snap from './buying/snap.ts'
import spiral from './buying/spiral.ts'
import strip from './buying/strip.ts'
import thermal from './buying/thermal.ts'
import wire from './buying/wire-o.ts'

export const priceReview = 'December 2026'

export const buyingGuides: Partial<Record<string, BuyingGuide>> = {
  channel,
  comb,
  discbound,
  padding,
  ring,
  saddle,
  'screw-post': screwPost,
  snap,
  spiral,
  strip,
  thermal,
  'wire-o': wire,
}
