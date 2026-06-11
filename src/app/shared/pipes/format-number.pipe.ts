import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatNumber',
  standalone: true
})
export class FormatNumberPipe implements PipeTransform {
  transform(value: number, type: 'currency' | 'decimal' | 'percentage' | 'short' | 'growth' = 'decimal', decimals: number = 2): string {
    if (value === null || value === undefined || isNaN(value)) {
      return '0';
    }

    switch (type) {
      case 'currency':
        if (value >= 1e6) {
          return '$' + (value / 1e6).toFixed(decimals).replace(/\.0+$/, '') + 'M';
        }
        if (value >= 1e3) {
          return '$' + (value / 1e3).toFixed(decimals).replace(/\.0+$/, '') + 'K';
        }
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

      case 'short':
        if (value >= 1e6) {
          return (value / 1e6).toFixed(decimals).replace(/\.0+$/, '') + 'M';
        }
        if (value >= 1e3) {
          return (value / 1e3).toFixed(decimals).replace(/\.0+$/, '') + 'K';
        }
        return value.toString();

      case 'decimal':
        return new Intl.NumberFormat('en-US', { maximumFractionDigits: decimals }).format(value);

      case 'percentage':
        return value.toFixed(decimals) + '%';

      case 'growth':
        const prefix = value >= 0 ? '+' : '';
        return `${prefix}${value.toFixed(1)}%`;

      default:
        return value.toString();
    }
  }
}
