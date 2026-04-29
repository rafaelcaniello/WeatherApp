import { AsyncPipe, DecimalPipe } from '@angular/common';
import { Component, computed, Inject, input, output } from '@angular/core';
import { FavoriteCity } from '../../../core/models/favorite.model';
import { Weather } from '../../../core/models/weather.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [DecimalPipe, AsyncPipe],
  templateUrl: './weather-card.html',
  styleUrl: './weather-card.css'
})
export class WeatherCardComponent {
  public constructor(
    @Inject(AuthService) public authService: AuthService
  ) {}

  weather = input.required<Weather>();
  favorites = input<FavoriteCity[]>([]);
  onFavorite = output<string>();

  isFavorite = computed(() =>
    this.favorites().some(f => f.name.toLowerCase() === this.weather().city.toLowerCase())
  );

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
