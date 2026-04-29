import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { FavoriteCity } from '../models/favorite.model';
import { AppStateService } from './app-state.service';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  public constructor(
    @Inject(AuthService) private readonly authService: AuthService,
    @Inject(HttpClient) private readonly http: HttpClient,
    @Inject(AppStateService) private readonly appState: AppStateService
  ) {
    this.appState.logout$.subscribe(() => {
      this.favoritesSubject.next([]);
    });
  }

  private readonly apiUrl = `${environment.apiUrl}/favorites`;

  private favoritesSubject = new BehaviorSubject<FavoriteCity[]>([]);
  favorites$ = this.favoritesSubject.asObservable();
  
  public get favorites(): FavoriteCity[] {
    return this.favoritesSubject.value;
  }

  public loadFavorites(): Observable<FavoriteCity[]> {
    return this.http.get<FavoriteCity[]>(this.apiUrl, { headers: this.headers })
      .pipe(tap(cities => this.favoritesSubject.next(cities)));
  }

  public addFavorite(name: string): Observable<FavoriteCity> {
    return this.http.post<FavoriteCity>(this.apiUrl, { name }, { headers: this.headers })
      .pipe(tap(city => {
        const currentCities = this.favoritesSubject.value;
        this.favoritesSubject.next([...currentCities, city]);
      }));
  }

  public removeFavorite(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.headers })
      .pipe(tap(() => {
        const currentCities = this.favoritesSubject.value;
        this.favoritesSubject.next(currentCities.filter(c => c.id !== id));
      }));
  }

  private get headers(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`
    });
  }
}
