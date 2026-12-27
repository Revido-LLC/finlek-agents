---
name: finlek-savings
description: Find what a term deposit in Albania earns, using rates that banks publish on FinLek. Use when someone asks where to put savings in Albania, which bank pays the most interest, or what an amount in lek or euro earns over some months or years.
---

# Savings and term deposits in Albania

## Steps

1. Ask for the amount, the currency (ALL or EUR) and how long the money can stay. Ask if it is new to the bank.
2. Get the answer for those numbers with tool `compare_savings` at https://finlek.com/mcp (`months=0` when the money may
   be needed any day). If you can only open web pages, read this address with the person's own values:
   https://finlek.com/en/compare/deposits.md?amount=1000000&currency=ALL&months=12
   Both list the banks by the interest left after the 15% tax.
3. `match` is `exact` for an answer to the question, `other_product` for what else the bank has and `near_term` for a
   better rate with another term. Never show one of the last two as if it were the first.
4. Read `conditions`: some rates are only for new money, or for one group of customers. Say every one.
5. Show two to four banks with rate, term, money earned after tax, conditions and the date checked. Link the same
   address without `.md`.

## Rules

- Rates are yearly and before tax; the money earned is after it. Say which of the two you quote.
- Compare lek with lek and euro with euro. A higher rate in lek is not a better deal for someone who spends euros:
  the exchange rate can move.
- Say what happens to the interest when the money is taken out early, or that the offer does not tell.
- General information, not financial advice. For deposit insurance, see
  https://finlek.com/en/blog/saving-money-albania-high-interest-deposits.md.
