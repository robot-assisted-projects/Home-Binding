import { buyingGuides } from '../src/data/buying.ts'
import { test, expect } from '@playwright/test'
import { catalog } from '../src/data/catalog.ts'

test('read the primer, filter to a family, save a book and check off a step', async ({ page }) => {
  await page.goto('./')
  await page.locator('main').getByRole('link', { name: 'Beginner’s guide' }).click()
  await page.getByRole('link', { name: 'Browse sewn techniques' }).click()
  await expect(page.getByRole('article')).toHaveCount(catalog.filter((t) => t.family === 'Sewn').length)
  await page.getByRole('searchbox').fill('pamphlet')
  await expect(page.getByRole('article')).toHaveCount(1)
  await page.getByRole('button', { name: 'Save Pamphlet Stitch' }).click()
  await page.reload()
  await page.getByRole('link', { name: 'Saved techniques, 1' }).click()
  await page.getByRole('link', { name: 'Pamphlet Stitch' }).click()
  await expect(page.getByRole('heading', { name: 'Pamphlet Stitch' })).toBeVisible()
  await page.getByRole('button', { name: /Fold a 24-page booklet/ }).click()
  await page.reload()
  await expect(page.getByText(/1 of 6 steps complete/)).toBeVisible()
  await page.getByRole('button', { name: 'Reset steps' }).click()
  await expect(page.getByText(/0 of 6 steps complete/)).toBeVisible()
  await page.getByRole('button', { name: 'Remove Pamphlet Stitch from saved' }).click()
  await page.getByRole('link', { name: 'Saved techniques, 0' }).click()
  await expect(page.getByText('Your collection is empty')).toBeVisible()
})

test('compare across families, change selection, clear', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Add Pamphlet Stitch to comparison' }).click()
  await page.getByRole('button', { name: 'Glued', exact: true }).click()
  await page.getByRole('button', { name: 'Add Perfect Binding to comparison' }).click()
  await page.locator('aside').getByRole('link', { name: 'Compare' }).click()
  const table = page.getByRole('table')
  await expect(table.locator('thead a')).toHaveCount(2)
  await expect(table.getByText('12–24 hours to dry')).toBeVisible()
  await page.getByRole('button', { name: 'Add technique' }).click()
  await page.getByRole('button', { name: /Saddle Stitch/ }).click()
  await expect(table.locator('thead a')).toHaveCount(3)
  await expect(table.getByRole('link', { name: 'Models and prices for Saddle Stitch' })).toHaveAttribute(
    'href',
    '#/equipment/saddle',
  )
  await expect(table.getByText('Stapler that opens flat')).toBeVisible()
  await page.getByRole('button', { name: 'Remove Perfect Binding' }).click()
  await expect(table.locator('thead a')).toHaveCount(2)
  await page.getByRole('button', { name: 'Clear all' }).click()
  await expect(table).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Perfect Binding/ })).toBeVisible()
})

test('view modes, budget filters and a recoverable empty result', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'List view' }).click()
  await page.getByRole('button', { name: 'Filters' }).click()
  await page.getByRole('combobox', { name: 'Starter tools', exact: true }).selectOption('5')
  await page.getByRole('button', { name: /Show .* technique/ }).click()
  await expect(page.getByRole('article')).toHaveCount(catalog.filter((t) => t.gear.basic.cost[1] <= 5).length)
  await page.getByRole('searchbox').fill('unmatched')
  await expect(page.getByText('No matching techniques')).toBeVisible()
  await page.getByRole('button', { name: 'Clear search and filters' }).click()
  await expect(page.getByRole('article')).toHaveCount(catalog.length)
  await page.getByRole('button', { name: 'Grid view' }).click()
})

