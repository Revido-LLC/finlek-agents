---
name: finlek-internet-mobile
description: Compare mobile plans and home internet in Albania by monthly price, using prices that operators publish on FinLek. Use when someone needs a SIM card, mobile data, a phone plan, fibre or home internet in Albania, as a resident or a visitor.
---

# Mobile plans and home internet in Albania

## Steps

1. Ask whether it is for a phone or for a home. For a phone, ask how many GB a month. For a home, ask the town first, then
   how many people live there and what they do online. Ask for a speed only if they know it.
2. Get the answer for that need with tool `compare_phone_internet` at https://finlek.com/mcp. If you can only open web
   pages, read one of these with the person's own values:
   - https://finlek.com/en/compare/telecom.md?use=mobile&need=20 (GB a month, `need=0` for unlimited)
   - https://finlek.com/en/compare/telecom.md?use=home&city=tirane&people=3&doing=films (`doing` is `browse`, `films` or
     `heavy`; `need=300` instead of both for a speed in Mbps; `city=any` for another town; `tv=1` with television)
   Add `who=student`, `pensioner`, `young`, `child` or `disabled` when the person belongs to that group.
3. `monthly_cost` is the average over 24 months with installation, router and promotion. When `paid_at_once` is set, say
   that sum and for how many months it pays.
4. Show two to four plans with operator, price, what is included, setup cost, contract and the date checked.
   Link the same address without `.md`.

## Rules

- Home internet depends on the address. `sold_there` `ask` means that the operator must confirm it, so say so.
  `office_in_town` lists companies that only have an office there: name them as somebody to ask, never as an answer.
- A plan in `only_for_groups` is only for the group in `audience`. Never offer it as the cheapest for everybody.
- `price_change` says when a price changes. Give the new amount only when it is there; never work one out.
- A price with period `pack` is for one pack. `validity_days` says how long it lasts: a visitor may need one, a resident
  buys it again each time.
- After `full_speed_gb` a plan slows down to `slow_kbps`. Say it when it is there.
- FinLek does not measure real speed or signal. Do not say which network is best.
- For roaming and use abroad, send the person to the operator's page given as the source.
