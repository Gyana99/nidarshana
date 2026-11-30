import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IconComponent } from '../../shared/icon.component';
import { AdminAuthService } from '../core/admin-auth.service';
import { safeAdminReturnUrl } from '../core/admin.guards';
import { apiErrorMessage } from '../core/admin.models';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [ReactiveFormsModule, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.scss',
})
export class AdminLoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AdminAuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly year = new Date().getFullYear();
  readonly expired = this.route.snapshot.queryParamMap.has('expired');

  loading = signal(false);
  showPassword = signal(false);
  error = signal('');

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required, Validators.maxLength(100)]],
    password: ['', [Validators.required, Validators.maxLength(255)]],
  });

  invalid(name: 'username' | 'password'): boolean {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  submit(): void {
    if (this.loading()) return;
    this.error.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      const first = this.form.controls.username.invalid ? '#a-username' : '#a-password';
      this.host.nativeElement.querySelector<HTMLElement>(first)?.focus();
      return;
    }

    const { username, password } = this.form.getRawValue();
    this.loading.set(true);
    this.auth.login(username.trim(), password).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigateByUrl(safeAdminReturnUrl(this.route.snapshot.queryParamMap.get('returnUrl')));
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.form.controls.password.reset();
        this.error.set(apiErrorMessage(err, 'Login failed. Please try again.'));
      },
    });
  }
}
