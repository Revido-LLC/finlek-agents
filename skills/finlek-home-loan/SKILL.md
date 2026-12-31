---
name: finlek-home-loan
description: Compare home loans in Albania by what is really paid, using bank rates published on FinLek. Use when someone asks about mortgages, home loan rates, monthly payments or the total cost of a loan in Albania, in lek or euro.
---

# Home loans in Albania

## Steps

1. Ask for the amount, the currency (ALL or EUR), the number of years, and whether the salary is paid into the bank.
2. Get offers. If you can open web pages, read this address with the person's own values (`salary=1` when the salary is
   paid into the bank). It lists the banks by everything paid until the end:
   https://finlek.com/en/compare/mortgages.md?amount=5000000&currency=ALL&years=20
   Otherwise use tool `compare_home_loans` at https://finlek.com/mcp: it ranks them the same way.
3. Compare the total paid, not the first rate. Most offers have a low fixed rate for one to five years and then an
   index plus a margin, often with a minimum rate.
4. Say the payment at first and how long it lasts, then the later one as an example at today's index. For other sums
   use `calculate_loan_payment`.
5. Link the comparison with the person's own numbers:
   https://finlek.com/en/compare/mortgages?amount=5000000&currency=ALL&years=20
6. For state help (soft loans, rent subsidy), what a bank asks for or how to apply, use `search_articles` with category
   `mortgage`, then `get_article`. Say the date of the article and link the official page it names.

## Rules

- General information, not financial advice. The bank decides the final rate after reading the application.
- Name the bank, the rate, how long it is fixed, what follows and the date checked.
- FinLek shows only banks that publish their rates. Say that other banks exist.
