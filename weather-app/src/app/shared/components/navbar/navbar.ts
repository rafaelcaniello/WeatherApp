import { AsyncPipe } from '@angular/common';
import { Component, Inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AppStateService } from '../../../core/services/app-state.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarModule {
  public constructor(
    @Inject(AuthService) public authService: AuthService,
    @Inject(Router) private router: Router,
    @Inject(AppStateService) private appState: AppStateService
  ) {}

  isMobileOpen = signal(false);

  get isExpanded(): boolean {
    return this.appState.isSidebarExpanded.value;
  }

  public toggleSidebar() {
    this.appState.isSidebarExpanded.next(!this.isExpanded);
  }

  public toggleMobile() {
    this.isMobileOpen.update(value => !value);
  }

  public closeMobile() {
    this.isMobileOpen.set(false);
  }

  public logout() {
    this.authService.logout();
    this.router.navigate(['/inicio']);
    this.closeMobile();
  }

  public getSidebarClass(): string {
  if (this.isMobileOpen()) {
    return 'w-full md:w-56';
  }
  return this.isExpanded ? 'w-56 hidden md:flex' : 'w-16 hidden md:flex';
}
}
