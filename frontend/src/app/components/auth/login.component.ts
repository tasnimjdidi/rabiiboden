// src/app/components/auth/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
<div class="auth-page">
  <div class="auth-left">
    <div class="auth-brand" (click)="router.navigate(['/'])">
      <span>🚀</span>
      <span>Smart<strong>Delivery</strong></span>
    </div>
    <div class="auth-illustration">
      <div class="illus-card">
        <div class="illus-icon">📦</div>
        <div class="illus-content">
          <span class="illus-label">Delivery #1001</span>
          <span class="badge badge-transit">In Transit</span>
        </div>
        <div class="illus-progress">
          <div class="illus-bar" style="width:65%"></div>
        </div>
        <span class="illus-eta">ETA: 45 min</span>
      </div>
      <div class="illus-card illus-card-sm">
        <span>🤖 Route Optimized — saving 18 min today</span>
      </div>
      <div class="illus-card illus-card-sm">
        <span>✅ 47 deliveries completed this week</span>
      </div>
    </div>
    <p class="auth-tagline">Tunisia's most intelligent<br>delivery management platform</p>
  </div>
  <div class="auth-right">
    <div class="auth-form-wrap">
      <h1>Welcome back</h1>
      <p class="auth-sub">Sign in to your account</p>

      <!-- Quick demo credentials -->
      <div class="demo-creds">
        <p>🧪 <strong>Demo accounts:</strong></p>
        <div class="cred-chips">
          <span class="cred-chip" (click)="fillCreds('admin@smartdelivery.tn', 'admin123')">🏢 Enterprise</span>
          <span class="cred-chip" (click)="fillCreds('client@demo.tn', 'client123')">👤 Client</span>
        </div>
        <p class="cred-pass">Password for all: <code>admin123</code> / <code>client123</code></p>
      </div>

      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="auth-form">
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" formControlName="email" class="form-control" placeholder="you@example.com" />
          <span class="field-error" *ngIf="loginForm.get('email')?.touched && loginForm.get('email')?.invalid">
            Valid email required
          </span>
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="password-wrap">
            <input [type]="showPass ? 'text' : 'password'" formControlName="password" class="form-control" placeholder="••••••••" />
            <button type="button" class="pass-toggle" (click)="showPass = !showPass">{{ showPass ? '🙈' : '👁️' }}</button>
          </div>
        </div>

        <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>

        <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center" [disabled]="loading">
          <span *ngIf="!loading">Sign In →</span>
          <span *ngIf="loading">Signing in...</span>
        </button>
      </form>

      <p class="auth-footer-text">
        Don't have an account? <a (click)="router.navigate(['/signup'])">Sign up free</a>
      </p>
      <p class="auth-footer-text">
        Are you a driver? <a (click)="router.navigate(['/driver-access'])">Driver access →</a>
      </p>
    </div>
  </div>
</div>
  `,
  styles: [`
.auth-page { display: flex; min-height: 100vh; }

.auth-left {
  width: 460px; flex-shrink: 0;
  background: var(--ink); color: white;
  padding: 48px; display: flex; flex-direction: column;
}
.auth-brand {
  display: flex; align-items: center; gap: 8px;
  font-family: var(--font-display); font-size: 18px; font-weight: 600;
  cursor: pointer; margin-bottom: 48px;
}
.auth-brand strong { color: var(--accent); }
.auth-brand span:first-child { font-size: 22px; }
.auth-illustration { flex: 1; display: flex; flex-direction: column; gap: 12px; justify-content: center; }
.illus-card {
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12);
  border-radius: var(--radius-md); padding: 16px;
}
.illus-card > * { display: flex; align-items: center; gap: 10px; }
.illus-icon { font-size: 24px; }
.illus-label { font-size: 13px; font-weight: 600; }
.illus-progress { height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; margin-top: 10px; }
.illus-bar { height: 100%; background: var(--accent); border-radius: 2px; }
.illus-eta { font-size: 11px; opacity: 0.5; margin-top: 6px; display: block; }
.illus-card-sm { font-size: 13px; opacity: 0.7; }
.auth-tagline { font-size: 22px; font-family: var(--font-display); font-weight: 700; line-height: 1.4; color: rgba(255,255,255,0.7); margin-top: 32px; }

.auth-right {
  flex: 1; display: flex; align-items: center; justify-content: center;
  background: var(--surface); padding: 48px 24px;
}
.auth-form-wrap { width: 100%; max-width: 420px; }
.auth-form-wrap h1 { font-size: 32px; font-weight: 800; margin-bottom: 6px; }
.auth-sub { color: #64748B; margin-bottom: 24px; }

.demo-creds {
  background: #FFFBEB; border: 1px solid #FDE68A; border-radius: var(--radius-md);
  padding: 14px; margin-bottom: 24px; font-size: 13px;
}
.demo-creds p { margin-bottom: 8px; }
.cred-chips { display: flex; gap: 8px; margin-bottom: 8px; }
.cred-chip {
  padding: 5px 12px; background: white; border: 1px solid #FDE68A;
  border-radius: 100px; font-size: 12px; cursor: pointer; transition: all 0.15s;
}
.cred-chip:hover { background: var(--amber); color: white; border-color: var(--amber); }
.cred-pass { color: #92400E; font-size: 12px; }
code { background: rgba(0,0,0,0.08); padding: 2px 6px; border-radius: 3px; }

.auth-form { display: flex; flex-direction: column; gap: 4px; margin-bottom: 20px; }
.password-wrap { position: relative; }
.pass-toggle {
  position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer; font-size: 16px; padding: 4px;
}
.field-error { font-size: 12px; color: #E11D48; margin-top: 4px; }
.error-msg {
  padding: 10px 14px; background: rgba(225,29,72,0.1); color: #E11D48;
  border-radius: var(--radius-sm); font-size: 13px; margin-bottom: 8px;
}
.auth-footer-text { text-align: center; font-size: 13px; color: #64748B; margin-top: 12px; }
.auth-footer-text a { color: var(--accent); cursor: pointer; font-weight: 600; }
.auth-footer-text a:hover { text-decoration: underline; }

@media (max-width: 768px) { .auth-left { display: none; } }
  `]
})
export class LoginComponent {
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  errorMsg = '';
  loading = false;
  showPass = false;

  constructor(private fb: FormBuilder, public router: Router, private auth: AuthService) {}

  fillCreds(email: string, pass: string): void {
    this.loginForm.setValue({ email, password: pass });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) { this.loginForm.markAllAsTouched(); return; }
    this.loading = true; this.errorMsg = '';
    const { email, password } = this.loginForm.value;
    setTimeout(() => {
      const result = this.auth.login(email!, password!);
      this.loading = false;
      if (result.success) {
        this.auth.redirectToDashboard();
      } else {
        this.errorMsg = result.message;
      }
    }, 600);
  }
}
