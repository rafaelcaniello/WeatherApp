import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.LoginModule),
    title: 'Login'
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeModule),
    title: 'Clima Tempo'
  },
  {
    path: 'favoritos',
    loadComponent: () => import('./pages/favorites/favorites').then(m => m.FavoritesModule),
    title: 'Favoritos',
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '' }
];
