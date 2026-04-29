import { Component, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppStateService } from './core/services/app-state.service';
import { NavbarModule } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppModule {
  public constructor(
    @Inject(AppStateService) private appState: AppStateService
  ) {}

  public getMainClass(): string {
    return this.appState.isSidebarExpanded.value ? 'md:ml-56' : 'md:ml-16';
  }
}
