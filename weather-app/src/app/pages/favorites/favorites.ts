import { AsyncPipe } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { FavoriteCity } from '../../core/models/favorite.model';
import { Forecast, Weather } from '../../core/models/weather.model';
import { AuthService } from '../../core/services/auth.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { WeatherService } from '../../core/services/weather.service';
import { ForecastCardComponent } from '../../shared/components/forecast-card/forecast-card';
import { WeatherCardComponent } from '../../shared/components/weather-card/weather-card';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [RouterLink, WeatherCardComponent, ForecastCardComponent, AsyncPipe],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class FavoritesModule implements OnInit {

  public constructor(
    @Inject(FavoritesService) public readonly favoritesService: FavoritesService,
    @Inject(WeatherService) public readonly weatherService: WeatherService,
    @Inject(AuthService) public readonly authService: AuthService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  selectedCity = new BehaviorSubject<FavoriteCity | null>(null);
  weather = new BehaviorSubject<Weather | null>(null);
  forecast = new BehaviorSubject<Forecast | null>(null);
  loadingWeather = new BehaviorSubject(false);

  public ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.favoritesService.loadFavorites().subscribe();
    }
  }

  public selectCity(city: FavoriteCity) {
    this.selectedCity.next(city);
    this.loadingWeather.next(true);
    this.weather.next(null);
    this.forecast.next(null);
    this.changeDetectorRef.markForCheck();

    this.weatherService.getCurrentWeather(city.name).subscribe({
      next: (data) => {
        this.weather.next(data);
        this.weatherService.getForecast(city.name).subscribe({
          next: (forecast) => {
            this.forecast.next(forecast);
            this.loadingWeather.next(false);
            this.changeDetectorRef.markForCheck();
          },
          error: () => {
            this.loadingWeather.next(false);
            this.changeDetectorRef.markForCheck();
          }
        });
      },
      error: () => {
        this.loadingWeather.next(false);
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  public remove(city: FavoriteCity) {
    this.favoritesService.removeFavorite(city.id).subscribe(() => {
      if (this.selectedCity.value?.id === city.id) {
        this.selectedCity.next(null);
        this.weather.next(null);
        this.forecast.next(null);
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  public addFavorite(name: string) {
    this.favoritesService.addFavorite(name).subscribe();
    this.changeDetectorRef.markForCheck();
  }
}
