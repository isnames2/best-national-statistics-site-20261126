# Meridia National Statistics Office

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/isnames2/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/isnames2/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

The official statistics site of Meridia — a fictional country — built for the make.fun bounty "Best National Statistics Site".

https://make.fun/bounty/best-national-statistics-site-20261126-0539

## What it is

A working national statistics site: home dashboard with key indicators, and sections for population, economy, employment, prices, trade and regions — each reached by a link, with hand-drawn Canvas charts, tables and working controls (year selector, chart-type toggle, region filter, indicator filter). Every figure carries its source and year. All figures are invented for the fictional country of Meridia, built to agree with each other across the ten-year series.

## Run it

```
node serve.ts
```

Then open http://localhost:8080 — no build step, no network request, static files only.

## Hand it in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
