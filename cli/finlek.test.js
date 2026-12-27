import assert from 'node:assert/strict'
import { test } from 'node:test'
import { run } from './cli.js'
import { createClient, FinLekError } from './index.js'

const CLINIC = { slug: 'example-clinic', name: 'Example Clinic', website: null, city: 'Tiranë', page_url: 'https://finlek.com/x' }
const OFFER = {
  slug: 'example-crown', category: 'dental', name: 'Example crown', provider: CLINIC,
  price: { amount: 1234.5, currency: 'EUR', from: true, period: 'tooth' }, rate: null, currency: 'EUR',
  details: { guarantee_years: 5, brand: null, languages: [] }, normalised: true,
  source_url: 'https://clinic.example', checked_at: '2026-12-01T00:00:00.000Z', page_url: 'https://finlek.com/y',
}

/** A stand-in for the API that remembers what was asked. */
function api(body, status = 200) {
  const asked = []
  const fetch = async (url) => (asked.push(new URL(url)), Response.json(body, { status }))
  return { asked, fetch }
}
async function cli(args, fetch) {
  const lines = { out: [], err: [] }
  const code = await run(args, { fetch, out: (t) => lines.out.push(t), err: (t) => lines.err.push(t) })
  return { code, out: lines.out.join('\n'), err: lines.err.join('\n') }
}

test('the client sends the language and only the filters that are set', async () => {
  const { asked, fetch } = api({ data: [] })
  await createClient({ fetch }).offers({ category: 'dental', city: undefined, max_price: 500 })
  assert.equal(asked[0].href, 'https://finlek.com/api/v1/offers?lang=en&category=dental&max_price=500')
})

test('the client escapes slugs and can be pointed at another site', async () => {
  const { asked, fetch } = api({})
  await createClient({ fetch, lang: 'de', site: 'http://localhost:1' }).offer('a/b')
  assert.equal(asked[0].href, 'http://localhost:1/api/v1/offers/a%2Fb?lang=de')
})

test('an error of the API keeps its code and hint', async () => {
  const { fetch } = api({ detail: 'No such offer.', code: 'not_found', hint: 'Take the slug from a list.' }, 404)
  await assert.rejects(createClient({ fetch }).offer('x'), (error) => {
    assert.ok(error instanceof FinLekError)
    assert.deepEqual([error.status, error.code, error.message], [404, 'not_found', 'No such offer.'])
    return true
  })
})

test('offers shows price, check date, example cases and the next page', async () => {
  const { asked, fetch } = api({ data: [OFFER], next_cursor: 'abc', total: 9 })
  const { code, out } = await cli(['offers', 'dental', '--max-price', '2000', '--currency', 'EUR', '--search', 'crown'], fetch)
  assert.equal(code, 0)
  assert.match(out, /from 1,234\.5 EUR \/ tooth \*\s+2026-12-01/)
  assert.match(out, /worked out by FinLek/)
  assert.match(out, /1 of 9\. More: --cursor abc/)
  assert.equal(asked[0].search, '?lang=en&category=dental&currency=EUR&q=crown&max_price=2000')
})

test('offer shows the conditions that are known, and the source', async () => {
  const { out } = await cli(['offer', 'example-crown'], api(OFFER).fetch)
  assert.match(out, /guarantee years: 5/)
  assert.match(out, /source: https:\/\/clinic\.example/)
  assert.doesNotMatch(out, /brand|languages/)
})

test('a clinic that does not say what is included is shown as such', async () => {
  const row = { ...OFFER, clinic: CLINIC, treatment_name: 'crown', price_max: 2000, includes: null }
  const { out } = await cli(['dental', 'crown'], api({ data: [row], next_cursor: null, total: 1 }).fetch)
  assert.match(out, /from 1,234\.5-2,000 EUR/)
  assert.match(out, /not said/)
})

test('--json prints the answer as it is', async () => {
  const { out } = await cli(['offer', 'example-crown', '--json'], api(OFFER).fetch)
  assert.deepEqual(JSON.parse(out), OFFER)
})

test('exit codes tell wrong use (2) from a refused or failed request (1)', async () => {
  const none = async () => assert.fail('no request expected')
  assert.equal((await cli(['nope'], none)).code, 2)
  assert.equal((await cli(['toString'], none)).code, 2)
  assert.equal((await cli(['offer'], none)).code, 2)
  assert.equal((await cli(['offers', '--nope'], none)).code, 2)
  assert.equal((await cli(['categories'], api({ detail: 'Too many requests.' }, 429).fetch)).code, 1)
  const down = await cli(['categories'], async () => { throw new TypeError('fetch failed') })
  assert.deepEqual([down.code, down.err], [1, 'Could not reach FinLek: fetch failed'])
})

test('help and version need no network', async () => {
  assert.match((await cli([])).out, /finlek offers <category>/)
  assert.match((await cli(['--version'])).out, /^\d+\.\d+\.\d+$/)
})