test('each project opens directly with the correct steps and fits the viewport', async ({ page }) => {
  for (const t of catalog) {
    await page.goto('./#/technique/' + t.id)
    await expect(page.getByRole('heading', { level: 1, name: t.name })).toBeVisible()
    await expect(page.locator('ol li')).toHaveCount(t.steps.length)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('compare wire, comb and coil directly without losing a personal selection', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Add Coptic Stitch to comparison' }).click()
  await page.getByRole('link', { name: 'Wire, comb or coil?' }).click()
  await page.reload()
  const table = page.getByRole('table')
  await expect(table.locator('thead a')).toHaveCount(3)
  for (const title of ['Twin-Loop Wire Binding', 'Plastic Comb Binding', 'Spiral Binding']) {
    await expect(table.locator('thead').getByRole('link', { name: new RegExp(title) })).toBeVisible()
    await expect(table.getByRole('link', { name: 'Models and prices for ' + title })).toBeVisible()
  }
  await expect(
    table.getByRole('row', { name: 'Starter equipment Binding machine Binding machine Household tools' }),
  ).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('button', { name: 'Remove Coptic Stitch from comparison' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('link', { name: 'Wire, comb or coil?' }).click()
  await page.getByRole('button', { name: 'Remove Spiral Binding' }).click()
  await expect(table.locator('thead a')).toHaveCount(2)
  await expect(page).toHaveURL(/#\/compare$/)
})

test('find machine bindings by family, starter equipment and budget', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('button', { name: 'Mechanical', exact: true }).click()
  await page.getByRole('button', { name: 'Filters' }).click()
  await page.getByRole('combobox', { name: 'Starter equipment' }).selectOption('Binding machine')
  await page.getByRole('combobox', { name: 'Starter tools' }).selectOption('250')
  await page.getByRole('button', { name: /Show .* techniques/ }).click()
  await expect(page.getByRole('article')).toHaveCount(2)
  await page.getByRole('link', { name: 'Plastic Comb Binding' }).click()
  await expect(page.getByRole('heading', { name: 'Plastic Comb Binding' })).toBeVisible()
  await expect(page.getByText(/19 teeth/)).toBeVisible()
})

test('drill down to machines from one project, estimate cost and return', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByText('VEVOR STD12B')).toHaveCount(0)
  await page.getByRole('button', { name: 'Mechanical', exact: true }).click()
  await page.getByRole('link', { name: 'Twin-Loop Wire Binding' }).click()
  await page.getByRole('link', { name: 'Compare equipment models and prices' }).click()
  await expect(page).toHaveURL(/#\/equipment\/wire-o$/)
  await expect(page.getByRole('heading', { name: 'VEVOR STD12B' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'VEVOR STD12B' })).toBeVisible()
  await expect(page.getByText(/\$160 more/)).toBeVisible()
  const books = page.getByRole('spinbutton', { name: 'Number of books' })
  await books.fill('10')
  await expect(page.getByText('$5.90', { exact: true })).toBeVisible()
  await books.fill('0')
  await expect(page.getByText(/Enter a whole number of books/)).toBeVisible()
  await books.fill('10.5')
  await expect(books).toHaveAttribute('aria-invalid', 'true')
  await page.getByRole('link', { name: 'Technique guide' }).click()
  await expect(page).toHaveURL(/#\/technique\/wire-o$/)
  await page.getByRole('link', { name: 'All techniques' }).click()
  await expect(page.getByRole('button', { name: 'Mechanical', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('open every buying guide from the tools directory and check model links', async ({ page }) => {
  await page.goto('./#/tools')
  for (const [id, guide] of Object.entries(buyingGuides)) {
    if (!guide) throw Error(id)
    await page.locator('main a[href="#/equipment/' + id + '"]').click()
    await expect(page.getByRole('article')).toHaveCount(guide.models.length)
    for (const m of guide.models) {
      await expect(page.getByRole('link', { name: 'Price and specifications for ' + m.name })).toHaveAttribute(
        'href',
        m.url,
      )
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.getByRole('main').getByRole('link', { name: 'Tools & materials' }).click()
  }
})

test('browse paper-only books and compare them with sewn and glued projects', async ({ page }) => {
  await page.goto('./#/guide')
  await page.getByRole('link', { name: 'Browse folded techniques' }).click()
  await expect(page.getByRole('article')).toHaveCount(catalog.filter((t) => t.family === 'Folded').length)
  for (const [family, name] of [
    ['Folded', 'One-Sheet Zine'],
    ['Sewn', 'French Link Stitch'],
    ['Glued', 'Double-Fan Binding'],
  ]) {
    await page.getByRole('button', { name: family, exact: true }).click()
    await page.getByRole('button', { name: 'Add ' + name + ' to comparison' }).click()
  }
  await page.locator('aside').getByRole('link', { name: 'Compare' }).click()
  await expect(page.getByRole('row', { name: 'Family Folded Sewn Glued' })).toBeVisible()
})
