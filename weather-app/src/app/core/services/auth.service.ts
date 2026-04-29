import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { AppStateService } from './app-state.service';

interface LoginResponse {
  token: string;
  username: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  public constructor(
    @Inject(HttpClient) private readonly http: HttpClient,
    @Inject(AppStateService) private readonly appStateService: AppStateService
  ) {}

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  public isLoggedInSubject = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));
  private usernameSubject = new BehaviorSubject<string>(localStorage.getItem('username') ?? '');
  isLoggedIn$ = this.isLoggedInSubject.asObservable();
  username$ = this.usernameSubject.asObservable();

  public isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }

  public getUsername(): string {
    return this.usernameSubject.value;
  }

  public login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { username, password })
      .pipe(tap(res => this.saveSession(res.token, res.username)));
  }

  public register(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/register`, { username, password })
      .pipe(tap(res => this.saveSession(res.token, res.username)));
  }

  public logout(): void {
    this.removeSession();
  }

  public getToken(): string | null {
    return localStorage.getItem('token');
  }

  private saveSession(token: string, username: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    this.isLoggedInSubject.next(true);
    this.usernameSubject.next(username);
  }

  private removeSession() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.isLoggedInSubject.next(false);
    this.usernameSubject.next('');
    this.appStateService.notifyLogout();
  }
}
