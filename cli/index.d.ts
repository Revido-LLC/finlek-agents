export type Lang = 'sq' | 'en' | 'it' | 'de' | 'fr' | 'nl'
export type Category = 'mortgage' | 'dental' | 'insurance' | 'telecom' | 'deposit'
export type Treatment =
  | 'implant' | 'implant_crown' | 'all_on_4' | 'all_on_6' | 'crown' | 'veneer'
  | 'whitening' | 'root_canal' | 'aligners' | 'filling' | 'cleaning' | 'extraction'

export interface Page<T> { data: T[]; next_cursor: string | null; total: number }
export interface CompanyRef { slug: string; name: string; website: string | null; city: string | null; page_url: string }
/** `from` means a starting price. */
export interface Price {
  amount: number
  currency: 'ALL' | 'EUR'
  from: boolean
  period: 'month' | 'pack' | 'year' | 'trip' | 'tooth' | 'jaw' | 'session' | 'treatment'
}
/** Yearly percentages. */
export interface Rate { percent: number; percent_max: number | null; type: 'fixed' | 'variable' | 'mixed' | null }
export interface Company extends CompanyRef {
  description: string | null
  address: string | null
  categories: Category[]
  offer_count: number
}

export interface Offer {
  slug: string
  category: Category
  name: string
  provider: CompanyRef
  /** Null for loans and savings, which have a rate. */
  price: Price | null
  rate: Rate | null
  currency: string | null
  details: Record<string, unknown>
  /** True when FinLek worked the amount out for an example case. */
  normalised: boolean
  source_url: string | null
  checked_at: string | null
  page_url: string
}

export interface DentalPrice {
  offer_slug: string
  treatment: Treatment
  treatment_name: string
  clinic: CompanyRef
  price: Price
  price_max: number | null
  /** Null when the clinic does not say. */
  includes: string[] | null
  guarantee_years: number | null
  normalised: boolean
  source_url: string | null
  checked_at: string | null
  page_url: string
}

interface Paging { cursor?: string; limit?: number; lang?: Lang }
export interface OfferQuery extends Paging {
  category?: Category
  provider?: string
  city?: string
  currency?: 'ALL' | 'EUR'
  /** Needs `currency`. */
  max_price?: number
  sort?: 'provider_asc' | 'name_asc' | 'price_asc' | 'price_desc' | 'rate_asc' | 'rate_desc' | 'checked_desc'
  q?: string
}

export interface Client {
  categories(query?: { lang?: Lang }): Promise<{
    data: { slug: Category; name: string; offer_count: number; provider_count: number; page_url: string }[]
  }>
  offers(query?: OfferQuery): Promise<Page<Offer>>
  offer(slug: string, query?: { lang?: Lang }): Promise<Offer>
  providers(query?: Paging & { category?: Category; city?: string; q?: string }): Promise<Page<Company>>
  provider(slug: string, query?: { lang?: Lang }): Promise<Company & { offers: Offer[] }>
  dentalPrices(query?: Paging & { treatment?: Treatment; city?: string; provider?: string }): Promise<Page<DentalPrice>>
  exchangeRates(): Promise<{
    base: 'ALL'
    updated_at: string
    rates: { currency: string; units_per_lek: number; lek_per_unit: number }[]
  }>
  /** A question in plain words. Answers with schema.org objects. */
  ask(question: string, query?: { lang?: Lang }): Promise<Record<string, unknown>>
}

export class FinLekError extends Error {
  status: number
  code?: string
  hint?: string
}

export function createClient(options?: { lang?: Lang; site?: string; fetch?: typeof fetch }): Client
