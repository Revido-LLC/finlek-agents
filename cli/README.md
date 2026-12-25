# @revido/finlek

Published prices in Albania from the terminal or JavaScript: dentists, home loans, savings, phone and internet, and
insurance. Every price has its company, its source and the date it was checked. This is the official client of
[FinLek](https://finlek.com). It needs no key and has no dependencies.

## In the terminal

```bash
npx @revido/finlek dental implant --city tirane
npx @revido/finlek offers deposit --currency ALL --sort rate_desc --limit 5
npx @revido/finlek ask "5 million lek home loan over 20 years"
npx @revido/finlek rates
```

Add `--json` for the answer of the API as it is, and `--lang` for sq, it, de, fr or nl. `npx @revido/finlek --help` lists
everything. Exit codes: 0 fine, 1 the request failed or was refused, 2 wrong use.

## In JavaScript

```bash
npm install @revido/finlek
```

```js
import { createClient } from '@revido/finlek'

const finlek = createClient({ lang: 'en' })
const { data } = await finlek.dentalPrices({ treatment: 'implant', city: 'tirane' })
for (const { clinic, price, checked_at } of data) console.log(clinic.name, price.amount, price.currency, checked_at)
```

Methods: `categories`, `offers`, `offer`, `providers`, `provider`, `dentalPrices`, `exchangeRates` and `ask`. Lists give
`next_cursor`; pass it back as `cursor` for the next page. A refused request throws `FinLekError` with `status`, `code`
and `hint`. Types are included. Node 20 or newer.

## Good to know

- A price marked `from` is a starting price. `normalised` means that FinLek worked it out for an example case.
- Prices are what companies publish. They are not offers from FinLek, and not financial or medical advice.
- 120 requests a minute for each address. Link to FinLek where you show its data.

[API documentation](https://finlek.com/developers) · [For AI assistants](https://github.com/Revido-LLC/finlek-agents)
