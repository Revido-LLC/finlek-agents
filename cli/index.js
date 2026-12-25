const SITE = 'https://finlek.com'

/** An answer of the API that is not a success. `code` and `hint` come from the API. */
export class FinLekError extends Error {
  constructor(status, problem = {}) {
    super(problem.detail ?? problem.title ?? `FinLek answered ${status}`)
    this.name = 'FinLekError'
    this.status = status
    this.code = problem.code
    this.hint = problem.hint
  }
}

/** A client for the public FinLek API. It needs no key. */
export function createClient({ lang = 'en', site = SITE, fetch = globalThis.fetch } = {}) {
  async function get(path, query = {}) {
    const url = new URL(path, site)
    for (const [name, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) url.searchParams.set(name, String(value))
    }
    const response = await fetch(url, { headers: { accept: 'application/json' } })
    const body = await response.json().catch(() => undefined)
    if (!response.ok) throw new FinLekError(response.status, body)
    return body
  }
  const list = (path) => (query) => get(`/api/v1/${path}`, { lang, ...query })
  const one = (path) => (slug, query) => get(`/api/v1/${path}/${encodeURIComponent(slug)}`, { lang, ...query })

  return {
    categories: list('categories'),
    offers: list('offers'),
    offer: one('offers'),
    providers: list('providers'),
    provider: one('providers'),
    dentalPrices: list('dental-prices'),
    exchangeRates: () => get('/api/v1/exchange-rates'),
    ask: (question, query) => get('/ask', { query: question, lang, ...query }),
  }
}
