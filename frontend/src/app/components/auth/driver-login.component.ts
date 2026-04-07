// src/app/components/auth/driver-login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-driver-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
<div class="driver-login-page">
  <div class="driver-card">
    <div class="back-link" (click)="router.navigate(['/'])">← Back to Home</div>
    <div class="driver-icon">🚗</div>
    <h1>Driver Access</h1>
    <p>Sign in with your driver credentials</p>

    <div class="demo-creds">
      <p>🧪 Demo drivers:</p>
      <div class="cred-chips">
        <span class="cred-chip" (click)="fill('ali@driver.com', 'driver123')">Ali Ben Salah</span>
        <span class="cred-chip" (click)="fill('mohamed@driver.com', 'driver123')">Mohamed Trabelsi</span>
        <span class="cred-chip" (click)="fill('sami@driver.com', 'driver123')">Sami Khelil</span>
      </div>
      <p style="font-size:11px;color:#92400E">Password: <code>driver123</code></p>
    </div>

    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" formControlName="email" class="form-control" placeholder="driver@example.com" />
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input type="password" formControlName="password" class="form-control" placeholder="••••••••" />
      </div>
      <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>
      <button type="submit" class="btn btn-blue" style="width:100%;justify-content:center" [disabled]="loading">
        {{ loading ? 'Signing in...' : '🚀 Access Driver Dashboard' }}
      </button>
    </form>
  </div>
</div>
  `,
  styles: [`
.driver-login-page {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, var(--ink) 0%, #1e3a5f 100%);
  padding: 24px;
}
.driver-card {
  background: white; border-radius: var(--radius-xl); padding: 40px;
  width: 100%; max-width: 420px; box-shadow: var(--shadow-lg);
  text-align: center;
}
.back-link { text-align: left; font-size: 13px; color: #64748B; cursor: pointer; margin-bottom: 24px; display: block; }
.back-link:hover { color: var(--ink); }
.driver-icon { font-size: 52px; margin-bottom: 16px; }
.driver-card h1 { font-size: 28px; font-weight: 800; margin-bottom: 6px; }
.driver-card > p { color: #64748B; margin-bottom: 24px; }
.demo-creds { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: var(--radius-md); padding: 12px; margin-bottom: 20px; font-size: 13px; text-align: left; }
.demo-creds p { margin-bottom: 8px; }
.cred-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.cred-chip { padding: 4px 10px; background: white; border: 1px solid #FDE68A; border-radius: 100px; font-size: 12px; cursor: pointer; }
.cred-chip:hover { background: var(--amber); color: white; }
code { background: rgba(0,0,0,0.06); padding: 2px 5px; border-radius: 3px; }
.error-msg { padding: 10px; background: rgba(225,29,72,0.1); color: #E11D48; border-radius: var(--radius-sm); font-size: 13px; margin-bottom: 8px; }
  `]
})
export class DriverLoginComponent {
  form = this.fb.group({ email: ['', [Validators.required, Validators.email]], password: ['', Validators.required] });
  errorMsg = ''; loading = false;

  constructor(private fb: FormBuilder, public router: Router, private auth: AuthService) {}

  fill(email: string, pass: string): void { this.form.setValue({ email, password: pass }); }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true; this.errorMsg = '';
    const { email, password } = this.form.value;
    setTimeout(() => {
      const result = this.auth.driverLogin(email!, password!);
      this.loading = false;
      if (result.success) this.router.navigate(['/driver/dashboard']);
      else this.errorMsg = result.message;
    }, 600);
  }
}
