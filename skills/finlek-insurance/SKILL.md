---
name: finlek-insurance
description: Look up published insurance prices in Albania on FinLek, mainly compulsory motor insurance (TPL) for a person's own car, the Green Card, border insurance for foreign cars and full motor cover (kasko), and compare travel, health, accident, life and home insurance by price and cover. Use when someone asks what insurance costs or covers in Albania, needs a policy for a Schengen visa, or asks which insurer is cheapest.
---

# Insurance in Albania

## Steps

1. Ask what needs cover. For compulsory insurance (TPL) of a car, ask the engine size, the year of the car, who owns it and
   whether there were claims in the last three years. For the Green Card (driving abroad) and border insurance (a car with
   foreign plates in Albania), ask the vehicle and for how many days. For kasko, ask what the car is worth in euro.
2. Get the answer for that, with tool `price_vehicle_insurance` at https://finlek.com/mcp or on one of these pages:
   - https://finlek.com/en/compare/insurance.md?cover=tpl&vehicle=car&engine=1598&year=2015 (`engine` in cm³, 0 for an
     electric car; add `owner=company`, `county=berat_diber_kukes`, `driver=under22` or `new_licence`, `claims=1` or `2`)
   - https://finlek.com/en/compare/insurance.md?cover=tpl&vehicle=van&size=van_5_8 (also `motorbike`, `truck`, `bus`,
     `trailer`, `agricultural`, `fire_engine`)
   - https://finlek.com/en/compare/insurance.md?cover=green_card&vehicle=car&days=30
   - https://finlek.com/en/compare/insurance.md?cover=border&vehicle=car&days=15
   - https://finlek.com/en/compare/insurance.md?cover=kasko&value=12000 (value of the car in euro)
3. For a person or a home, ask who it is for, their age and how long the trip is. Use tool `compare_personal_insurance` or:
   - https://finlek.com/en/compare/insurance.md?cover=travel&days=15&age=35 (`visa=1` for a Schengen visa,
     `who=student_abroad` for studies abroad)
   - https://finlek.com/en/compare/insurance.md?cover=health&age=35 (`who=women`, `foreign_visitor` or `foreign_resident`)
   - https://finlek.com/en/compare/insurance.md?cover=accident&who=pupil (or `student`, `athlete`; without `who` give `age`)
   - https://finlek.com/en/compare/insurance.md?cover=life&age=35 (`who=home_loan`) and `?cover=home`
   Most of these policies have no public price. They are listed apart, by what they cover.
4. Say what was assumed. Whatever the person did not tell stays at a private 1.6 car of 2013, an experienced driver, no
   claims, and not registered in Berat, Dibër or Kukës.
5. Show the prices with insurer, what they cover, limits and the date checked. Link the same address without `.md`.

## Rules

- TPL pays for damage to others. Kasko covers the own car. Never present one as a replacement for the other.
- When `estimate` is true, say that the insurer calls the price an estimate. When `amount_low` is set, the insurer
  publishes two rules: give both prices and say that it has to be asked.
- `search_offers` shows a car price for one example driver (`price_for` is `example_driver`). Never quote it as the price
  of the person's own car.
- SIGAL, Eurosig and Ansig sell TPL for cars too, but their way to the price is not proven, so they are not listed.
- Never guess a price for a policy without one, and never call it free or cheap: link the insurer's page.
- A policy that states 30,000 euro of medical cover meets one condition of a Schengen visa. The consulate decides; do not
  promise a visa. Over 65 many travel policies pay far less: always give the limit for the person's age.
- Compare the same cover only, and say when just one or two insurers publish a price.
- FinLek does not show how insurers handle claims, and does not sell insurance. The insurer gives the final price.
- Never tell someone that they do not need a cover. For what the law requires, send them to the insurer.
