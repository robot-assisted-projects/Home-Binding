import type { Range } from './technique.ts'

const dollars = new Intl.NumberFormat('en-US')
export const price = ([low, high]: Range) =>
  '$' + dollars.format(low) + (low === high ? '' : '–' + dollars.format(high))

export function duration([low, high]: Range) {
  if (low >= 60 && low % 30 === 0 && high % 30 === 0) {
    return [low / 60, high / 60].join('–') + ' hr'
  }
  return [low, high].join('–') + ' min'
}
