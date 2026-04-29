import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AppStateService {
  private logoutSubject = new BehaviorSubject<void>(undefined);
  logout$ = this.logoutSubject.asObservable();

  isSidebarExpanded = new BehaviorSubject<boolean>(true);

  public notifyLogout(): void {
    this.logoutSubject.next();
  }
}
