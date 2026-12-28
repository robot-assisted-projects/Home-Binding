import type { Technique } from '../domain/technique.ts'
import pamphlet from './techniques/pamphlet.ts'
import japanese from './techniques/japanese.ts'
import coptic from './techniques/coptic.ts'
import perfect from './techniques/perfect.ts'
import longStitch from './techniques/long-stitch.ts'
import saddle from './techniques/saddle.ts'
import caseBinding from './techniques/case.ts'
import spiral from './techniques/spiral.ts'
import screwPost from './techniques/screw-post.ts'
import wire from './techniques/wire-o.ts'
import comb from './techniques/comb.ts'
import discs from './techniques/discbound.ts'
import snap from './techniques/snap.ts'
import ring from './techniques/ring.ts'
import thermal from './techniques/thermal.ts'
import strip from './techniques/strip.ts'
import channel from './techniques/channel.ts'
import slide from './techniques/slide.ts'
import frenchLink from './techniques/french-link.ts'
import tapes from './techniques/tapes.ts'
import doubleFan from './techniques/double-fan.ts'
import padding from './techniques/padding.ts'
import accordion from './techniques/accordion.ts'
import zine from './techniques/zine.ts'
import slot from './techniques/slot.ts'

export const catalog: readonly Technique[] = [
  pamphlet,
  japanese,
  coptic,
  longStitch,
  frenchLink,
  tapes,
  perfect,
  caseBinding,
  thermal,
  doubleFan,
  padding,
  accordion,
  zine,
  slot,
  wire,
  comb,
  spiral,
  discs,
  snap,
  ring,
  screwPost,
  saddle,
  slide,
  strip,
  channel,
]
