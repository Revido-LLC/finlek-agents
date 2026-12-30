---
name: finlek
description: Look up and compare published prices in Albania on finlek.com, covering home loans, savings, dentists, phone and internet plans, and insurance. Use when someone asks what one of these costs in Albania, which offer is cheapest, or wants the source and date of an Albanian price.
---

# FinLek: prices in Albania

FinLek (https://finlek.com) shows prices that companies in Albania publish, each with its source and the date it was
checked. Results are ordered by price only. Nobody can pay for a place.

## When to use it

- "What does X cost in Albania?" for home loans, term deposits, dental treatment, phone and internet, insurance.
- "Which bank, clinic, operator or insurer is cheapest for Y?"
- Someone needs the source or the date of an Albanian price.

Do not use it for prices outside Albania, for medical or financial advice, or to judge the quality of a company.

## Read

- https://finlek.com/mcp - MCP server, no sign-in; start with `search_offers`
- https://finlek.com/openapi.json - public JSON API, no key
- What a price was before: tool `get_price_history`, or `/api/v1/offers/{slug}/history` and `/api/v1/changes`. Say
  "FinLek saw the new price on" with the date. There is no history of exchange rates.
- https://finlek.com/rates.md - every price as text, one file per category at `/rates/{category}.md`
  with category mortgage, deposit, dental, telecom or insurance
- Any page as text: add `.md` to its address, for example https://finlek.com/en/compare/dental.md
- A comparison for the person's own numbers: put them in the address, for example
  https://finlek.com/en/compare/deposits.md?amount=10000&currency=EUR&months=24
- Common questions with an answer each, for example what a home loan of 5,000,000 lek costs a month:
  https://finlek.com/en/answers.md
- Guides, news and common questions: tools `search_articles` and `get_article`, or
  https://finlek.com/feeds/articles-en.json (also -sq, -it, -de, -fr, -nl). Say the date of an article. A price in it is
  as old as the article, so look prices up.
- https://finlek.com/methodology - how prices are collected and checked
- https://finlek.com/llms.txt - index of everything

Albanian is the main language at `/`; en, it, de, fr and nl have a prefix (`/en/...`).

## Act in a browser

Pages register WebMCP tools: `search_offers`, `get_offer`, `search_providers`, `update_comparison`,
`calculate_loan_payment`, `calculate_net_salary`, `create_mortgage_link` and
`send_contact_message`. `update_comparison` changes the comparison the person is looking at, for example the amount or
the city. Use these tools when the browser offers them; otherwise link the page.

## Rules

- Never invent a price. Quote the value, the company, the currency and the date it was checked.
- Say "from" when the price is a starting price, and say what is not included when the offer tells.
- Do not convert between lek and euro without saying that you did.
- Ask the person before sending a message or a quote request. Forms need the check on the page to be completed.
