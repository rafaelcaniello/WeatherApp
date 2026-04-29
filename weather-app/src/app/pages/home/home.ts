import { AsyncPipe } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { Forecast, Weather } from '../../core/models/weather.model';
import { AuthService } from '../../core/services/auth.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { WeatherService } from '../../core/services/weather.service';
import { ForecastCardComponent } from '../../shared/components/forecast-card/forecast-card';
import { WeatherCardComponent } from '../../shared/components/weather-card/weather-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, RouterLink, WeatherCardComponent, ForecastCardComponent, AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeModule implements OnInit {
  public constructor(
    @Inject(FavoritesService) public favoritesService: FavoritesService,
    @Inject(AuthService) public authService: AuthService,
    @Inject(WeatherService) private weatherService: WeatherService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  cityInput = '';
  weather = new BehaviorSubject<Weather | null>(null);
  forecast = new BehaviorSubject<Forecast | null>(null);
  loading = new BehaviorSubject(false);
  error = new BehaviorSubject('');

  public ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.favoritesService.loadFavorites().subscribe();
    }
  }

  public search() {
    this.searchCity(this.cityInput);
  }

  public searchCity(city: string) {
    if (!city.trim()) return;

    this.loading.next(true);
    this.error.next('');
    this.cityInput = city;
    this.changeDetectorRef.markForCheck();

    this.weatherService.getCurrentWeather(city).subscribe({
      next: (data) => {
        this.weather.next(data);
        this.changeDetectorRef.markForCheck();

        this.weatherService.getForecast(city).subscribe({
          next: (forecast) => {
            this.forecast.next(forecast);
            this.loading.next(false);
            this.changeDetectorRef.markForCheck();
          },
          error: () => {
            this.loading.next(false);
            this.changeDetectorRef.markForCheck();
          }
        });
      },
      error: () => {
        this.error.next('Cidade não encontrada. Tente novamente.');
        this.weather.next(null);
        this.loading.next(false);
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  public addFavorite(city: string) {
    if (!this.authService.isLoggedIn()) {
      this.error.next('Faça login para adicionar favoritos.');
      this.changeDetectorRef.markForCheck();
      return;
    }
    this.favoritesService.addFavorite(city).subscribe();
  }
}
