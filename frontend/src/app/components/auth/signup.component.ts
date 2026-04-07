// src/app/components/auth/signup.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
<div class="auth-page">
  <div class="auth-left">
    <div class="auth-brand" (click)="router.navigate(['/'])">
      <span>🚀</span>
      <span>Smart<strong>Delivery</strong></span>
    </div>
    <div class="auth-left-content">
      <h2>Join 500+ businesses<br>delivering smarter</h2>
      <div class="benefits">
        <div class="benefit"><span>✅</span><div><strong>Free to start</strong><p>No credit card required. Get up and running in minutes.</p></div></div>
        <div class="benefit"><span>🤖</span><div><strong>Smart routing</strong><p>Save up to 30% on fuel with intelligent route optimization.</p></div></div>
        <div class="benefit"><span>📊</span><div><strong>Real-time analytics</strong><p>Know exactly how your deliveries are performing.</p></div></div>
        <div class="benefit"><span>🔒</span><div><strong>Secure & reliable</strong><p>Enterprise-grade security for your data.</p></div></div>
      </div>
    </div>
  </div>
  <div class="auth-right">
    <div class="auth-form-wrap">
      <h1>Create account</h1>
      <p class="auth-sub">Start managing deliveries smarter today</p>

      <!-- Role Selector -->
      <div class="role-selector">
        <div class="role-opt" [class.active]="selectedRole === 'enterprise'" (click)="selectedRole = 'enterprise'">
          <span>🏢</span><div><strong>Enterprise</strong><p>Manage deliveries & drivers</p></div>
        </div>
        <div class="role-opt" [class.active]="selectedRole === 'client'" (click)="selectedRole = 'client'">
          <span>👤</span><div><strong>Client</strong><p>Track your packages</p></div>
        </div>
      </div>

      <form [formGroup]="signupForm" (ngSubmit)="onSubmit()" class="auth-form">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" formControlName="name" class="form-control" placeholder="Your full name" />
          </div>
          <div class="form-group" *ngIf="selectedRole === 'enterprise'">
            <label class="form-label">Company</label>
            <input type="text" formControlName="company" class="form-control" placeholder="Company name" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" formControlName="email" class="form-control" placeholder="you@company.com" />
          <span class="field-error" *ngIf="signupForm.get('email')?.touched && signupForm.get('email')?.invalid">Valid email required</span>
        </div>
        <div class="form-group">
          <label class="form-label">Phone</label>
          <input type="tel" formControlName="phone" class="form-control" placeholder="+216 XX XXX XXX" />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <div class="password-wrap">
            <input [type]="showPass ? 'text' : 'password'" formControlName="password" class="form-control" placeholder="Min. 6 characters" />
            <button type="button" class="pass-toggle" (click)="showPass = !showPass">{{ showPass ? '🙈' : '👁️' }}</button>
          </div>
        </div>

        <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>
        <div class="success-msg" *ngIf="successMsg">{{ successMsg }}</div>

        <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center" [disabled]="loading">
          <span *ngIf="!loading">Create Account →</span>
          <span *ngIf="loading">Creating account...</span>
        </button>
      </form>

      <p class="auth-footer-text">
        Already have an account? <a (click)="router.navigate(['/login'])">Sign in</a>
      </p>
    </div>
  </div>
</div>
  `,
  styles: [`
.auth-page { display: flex; min-height: 100vh; }
.auth-left {
  width: 460px; flex-shrink: 0; background: var(--ink); color: white;
  padding: 48px; display: flex; flex-direction: column;
}
.auth-brand { display: flex; align-items: center; gap: 8px; font-family: var(--font-display); font-size: 18px; font-weight: 600; cursor: pointer; margin-bottom: 48px; }
.auth-brand strong { color: var(--accent); }
.auth-brand span:first-child { font-size: 22px; }
.auth-left-content h2 { font-size: 28px; font-weight: 800; color: white; margin-bottom: 32px; line-height: 1.3; }
.benefits { display: flex; flex-direction: column; gap: 20px; }
.benefit { display: flex; gap: 14px; align-items: flex-start; }
.benefit > span { font-size: 20px; margin-top: 2px; }
.benefit strong { display: block; font-size: 15px; color: white; margin-bottom: 3px; }
.benefit p { font-size: 13px; color: rgba(255,255,255,0.5); }
.auth-right { flex: 1; display: flex; align-items: center; justify-content: center; background: var(--surface); padding: 48px 24px; }
.auth-form-wrap { width: 100%; max-width: 460px; }
.auth-form-wrap h1 { font-size: 32px; font-weight: 800; margin-bottom: 6px; }
.auth-sub { color: #64748B; margin-bottom: 24px; }
.role-selector { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px; }
.role-opt {
  display: flex; align-items: center; gap: 12px;
  padding: 16px; border-radius: var(--radius-md); border: 2px solid var(--border);
  cursor: pointer; transition: all 0.2s; background: white;
}
.role-opt:hover { border-color: var(--accent); }
.role-opt.active { border-color: var(--accent); background: var(--accent-soft); }
.role-opt > span { font-size: 24px; }
.role-opt strong { display: block; font-size: 14px; font-weight: 700; }
.role-opt p { font-size: 12px; color: #64748B; }
.auth-form { display: flex; flex-direction: column; gap: 4px; margin-bottom: 20px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.password-wrap { position: relative; }
.pass-toggle { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; font-size: 16px; padding: 4px; }
.field-error { font-size: 12px; color: #E11D48; margin-top: 4px; }
.error-msg { padding: 10px 14px; background: rgba(225,29,72,0.1); color: #E11D48; border-radius: var(--radius-sm); font-size: 13px; margin-bottom: 8px; }
.success-msg { padding: 10px 14px; background: var(--green-soft); color: var(--green); border-radius: var(--radius-sm); font-size: 13px; margin-bottom: 8px; }
.auth-footer-text { text-align: center; font-size: 13px; color: #64748B; margin-top: 12px; }
.auth-footer-text a { color: var(--accent); cursor: pointer; font-weight: 600; }
@media (max-width: 768px) { .auth-left { display: none; } .form-row { grid-template-columns: 1fr; } }
  `]
})
export class SignupComponent {
  selectedRole: 'enterprise' | 'client' = 'enterprise';
  showPass = false; loading = false; errorMsg = ''; successMsg = '';

  signupForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    phone: [''],
    company: ['']
  });

  constructor(private fb: FormBuilder, public router: Router, private auth: AuthService) {}

  onSubmit(): void {
    if (this.signupForm.invalid) { this.signupForm.markAllAsTouched(); return; }
    this.loading = true; this.errorMsg = '';
    const { name, email, password, phone, company } = this.signupForm.value;
    setTimeout(() => {
      const result = this.auth.signup(name!, email!, password!, this.selectedRole, company || undefined, phone || undefined);
      this.loading = false;
      if (result.success) {
        this.successMsg = result.message;
        setTimeout(() => this.auth.redirectToDashboard(), 800);
      } else {
        this.errorMsg = result.message;
      }
    }, 700);
  }
}
