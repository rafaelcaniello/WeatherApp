import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { ForecastDay } from '../../../core/models/weather.model';

@Component({
  selector: 'app-forecast-card',
  standalone: true,
  imports: [DatePipe, DecimalPipe],
  templateUrl: './forecast-card.html',
  styleUrl: './forecast-card.css'
})

export class ForecastCardComponent {
  days = input.required<ForecastDay[]>();

  public getIcon(description: string): string {
    const d = description.toLowerCase();
    if (d.includes('chuva') || d.includes('rain')) return 'fa-cloud-showers-heavy';
    if (d.includes('nuvem') || d.includes('cloud')) return 'fa-cloud';
    if (d.includes('névoa') || d.includes('mist') || d.includes('fog')) return 'fa-smog';
    if (d.includes('neve') || d.includes('snow')) return 'fa-snowflake';
    if (d.includes('trovoada') || d.includes('thunder')) return 'fa-bolt';
    return 'fa-sun';
  }
}
