import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Forecast, Weather } from '../models/weather.model';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  public constructor(
    @Inject(HttpClient) private readonly http: HttpClient
  ) {}

  private readonly apiUrl = environment.apiUrl;

  public getCurrentWeather(city: string): Observable<Weather> {
    return this.http.get<Weather>(`${this.apiUrl}/weather/${city}`);
  }

  public getForecast(city: string): Observable<Forecast> {
    return this.http.get<Forecast>(`${this.apiUrl}/weather/${city}/forecast`);
  }
}
