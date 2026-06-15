import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { WeatherService } from './weather.service';

const PLACE = { name: 'St Louis', latitude: 38.63, longitude: -90.20, country: 'United States' };

const DAILY = {
  time: ['2026-06-15', '2026-06-16', '2026-06-17', '2026-06-18', '2026-06-19', '2026-06-20', '2026-06-21'],
  weather_code: [0, 1, 2, 3, 45, 61, 95],
  temperature_2m_max: [25.4, 26.6, 24.1, 23.8, 22.2, 20.9, 19.5],
  temperature_2m_min: [15.2, 16.7, 14.4, 13.9, 12.1, 11.8, 10.3],
};

describe('WeatherService', () => {
  let service: WeatherService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(WeatherService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should resolve city name and return mapped current weather', () => {
    let result: any;
    service.getCurrentWeather('St. Louis').subscribe(w => (result = w));

    http.expectOne(r => r.url.includes('geocoding-api.open-meteo.com')).flush({ results: [PLACE] });

    http.expectOne(r => r.url.includes('api.open-meteo.com')).flush({
      current: { temperature_2m: 21.7, relative_humidity_2m: 55, wind_speed_10m: 14.4, weather_code: 1 },
      daily: DAILY,
    });

    expect(result.current).toEqual({
      city: 'St Louis, United States',
      temperature: 22,
      condition: 'Mainly clear',
      humidity: 55,
      windSpeed: 14,
    });
  });

  it('should map a 7-day forecast with rounded high/low', () => {
    let result: any;
    service.getCurrentWeather('St. Louis').subscribe(w => (result = w));

    http.expectOne(r => r.url.includes('geocoding-api.open-meteo.com')).flush({ results: [PLACE] });
    http.expectOne(r => r.url.includes('api.open-meteo.com')).flush({
      current: { temperature_2m: 21.7, relative_humidity_2m: 55, wind_speed_10m: 14.4, weather_code: 1 },
      daily: DAILY,
    });

    expect(result.week.length).toBe(7);
    expect(result.week[0]).toEqual({
      date: '2026-06-15',
      condition: 'Clear sky',
      high: 25,
      low: 15,
    });
    expect(result.week[6]).toEqual({
      date: '2026-06-21',
      condition: 'Thunderstorm',
      high: 20,
      low: 10,
    });
  });

  it('should request the daily forecast for 7 days', () => {
    service.getCurrentWeather('St. Louis').subscribe();

    http.expectOne(r => r.url.includes('geocoding-api.open-meteo.com')).flush({ results: [PLACE] });

    const req = http.expectOne(r => r.url.includes('api.open-meteo.com'));
    expect(req.request.url).toContain('daily=weather_code,temperature_2m_max,temperature_2m_min');
    expect(req.request.url).toContain('forecast_days=7');
    req.flush({
      current: { temperature_2m: 21.7, relative_humidity_2m: 55, wind_speed_10m: 14.4, weather_code: 1 },
      daily: DAILY,
    });
  });

  it('should throw when city is not found', () => {
    let err: any;
    service.getCurrentWeather('Nowhere').subscribe({ error: e => (err = e) });

    http.expectOne(r => r.url.includes('geocoding-api.open-meteo.com')).flush({ results: [] });

    expect(err.message).toContain('"Nowhere" not found');
  });

  it('should map unknown WMO code to "Unknown"', () => {
    let result: any;
    service.getCurrentWeather('St. Louis').subscribe(w => (result = w));

    http.expectOne(r => r.url.includes('geocoding-api.open-meteo.com')).flush({ results: [PLACE] });
    http.expectOne(r => r.url.includes('api.open-meteo.com')).flush({
      current: { temperature_2m: 10, relative_humidity_2m: 40, wind_speed_10m: 5, weather_code: 999 },
      daily: DAILY,
    });

    expect(result.current.condition).toBe('Unknown');
  });

  it('should propagate forecast API errors', () => {
    let err: any;
    service.getCurrentWeather('St. Louis').subscribe({ error: e => (err = e) });

    http.expectOne(r => r.url.includes('geocoding-api.open-meteo.com')).flush({ results: [PLACE] });
    http.expectOne(r => r.url.includes('api.open-meteo.com')).error(new ErrorEvent('network error'));

    expect(err).toBeTruthy();
  });
});
