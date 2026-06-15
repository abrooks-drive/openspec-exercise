## Context

The app loads current conditions for a fixed city via `WeatherService.getCurrentWeather()`, which chains two Open-Meteo calls: geocoding (city → coordinates) then forecast (`current=...`). `App` subscribes once in `ngOnInit` and drives three signals — `weather`, `loading`, `error`. The weekly outlook comes from the **same forecast endpoint** using `daily=...` parameters, so no new endpoint, key, or geocoding call is required.

## Goals / Non-Goals

**Goals:**
- Show a 7-day daily outlook (today + next 6 days) below current conditions.
- Reuse the existing single load lifecycle (one loading state, one error state).
- Keep the typed-service / dumb-component split: the service returns ready-to-render objects.

**Non-Goals:**
- City selection, geolocation, or hourly data (the city stays hardcoded).
- A separate loading/error lifecycle for the forecast.
- Caching, retries, or unit toggles (°F, mph).

## Decisions

- **Fetch current + daily in one forecast request.** Open-Meteo accepts `current=` and `daily=` together. Add `&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7` to the existing URL and return both shapes from one call.
  - *Alternative rejected:* a separate `getWeeklyForecast()` method with its own geocoding + forecast calls. Cleaner separation, but doubles network calls and forces a second loading/error lifecycle for no user benefit.
- **Service returns a typed `DayForecast[]`.** The service maps the parallel Open-Meteo arrays (`time[]`, `temperature_2m_max[]`, etc.) into an array of objects `{ date, condition, high, low }`, reusing the existing `wmoDescription()` mapper. The component never touches raw API arrays.
- **Day label formatting lives in the template/component**, derived from the ISO `date` string, so the service stays presentation-agnostic.

## Risks / Trade-offs

- [Combined response shape grows more complex] → Wrap both pieces in one typed result (e.g. `{ current, week }`) so the component still receives one clean object.
- [Open-Meteo daily arrays are positional/parallel] → Map by index in the service and cover the mapping with a unit test using a fixture response.
- [Today's max/min may differ from the live `current` temperature] → Acceptable: daily high/low and a point-in-time reading are different by design; no reconciliation needed.
