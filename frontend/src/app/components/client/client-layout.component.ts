// src/app/components/client/client-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-client-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
<div class="client-layout">
  <header class="client-header">
    <div class="client-logo">🚀 Smart<strong>Delivery</strong></div>
    <div class="client-nav">
      <button class="btn btn-outline btn-sm" (click)="router.navigate(['/track'])">📍 Track Package</button>
      <div class="client-user">{{ userName }}</div>
      <button class="btn btn-ghost btn-sm" (click)="logout()">Logout</button>
    </div>
  </header>
  <div class="client-content">
    <router-outlet></router-outlet>
  </div>
</div>
  `,
  styles: [`
.client-layout { min-height: 100vh; background: var(--surface); }
.client-header {
  background: white; border-bottom: 1px solid var(--border);
  padding: 0 32px; height: 64px; display: flex; align-items: center; justify-content: space-between;
  position: sticky; top: 0; z-index: 50;
}
.client-logo { font-family: var(--font-display); font-size: 18px; font-weight: 700; }
.client-logo strong { color: var(--accent); }
.client-nav { display: flex; align-items: center; gap: 12px; }
.client-user { padding: 6px 14px; background: var(--surface); border-radius: 100px; font-size: 13px; font-weight: 600; }
.client-content { max-width: 1000px; margin: 0 auto; padding: 32px 24px; }
  `]
})
export class ClientLayoutComponent implements OnInit {
  userName = '';
  constructor(private auth: AuthService, public router: Router) {}
  ngOnInit(): void { this.userName = this.auth.getCurrentUser()?.name || 'Client'; }
  logout(): void { this.auth.logout(); }
}
