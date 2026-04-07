// src/app/components/driver/driver-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-driver-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
<div class="driver-layout">
  <header class="driver-header">
    <div class="driver-header-left">
      <div class="driver-logo">🚀 Smart<strong>Delivery</strong></div>
      <span class="badge badge-driver">Driver Mode</span>
    </div>
    <div class="driver-header-right">
      <div class="online-indicator">🟢 Online</div>
      <div class="driver-name-chip">{{ userName }}</div>
      <button class="btn btn-outline btn-sm" (click)="logout()">Logout</button>
    </div>
  </header>
  <div class="driver-content">
    <router-outlet></router-outlet>
  </div>
</div>
  `,
  styles: [`
.driver-layout { min-height: 100vh; background: var(--surface); }
.driver-header {
  background: var(--ink); padding: 0 24px; height: 64px;
  display: flex; align-items: center; justify-content: space-between;
  position: sticky; top: 0; z-index: 50;
}
.driver-logo { font-family: var(--font-display); font-size: 17px; font-weight: 700; color: white; }
.driver-logo strong { color: var(--accent); }
.driver-header-left { display: flex; align-items: center; gap: 12px; }
.driver-header-right { display: flex; align-items: center; gap: 12px; }
.online-indicator { font-size: 13px; color: rgba(255,255,255,0.7); font-weight: 600; }
.driver-name-chip { padding: 6px 14px; background: rgba(255,255,255,0.1); border-radius: 100px; font-size: 13px; color: white; font-weight: 600; }
.driver-content { max-width: 900px; margin: 0 auto; padding: 28px 24px; }
  `]
})
export class DriverLayoutComponent implements OnInit {
  userName = '';
  constructor(private auth: AuthService, private router: Router) {}
  ngOnInit(): void { this.userName = this.auth.getCurrentUser()?.name || 'Driver'; }
  logout(): void { this.auth.logout(); }
}
