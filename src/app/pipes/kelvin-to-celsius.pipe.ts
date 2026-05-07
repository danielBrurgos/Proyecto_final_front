import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'kToC', standalone: true })
export class KelvinToCelsiusPipe implements PipeTransform {
  transform(kelvin: number, unit: 'C' | 'F' = 'C'): string {
    const celsius = kelvin - 273.15;
    if (unit === 'F') return Math.round(celsius * 9/5 + 32) + '°';
    return Math.round(celsius) + '°';
  }
}