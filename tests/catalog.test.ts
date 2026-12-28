import { test } from 'node:test'
import assert from 'node:assert/strict'
import { catalog } from '../src/data/catalog.ts'
import { families } from '../src/data/learning.ts'
import { comparisonSections } from '../src/domain/comparison.ts'
import { matches, selectByIds } from '../src/domain/discovery.ts'
import { duration, price } from '../src/domain/format.ts'

test('every guide has a unique URL, project, and complete comparison data', () => {
  assert.ok(catalog.length > 0)
  assert.equal(new Set(catalog.map((t) => t.id)).size, catalog.length)
  for (const t of catalog) {
    assert.match(t.id, /^[a-z0-9-]+$/)
    assert.ok(families[t.family])
    assert.ok(t.materials.length && t.steps.length && t.steps.every((step) => step.title && step.text))
    assert.equal(new Set(t.steps.map((step) => step.title)).size, t.steps.length)
    for (const [low, high] of [t.minutes, t.suppliesCost, t.gear.basic.cost, t.gear.upgraded.cost]) {
      assert.ok(low >= 0 && low <= high, t.name)
    }
    for (const { rows } of comparisonSections) {
      for (const row of rows) assert.ok(row.value(t).length, t.id + ' ' + row.label)
    }
  }
})

test('the catalog groups guides by family', () => {
  const order = catalog.map((t) => t.family)
  const groups = order.filter((family, i) => family !== order[i - 1])
  assert.equal(new Set(groups).size, groups.length)
})

test('selection drops stale and duplicate ids without reordering', () => {
  const [a, b] = catalog
  assert.deepEqual(selectByIds(catalog, [b.id, 'missing', b.id, a.id]), [b, a])
})

test('search combines project words, tools, and family', () => {
  const [pamphlet] = selectByIds(catalog, ['pamphlet'])
  assert.ok(matches(pamphlet, { query: 'Zines  SPOON', family: 'Sewn' }))
  assert.ok(!matches(pamphlet, { query: 'spoon', family: 'Mechanical' }))
  assert.ok(!matches(pamphlet, { query: 'spoon nonexistent' }))
})

test('combined filters include upper limits and respect setup, paper, opening and workspace', () => {
  const [pamphlet] = selectByIds(catalog, ['pamphlet'])
  assert.ok(
    matches(pamphlet, {
      budget: 5,
      minutes: 30,
      difficulty: 'Beginner',
      space: 'Small desk',
      paper: 'Folded',
      opening: 'Mostly flat',
    }),
  )
  assert.ok(!matches(pamphlet, { budget: 4 }))
  assert.ok(!matches(pamphlet, { minutes: 29 }))
  assert.ok(!matches(pamphlet, { space: 'Table' }))
  assert.ok(!matches(pamphlet, { paper: 'Loose sheets' }))
  assert.ok(!matches(pamphlet, { opening: 'Flat' }))
})

test('cost and duration units remain consistent', () => {
  assert.equal(price([0, 5]), '$0–5')
  assert.equal(price([0, 0]), '$0')
  assert.equal(duration([15, 30]), '15–30 min')
  assert.equal(duration([90, 180]), '1.5–3 hr')
})

test('equipment filters distinguish machine projects from basic and specialized tools', () => {
  const [wire, comb, disc, coil] = selectByIds(catalog, ['wire-o', 'comb', 'discbound', 'spiral'])
  assert.ok(matches(wire, { family: 'Mechanical', equipment: 'Binding machine', query: 'wire-o' }))
  assert.ok(matches(comb, { equipment: 'Binding machine', query: 'curved plastic' }))
  assert.ok(matches(disc, { equipment: 'Specialty punch' }))
  assert.ok(!matches(coil, { equipment: 'Binding machine' }))
  assert.ok(matches(coil, { equipment: 'Household tools' }))
  assert.equal(price([1900, 2500]), '$1,900–2,500')
})
