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

export const catalog: readonly Technique[] = [
  pamphlet,
  japanese,
  coptic,
  longStitch,
  perfect,
  caseBinding,
  saddle,
  spiral,
  screwPost,
]
