---
name: finlek-savings
description: Find what a term deposit in Albania earns, using rates that banks publish on FinLek. Use when someone asks where to put savings in Albania, which bank pays the most interest, or what an amount in lek or euro earns over some months or years.
---

# Savings and term deposits in Albania

## Steps

1. Ask for the amount, the currency (ALL or EUR) and how long the money can stay. Ask if it is new to the bank.
2. Get the answer for those numbers. If you can open web pages, read this address with the person's own values:
   https://finlek.com/en/compare/deposits.md?amount=1000000&currency=ALL&months=12
   It lists the banks by the money earned, before tax. Otherwise use tool `search_offers` at https://finlek.com/mcp
   with category `deposit`, the currency and sort `rate_desc`, and keep only offers that fit.
3. An offer fits when `term_months` is the wanted term and the amount lies between `min_amount` and `max_amount`.
   The highest rate in a list is often for a much longer term or a larger amount.
4. Read `condition`: some rates are only for new money, or for one group of customers. Use `get_offer` for the rest.
5. Show two to four banks with rate, term, money earned before tax, conditions and the date checked. Link the same
   address without `.md`.

## Rules

- Rates are yearly and before tax. Say that tax is taken from the interest and that the bank can tell how much.
- Compare lek with lek and euro with euro. A higher rate in lek is not a better deal for someone who spends euros:
  the exchange rate can move.
- Say what happens to the interest when the money is taken out early, or that the offer does not tell.
- General information, not financial advice. For deposit insurance, see
  https://finlek.com/en/blog/saving-money-albania-high-interest-deposits.md.
