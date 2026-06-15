## 1. Service: fetch daily forecast

- [x] 1.1 Add `DayForecast` (`date`, `condition`, `high`, `low`) and a combined result type (e.g. `WeatherData { current; week }`) to `weather.service.ts`
- [x] 1.2 Add `daily=weather_code,temperature_2m_max,temperature_2m_min` and `forecast_days=7` to the existing forecast URL in `getCurrentWeather()`
- [x] 1.3 Map the parallel Open-Meteo daily arrays into `DayForecast[]` by index, reusing `wmoDescription()`, and return it alongside the current conditions
- [x] 1.4 Update `weather.service.spec.ts` with a fixture response asserting 7 mapped days with rounded high/low

## 2. Component: expose forecast state

- [x] 2.1 Add a `week` signal (`DayForecast[]`) to `App` and set it from the same subscription that sets `weather`
- [x] 2.2 Confirm the existing single `loading`/`error` lifecycle covers the forecast (no new states added)

## 3. Template & styles: render the 7 days

- [x] 3.1 Add a forecast section in `app.html` below the current-conditions card, iterating the `week` signal with `@for`
- [x] 3.2 Render each day's weekday label (derived from the ISO `date`), condition, and high/low °C
- [x] 3.3 Add day-card styling in `app.css` (horizontal row/list)

## 4. Verify

- [x] 4.1 Run `ng build` and fix any build errors
- [x] 4.2 Run the app and confirm 7 days render below today's conditions, and that an induced error still shows the shared error message
