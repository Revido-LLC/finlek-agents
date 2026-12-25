#!/usr/bin/env node
import { readFileSync, realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { createClient, FinLekError } from './index.js'

const HELP = `finlek: published prices in Albania, each with its check date

  finlek offers <category>       mortgage, dental, insurance, telecom or deposit
  finlek dental [treatment]      implant, crown, veneer, all_on_4, root_canal ...
  finlek offer <slug>            one offer with its conditions and source
  finlek companies [category]    banks, clinics, operators and insurers
  finlek company <slug>          one company with its offers
  finlek ask "<question>"        for example "2 implants in Tirana"
  finlek rates                   lek against EUR, USD, GBP and CHF
  finlek categories              what can be compared

Options
  --city <name>        --currency ALL|EUR     --max-price <n>  (needs --currency)
  --provider <slug>    --search <words>       --sort price_asc|price_desc|rate_asc|rate_desc|checked_desc
  --limit <n>          --cursor <c>           --lang sq|en|it|de|fr|nl  (default en)
  --json               the answer of the API as it is
  --help, --version

No key needed. Documentation: https://finlek.com/developers`

const OPTIONS = {
  city: { type: 'string' },
  currency: { type: 'string' },
  'max-price': { type: 'string' },
  provider: { type: 'string' },
  search: { type: 'string' },
  sort: { type: 'string' },
  limit: { type: 'string' },
  cursor: { type: 'string' },
  lang: { type: 'string' },
  json: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
  version: { type: 'boolean', short: 'v' },
}

const number = (value) => value.toLocaleString('en', { maximumFractionDigits: 2 })
const short = (text) => (text.length > 60 ? `${text.slice(0, 59)}…` : text)
const day = (date) => date?.slice(0, 10) ?? 'unknown'

export function money(price, max) {
  const amount = max ? `${number(price.amount)}-${number(max)}` : number(price.amount)
  return `${price.from ? 'from ' : ''}${amount} ${price.currency} / ${price.period}`
}

function percent(rate) {
  const upTo = rate.percent_max === null ? '' : `-${rate.percent_max}`
  return `${rate.percent}${upTo}% a year${rate.type ? ` (${rate.type})` : ''}`
}

const cost = (offer) => (offer.price ? money(offer.price) : offer.rate ? percent(offer.rate) : 'no price')

/** Rows as aligned columns. */
export function table(head, rows) {
  const lines = [head, ...rows].map((row) => row.map((cell) => String(cell ?? '')))
  const widths = head.map((_, column) => Math.max(...lines.map((line) => line[column].length)))
  return lines.map((line) => line.map((cell, i) => cell.padEnd(widths[i])).join('  ').trimEnd()).join('\n')
}

const offerTable = (offers) =>
  table(
    ['Company', 'Offer', 'Price', 'Checked', 'Slug'],
    offers.map((offer) => [
      offer.provider.name,
      short(offer.name),
      `${cost(offer)}${offer.normalised ? ' *' : ''}`,
      day(offer.checked_at),
      offer.slug,
    ]),
  )

const NOTE = '\n\n* worked out by FinLek for an example case'

/** A page of results, with how to get the next one. */
function page(result, text, rows = result.data) {
  if (!rows.length) return 'Nothing found.'
  const more = result.next_cursor ? `\n\n${rows.length} of ${result.total}. More: --cursor ${result.next_cursor}` : ''
  return `${text}${rows.some((row) => row.normalised) ? NOTE : ''}${more}`
}

function details(offer) {
  const facts = Object.entries(offer.details).filter(([, value]) => value !== null && String(value) !== '')
  return [
    `${offer.provider.name}: ${offer.name}`,
    `${cost(offer)}${offer.normalised ? ' *' : ''}`,
    ...facts.map(([name, value]) => `${name.replaceAll('_', ' ')}: ${Array.isArray(value) ? value.join(', ') : value}`),
    `checked: ${day(offer.checked_at)}`,
    `source: ${offer.source_url ?? 'unknown'}`,
    `page: ${offer.page_url}`,
  ].join('\n') + (offer.normalised ? NOTE : '')
}

/** Each command: how to call the API, and how to show the answer. */
const COMMANDS = {
  categories: {
    call: (api) => api.categories(),
    show: ({ data }) =>
      table(['Category', 'Name', 'Offers', 'Companies'], data.map((c) => [c.slug, c.name, c.offer_count, c.provider_count])),
  },
  offers: {
    call: (api, category, query) => api.offers({ category, ...query }),
    show: (result) => page(result, offerTable(result.data)),
  },
  offer: { needs: 'a slug', call: (api, slug) => api.offer(slug), show: details },
  companies: {
    call: (api, category, { city, q, limit, cursor }) => api.providers({ category, city, q, limit, cursor }),
    show: (result) =>
      page(
        result,
        table(['Company', 'City', 'Offers', 'Slug'], result.data.map((c) => [c.name, c.city, c.offer_count, c.slug])),
      ),
  },
  company: {
    needs: 'a slug',
    call: (api, slug) => api.provider(slug),
    show: (company) =>
      [company.name, company.address, company.website, company.page_url].filter(Boolean).join('\n') +
      `\n\n${page({ data: company.offers }, offerTable(company.offers))}`,
  },
  dental: {
    call: (api, treatment, { city, provider, limit, cursor }) =>
      api.dentalPrices({ treatment, city, provider, limit, cursor }),
    show: (result) =>
      page(
        result,
        table(
          ['Clinic', 'City', 'Treatment', 'Price', 'Includes', 'Checked'],
          result.data.map((row) => [
            row.clinic.name,
            row.clinic.city,
            row.treatment_name,
            `${money(row.price, row.price_max)}${row.normalised ? ' *' : ''}`,
            row.includes?.join(', ') ?? 'not said',
            day(row.checked_at),
          ]),
        ),
      ),
  },
  rates: {
    call: (api) => api.exchangeRates(),
    show: ({ rates, updated_at }) =>
      `${table(['Currency', 'Lek'], rates.map((r) => [`1 ${r.currency}`, r.lek_per_unit]))}\n\nMarket rate, not a bank rate. Updated ${day(updated_at)}.`,
  },
  ask: {
    needs: 'a question',
    call: (api, question) => api.ask(question),
    show: ({ results }) =>
      results?.length ? results.map((r) => `${r.description}\n  ${r.url}`).join('\n') : 'Nothing found.',
  },
}

/** Runs one command. Returns the exit code: 0 fine, 1 the API said no, 2 wrong use. */
export async function run(args, { out = console.log, err = console.error, fetch } = {}) {
  let parsed
  try {
    parsed = parseArgs({ args, options: OPTIONS, allowPositionals: true })
  } catch (error) {
    err(`${error.message}\nSee finlek --help`)
    return 2
  }
  const { values, positionals } = parsed
  const [name, ...words] = positionals
  if (values.version) {
    out(JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')).version)
    return 0
  }
  if (values.help || !name) {
    out(HELP)
    return 0
  }
  const command = Object.hasOwn(COMMANDS, name) ? COMMANDS[name] : undefined
  const subject = words.join(' ') || undefined
  if (!command || (command.needs && !subject)) {
    err(command ? `finlek ${name} needs ${command.needs}.` : `Unknown command: ${name}`)
    err('See finlek --help')
    return 2
  }
  const { city, currency, provider, sort, limit, cursor, search: q } = values
  const query = { city, currency, provider, sort, limit, cursor, q, max_price: values['max-price'] }
  try {
    const result = await command.call(createClient({ lang: values.lang, fetch }), subject, query)
    out(values.json ? JSON.stringify(result, null, 2) : command.show(result))
    return 0
  } catch (error) {
    if (error instanceof FinLekError) err([error.message, error.hint].filter(Boolean).join('\n'))
    else err(`Could not reach FinLek: ${error.cause?.message ?? error.message}`)
    return 1
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await run(process.argv.slice(2))
}
