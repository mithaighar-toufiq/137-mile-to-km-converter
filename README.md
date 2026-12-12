# #137 Mile to KM Converter (Beginner)

Bidirectional distance converter: type in miles, kilometers, meters, yards, or feet and every other field updates live.

## Features
- Live conversion between miles / km / meters / yards / feet (1 mile = 1.609344 km exactly)
- Speed conversion mph <-> km/h with running pace (min per mile and min per km)
- Quick-reference table (including half-marathon 13.1 and marathon 26.2 miles)
- Save conversions to a history list (localStorage, last 20), swap and clear buttons
- Validation: negative or non-numeric input shows an error instead of wrong results

## How to run
Double-click `index.html`. Works offline, no server or internet needed.

## Tech
Single self-contained HTML file, inline CSS and vanilla JavaScript. Data stays in your browser (localStorage).

## Honest limitations
- Uses the international mile; nautical miles are not included.
- Rounding is to 6 decimal places for display.
- History is per-browser and is lost if site data is cleared.

Built by MITHAIGHAR TOUFIQ
