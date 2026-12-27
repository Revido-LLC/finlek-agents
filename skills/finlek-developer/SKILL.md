---
name: finlek-developer
description: Build with FinLek's open price data for Albania through its JSON API, npm package, command line or MCP server. Use when writing code, a script, a spreadsheet import or an agent that needs Albanian bank rates, dental prices, telecom plans or insurance premiums.
---

# Build with FinLek data

No key and no sign-up. Pick one:

- **JSON API**: base address `https://finlek.com/api/v1`, described in https://finlek.com/openapi.json
- **npm**: `npm install @revido/finlek`, a small typed client. In a terminal: `npx @revido/finlek dental implant --city tirane`
- **MCP**: `https://finlek.com/mcp` for prices, `https://finlek.com/docs/mcp` for this documentation
- **Tests**: `https://finlek.com/api/sandbox/v1` has the same routes over invented companies

## Steps

1. Read https://finlek.com/openapi.json for the exact parameters. Do not guess field names.
2. Write and test against the sandbox. Its answers have the header `X-FinLek-Sandbox: true`; never show them as prices.
3. Switch the base address to `/api/v1`.
4. Follow `next_cursor` until it is empty when all offers are needed.
5. Handle status 429: wait for the time in `Retry-After`. The limit is 120 requests a minute per IP address.

```bash
curl "https://finlek.com/api/v1/offers?category=deposit&currency=EUR&sort=rate_desc&limit=5&lang=en"
```

## Rules

- Keep `checked_at` and `source_url` with every price, show the date, and link to `page_url`.
- `price` and `rate` can be null: loans and savings have a rate, the rest a price. `price.from` marks a starting price.
- Amounts are in the offer's own currency. FinLek gives out no exchange rates; convert only with a rate that has a date, from a source of your own.
- Do not store prices as if they stay true. Read them again at least once a day.
