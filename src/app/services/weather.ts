import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, forkJoin, of, throwError } from 'rxjs';

const API_KEY = 'eb85533dc6f069f933a1e3f15b829f1f';
const BASE = 'https://api.openweathermap.org/data/2.5';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  loading = signal(false);
  error = signal('');
  weatherData = signal<any>(null);
  forecast = signal<any[]>([]);
  compareData = signal<any>(null);
  compareForecast = signal<any[]>([]);
  compareLoading = signal(false);
  compareError = signal('');

  constructor(private http: HttpClient) {}

  search(city: string) {
    this.loading.set(true);
    this.error.set('');
    this.weatherData.set(null);
    this.forecast.set([]);

    forkJoin([
      this.getWeather(city),
      this.getForecast(city)
    ]).subscribe({
      next: ([weather, forecastRes]: any) => {
        this.loading.set(false);
        if (weather) this.weatherData.set(weather);
        if (forecastRes) this.forecast.set(this.parseForecast(forecastRes));
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.message);
      }
    });
  }

  searchCompare(city: string) {
    this.compareLoading.set(true);
    this.compareError.set('');
    this.compareData.set(null);
    this.compareForecast.set([]);

    forkJoin([
      this.getWeather(city),
      this.getForecast(city)
    ]).subscribe({
      next: ([weather, forecastRes]: any) => {
        this.compareLoading.set(false);
        if (weather) this.compareData.set(weather);
        if (forecastRes) this.compareForecast.set(this.parseForecast(forecastRes));
      },
      error: (err) => {
        this.compareLoading.set(false);
        this.compareError.set(err.message);
      }
    });
  }

  searchByCoords(lat: number, lon: number) {
    this.loading.set(true);
    this.error.set('');
    this.weatherData.set(null);
    this.forecast.set([]);

    forkJoin([
      this.http.get(`${BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=es`).pipe(
        catchError(err => throwError(() => new Error('No se pudo obtener el clima de tu ubicación.')))
      ),
      this.http.get(`${BASE}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=es`).pipe(
        catchError(() => of(null))
      )
    ]).subscribe({
      next: ([weather, forecastRes]: any) => {
        this.loading.set(false);
        if (weather) this.weatherData.set(weather);
        if (forecastRes) this.forecast.set(this.parseForecast(forecastRes));
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.message);
      }
    });
  }

  private getWeather(city: string) {
    return this.http
      .get(`${BASE}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&lang=es`)
      .pipe(
        catchError(err => throwError(() => new Error(
          err.status === 404
            ? 'Ciudad no encontrada. Verifica el nombre e intenta de nuevo.'
            : 'Error de conexión. Revisa tu internet.'
        )))
      );
  }

  private getForecast(city: string) {
    return this.http
      .get(`${BASE}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&lang=es`)
      .pipe(catchError(() => of(null)));
  }

  private parseForecast(res: any): any[] {
    const seen = new Set<string>();
    return res.list.filter((item: any) => {
      const day = item.dt_txt.split(' ')[0];
      if (seen.has(day)) return false;
      seen.add(day); return true;
    }).slice(1, 6);
  }
}