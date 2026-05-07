import { Component, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { WeatherService } from './services/weather';
import { KelvinToCelsiusPipe } from './pipes/kelvin-to-celsius.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, KelvinToCelsiusPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-8px)' }),
        animate('250ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  cityControl = new FormControl('');
  compareCityControl = new FormControl('');
  history: string[] = [];
  suggestions: string[] = [];
  unit = signal<'C' | 'F'>('C');
  compareMode = signal(false);
  geoLoading = signal(false);

  constructor(public weatherService: WeatherService) {}

  ngOnInit() {
    const saved = localStorage.getItem('ww_history');
    this.history = saved ? JSON.parse(saved) : [];

    // debounce automático
    this.cityControl.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(val => {
      const v = val?.trim();
      if (v && v.length >= 2) {
        this.suggestions = this.history.filter(h =>
          h.toLowerCase().startsWith(v.toLowerCase())
        );
      } else {
        this.suggestions = [];
      }
    });
  }

  search(city?: string) {
    const query = city || this.cityControl.value?.trim();
    if (!query) return;
    if (city) this.cityControl.setValue(city);
    this.suggestions = [];
    this.weatherService.search(query);
    this.saveHistory(query);
  }

  searchCompare(city?: string) {
    const query = city || this.compareCityControl.value?.trim();
    if (!query) return;
    if (city) this.compareCityControl.setValue(city);
    this.weatherService.searchCompare(query);
    this.saveHistory(query);
  }

  useMyLocation() {
    if (!navigator.geolocation) {
      alert('Tu navegador no soporta geolocalización.');
      return;
    }
    this.geoLoading.set(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        this.geoLoading.set(false);
        this.weatherService.searchByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        this.geoLoading.set(false);
        this.weatherService.error.set('No se pudo obtener tu ubicación. Verifica los permisos.');
      }
    );
  }

  toggleUnit() {
    this.unit.set(this.unit() === 'C' ? 'F' : 'C');
  }

  toggleCompare() {
    this.compareMode.set(!this.compareMode());
    if (!this.compareMode()) {
      this.weatherService.compareData.set(null);
      this.weatherService.compareForecast.set([]);
      this.compareCityControl.setValue('');
    }
  }

  saveHistory(city: string) {
    this.history = [city, ...this.history.filter(h =>
      h.toLowerCase() !== city.toLowerCase()
    )].slice(0, 5);
    localStorage.setItem('ww_history', JSON.stringify(this.history));
  }

  get localTime(): string {
    return new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  }

  getCityLocalTime(timezoneOffset: number): string {
    const utc = Date.now() + new Date().getTimezoneOffset() * 60000;
    return new Date(utc + timezoneOffset * 1000)
      .toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  }

  windKmh(data: any): string {
    return data ? Math.round(data.wind.speed * 3.6) + ' km/h' : '';
  }

  iconUrl(icon: string, size: '2x' | '1x' = '1x'): string {
    return `https://openweathermap.org/img/wn/${icon}${size === '2x' ? '@2x' : ''}.png`;
  }

  dayName(dtTxt: string): string {
    return new Date(dtTxt).toLocaleDateString('es-MX', { weekday: 'short' });
  }

  getBg(data: any): string {
    if (!data) return '';
    const id = data.weather[0].id;
    const isNight = data.weather[0].icon?.includes('n');
    if (isNight) return 'bg-night';
    if (id >= 200 && id < 300) return 'bg-storm';
    if (id >= 300 && id < 600) return 'bg-rain';
    if (id >= 600 && id < 700) return 'bg-snow';
    if (id >= 700 && id < 800) return 'bg-mist';
    if (id === 800) return 'bg-sunny';
    return 'bg-cloudy';
  }

  getForecastChartPoints(forecast: any[]): string {
    if (!forecast.length) return '';
    const temps = forecast.map(d => Math.round(d.main.temp - 273.15));
    const min = Math.min(...temps) - 2;
    const max = Math.max(...temps) + 2;
    const w = 100 / (temps.length - 1);
    return temps.map((t, i) => {
      const x = i * w;
      const y = 100 - ((t - min) / (max - min)) * 80 - 10;
      return `${x},${y}`;
    }).join(' ');
  }

  getForecastTemps(forecast: any[]): number[] {
    return forecast.map(d => Math.round(d.main.temp - 273.15));
  }
}