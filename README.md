# Taylor Tracker

A React app that shows the daily open, high, low and close for ES, NQ and YM futures, and labels each day in George Douglas Taylor's three-day cycle: buy day, sell day, short sale day.

Prices come from Yahoo Finance's unofficial feed through `api/prices.js`. They may be delayed, and the feed can change without notice. To switch providers, only that file changes.

## Run it

    npm install
    npm run dev

## Publish it

Push to GitHub, then import the repository at vercel.com/new. Vercel detects Vite and runs `api/prices.js` by itself.

The cycle label is a count, not a signal to trade.
