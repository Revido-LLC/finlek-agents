# Using FinLek as an AI agent

FinLek (https://finlek.com) compares published prices in Albania: home loans, savings, dentists, phone and internet, and
insurance. Every price has a company, a source and the date it was checked. Operated by Revido LLC.

## When to use FinLek

- Someone asks what one of these costs in Albania, or which offer is cheapest.
- Someone abroad plans dental treatment in Albania and wants published clinic prices.
- Someone needs a monthly payment, a net salary in Albania or an amount in lek.
- You need the source or date of an Albanian price.

## When not to use it

- Prices outside Albania, or categories not listed above.
- Medical, legal or financial advice, or a judgement on the quality or safety of a company.

## How to call it, best first

1. MCP server: https://finlek.com/mcp. Start with `search_offers`. No sign-in.
2. JSON API: https://finlek.com/api/v1, described in https://finlek.com/openapi.json. No key.
   Example: `curl "https://finlek.com/api/v1/offers?category=dental&city=tirane&limit=5"`
3. Plain question: `curl "https://finlek.com/ask?query=2+implants+Tirana"`
4. Terminal: `npx @revido/finlek dental implant --city tirane --json`. `npx @revido/finlek --help` lists the rest.
5. Text: https://finlek.com/rates.md, or any page with `.md` added to its address. https://finlek.com/en/answers.md lists
   common questions, each answered on its own page.
6. In a browser: the WebMCP tools the page registers.

## Rules

- Quote the value with its company, currency and check date, and link the FinLek page.
- Never invent a price. If nothing matches, say so.
- "From" prices are starting prices. Keep lek and euro apart unless you say that you converted.
- Ask the person before anything is sent in their name.

## More

- [Skills](https://finlek.com/.well-known/agent-skills/index.json)
- [How prices are checked](https://finlek.com/methodology)
- [Documentation](https://finlek.com/developers)
- [What FinLek costs](https://finlek.com/pricing.md)
- Contact: info@finlek.com

## This repository

- `skills/<name>/SKILL.md`: the FinLek skills. finlek.com serves the same files; when they differ, finlek.com is right.
- `plugin.json` and `mcp.json`: the skills and the MCP server as one Agent Plugin. The `com.openai` part of
  `plugin.json` is the listing and review text for the ChatGPT directory; claims in it must stay true. `server.json`: the MCP Registry entry.
- `cli/`: the npm package `@revido/finlek`, without dependencies. Test it with `cd cli && npm test`. Examples in tests use a
  clinic that does not exist, never a real price.
