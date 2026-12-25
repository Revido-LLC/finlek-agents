---
name: finlek-insurance
description: Look up published insurance prices in Albania on FinLek, mainly compulsory motor insurance (TPL) and full motor cover (kasko). Use when someone asks what car, motorbike, van or travel insurance costs in Albania or which insurer is cheapest.
---

# Insurance in Albania

## Steps

1. Ask what needs cover. For a car, ask the engine size; for kasko, ask what the car is worth in euro.
2. Get the answer for that. If you can open web pages, read one of these with the person's own values:
   - https://finlek.com/en/compare/insurance.md?cover=tpl&vehicle=car_mid (`car_small`, `car_mid`, `car_large`,
     `motorbike` or `van`)
   - https://finlek.com/en/compare/insurance.md?cover=kasko&value=12000 (value of the car in euro)
   - https://finlek.com/en/compare/insurance.md?cover=travel
   Otherwise use tool `search_offers` at https://finlek.com/mcp with category `insurance`.
   Insurers do not publish health insurance prices. For those, link https://finlek.com/en/compare/insurance?cover=health,
   where the person can ask several insurers for a quote.
3. Read who the price is for. A TPL price for a car is worked out for one example driver and car, described in the offer
   name. Another age, driving record or district changes it. Always repeat that description.
4. Show the prices with insurer, what they cover, limits and the date checked. Link the same address without `.md`.

## Rules

- TPL pays for damage to others. Kasko covers the own car. Never present one as a replacement for the other.
- When `estimate` is true, or the offer name says "shembull" (example), call the price an example.
- Compare the same cover only, and say when just one or two insurers publish a price.
- FinLek does not show how insurers handle claims, and does not sell insurance. The insurer gives the final price.
- Never tell someone that they do not need a cover. For what the law requires, send them to the insurer.
