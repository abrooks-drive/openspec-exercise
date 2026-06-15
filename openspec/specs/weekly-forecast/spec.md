# weekly-forecast Specification

## Purpose
Defines requirements for fetching and displaying a 7-day daily forecast for the fixed city, shown beneath the current-conditions card on application load.
## Requirements
### Requirement: Display a 7-day forecast below current conditions

The system SHALL fetch and display a 7-day daily forecast (today plus the next six days) for the same fixed city, shown beneath the current-conditions card. Each day SHALL display a day-of-week label, a human-readable weather condition, and the high and low temperature (°C, rounded). The daily data SHALL be retrieved from the same Open-Meteo forecast request used for current conditions, without an additional geocoding call.

#### Scenario: Successful load

- **WHEN** the application starts and the forecast request succeeds
- **THEN** a list of 7 days is displayed below the current-conditions card, each showing a day-of-week label, weather condition, and rounded high/low temperatures in °C, in chronological order starting with today

#### Scenario: Shares the current-conditions loading state

- **WHEN** the forecast request is in flight
- **THEN** the UI displays the existing single loading indicator and does not show a separate loading state for the weekly forecast

#### Scenario: Shares the current-conditions error state

- **WHEN** the forecast request fails for any reason
- **THEN** the UI displays the existing human-readable error message in place of the weather content, does not render a partial forecast, and does not crash
