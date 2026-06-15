## Why

The app currently shows only today's conditions for Saint Louis. Users have no sense of what the rest of the week holds, so they can't plan ahead. Open-Meteo already returns multi-day data from the same forecast endpoint, so a 7-day outlook is low-cost to add and meaningfully more useful.

## What Changes

- Fetch a 7-day daily forecast (today through the next 6 days) for the same city, from the same Open-Meteo forecast call already in use.
- Display the forecast as a row/list of 7 day cards below the existing current-conditions card.
- Each day shows: day label (e.g. "Mon"), weather condition, and high/low temperature (°C, rounded).
- Reuse the existing loading and error states — the weekly forecast loads alongside current conditions, not as a separate request lifecycle.

## Capabilities

### New Capabilities

- `weekly-forecast`: Fetching and displaying a 7-day daily outlook (date, condition, high/low temperature) for the fixed city, shown beneath current conditions, sharing the page's loading and error handling.

### Modified Capabilities

<!-- None. The current-weather requirements are unchanged; the daily data is an additive request parameter and a separate UI section. -->

## Impact

- **Code**: `weather.service.ts` (add `daily=` params + a typed `WeeklyForecast`/`DayForecast` shape), `app.ts` (new signal for the weekly data), `app.html` (new forecast section), `app.css` (day-card styling).
- **APIs**: No new endpoint or key — adds `daily=weather_code,temperature_2m_max,temperature_2m_min` and `forecast_days=7` to the existing Open-Meteo forecast request.
- **Dependencies**: None added.
