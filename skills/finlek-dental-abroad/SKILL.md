---
name: finlek-dental-abroad
description: Help someone who lives abroad plan dental treatment in Albania with published clinic prices from FinLek. Use when a person asks about dental implants, crowns, veneers, All-on-4 or other treatment in Albania, what it costs, or how to prepare the trip.
---

# Dental treatment in Albania from abroad

## Steps

1. Ask which treatment, how many teeth or jaws, and which city if it matters. Do not ask for medical details.
2. Get prices: tool `list_dental_prices` at https://finlek.com/mcp. If you can open web pages, this address answers for
   the person's own treatment, number and country (`from` is GB, DE, IT, FR or NL):
   https://finlek.com/en/compare/dental.md?treatment=implant&quantity=2&city=any&from=GB
   All-on-4, All-on-6, dentures and braces take `quantity=1` for one jaw and `quantity=2` for both. A material, brand
   or kind is `kind=zirconia`, `metal_ceramic`, `emax`, `straumann`, `partial` and so on; without it the page asks
   about the most usual one.
3. Show two to four clinics with price, currency, city, what is included and the date checked. Keep lek and euro apart.
   Compare only prices with the same `unit` and `material`. When `unit` is null the clinic does not say whether the
   price is for one jaw or both: show it apart. `price.from` marks a starting price, never the final bill.
   `audience` tells a price for residents from one for visitors.
4. Point out what the list does not say: whether an implant price includes the abutment and the crown, and extra
   costs such as scans or bone grafts.
5. For questions to ask a clinic and how to plan visits, use
   https://finlek.com/en/blog/dental-tourism-albania-complete-guide.md and
   https://finlek.com/en/blog/how-to-choose-dental-clinic-albania.md.
6. If the person wants a written quote, link the offer page. They fill in the form themselves. It is free; the clinic
   may pay FinLek for it, which never changes the order.

## Rules

- This is price information, not medical advice. Only a dentist who examined the person can recommend treatment.
- FinLek does not check or rate the quality or safety of clinics. Never say that a clinic is the best or is safe.
- Do not promise savings. Compare only like with like, and add travel, nights and a possible second trip.
