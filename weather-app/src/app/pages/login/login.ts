import { ChangeDetectorRef, Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class LoginModule {
  public constructor(
    @Inject(AuthService) private authService: AuthService,
    @Inject(Router) private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  username = '';
  password = '';
  isRegister = new BehaviorSubject(false);
  loading = new BehaviorSubject(false);
  error = new BehaviorSubject('');

  public toggleMode() {
    this.isRegister.next(!this.isRegister.value);
    this.error.next('');
  }

  public submit() {
    if (!this.username.trim() || !this.password) {
      this.error.next('Preencha todos os campos.');
      return;
    }

    this.loading.next(true);
    this.error.next('');
    this.changeDetectorRef.markForCheck();

    const request = this.isRegister.value
      ? this.authService.register(this.username.trim(), this.password)
      : this.authService.login(this.username.trim(), this.password);

    request.subscribe({
      next: () => this.router.navigate(['/inicio']),
      error: (err) => {
        this.error.next(err.error?.error ?? 'Erro ao autenticar.');
        this.loading.next(false);
        this.changeDetectorRef.markForCheck();
      }
    });
  }
}
