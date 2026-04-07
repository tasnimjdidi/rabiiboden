// src/app/components/enterprise/enterprise-layout.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ChatbotComponent } from '../shared/chatbot.component';

@Component({
  selector: 'app-enterprise-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ChatbotComponent],
  template: `
<div class="layout">
  <!-- SIDEBAR -->
  <aside class="sidebar" [class.collapsed]="sidebarCollapsed">
    <div class="sidebar-header">
      <div class="sidebar-logo" *ngIf="!sidebarCollapsed">
        <span>🚀</span>
        <span>Smart<strong>Delivery</strong></span>
      </div>
      <button class="collapse-btn" (click)="sidebarCollapsed = !sidebarCollapsed">
        {{ sidebarCollapsed ? '→' : '←' }}
      </button>
    </div>

    <nav class="sidebar-nav">
      <a routerLink="dashboard" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">📊</span>
        <span class="nav-label" *ngIf="!sidebarCollapsed">Dashboard</span>
      </a>
      <a routerLink="create-delivery" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">➕</span>
        <span class="nav-label" *ngIf="!sidebarCollapsed">Create Delivery</span>
      </a>
      <a routerLink="deliveries" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">📦</span>
        <span class="nav-label" *ngIf="!sidebarCollapsed">Deliveries</span>
      </a>
      <a routerLink="drivers" routerLinkActive="active" class="nav-item">
        <span class="nav-icon">🚗</span>
        <span class="nav-label" *ngIf="!sidebarCollapsed">Drivers</span>
      </a>
      <a routerLink="route-optimization" routerLinkActive="active" class="nav-item feature-item">
        <span class="nav-icon">🗺️</span>
        <span class="nav-label" *ngIf="!sidebarCollapsed">Route Opt.</span>
        <span class="feature-badge" *ngIf="!sidebarCollapsed">New</span>
      </a>
      <a routerLink="reports" routerLinkActive="active" class="nav-item feature-item">
        <span class="nav-icon">📈</span>
        <span class="nav-label" *ngIf="!sidebarCollapsed">Reports</span>
        <span class="feature-badge" *ngIf="!sidebarCollapsed">New</span>
      </a>
    </nav>

    <div class="sidebar-footer" *ngIf="!sidebarCollapsed">
      <div class="user-info">
        <div class="user-avatar">{{ userInitial }}</div>
        <div>
          <strong>{{ userName }}</strong>
          <span class="badge badge-enterprise">Enterprise</span>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm logout-btn" (click)="logout()">🚪 Logout</button>
    </div>
  </aside>

  <!-- MAIN -->
  <main class="main-content">
    <header class="top-bar">
      <div class="top-bar-left">
        <span class="page-breadcrumb">Enterprise Dashboard</span>
      </div>
      <div class="top-bar-right">
        <button class="btn btn-outline btn-sm" (click)="router.navigate(['/track'])">📍 Public Tracking</button>
        <div class="notification-btn" (click)="showNotifs = !showNotifs">
          🔔
          <span class="notif-dot"></span>
          <div class="notif-dropdown" *ngIf="showNotifs">
            <div class="notif-header">Notifications</div>
            <div class="notif-item">📦 Order #1003 is pending driver assignment</div>
            <div class="notif-item">🤖 Found 3 route optimizations</div>
            <div class="notif-item">✅ Order #1005 delivered successfully</div>
          </div>
        </div>
        <div class="user-chip">{{ userInitial }}</div>
      </div>
    </header>
    <div class="content-area">
      <router-outlet></router-outlet>
    </div>
  </main>

  <app-chatbot></app-chatbot>
</div>
  `,
  styles: [`
.layout { display: flex; min-height: 100vh; background: var(--surface); }

/* SIDEBAR */
.sidebar {
  width: var(--sidebar-width); flex-shrink: 0;
  background: var(--ink); display: flex; flex-direction: column;
  transition: width 0.25s ease; overflow: hidden;
  position: sticky; top: 0; height: 100vh;
}
.sidebar.collapsed { width: 64px; }

.sidebar-header {
  height: var(--header-height); display: flex; align-items: center;
  justify-content: space-between; padding: 0 16px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.sidebar-logo {
  display: flex; align-items: center; gap: 8px;
  font-family: var(--font-display); font-size: 16px; font-weight: 700; color: white;
}
.sidebar-logo strong { color: var(--accent); }
.sidebar-logo span:first-child { font-size: 20px; }
.collapse-btn {
  background: rgba(255,255,255,0.1); border: none; color: white;
  width: 28px; height: 28px; border-radius: 6px; cursor: pointer;
  font-size: 12px; display: flex; align-items: center; justify-content: center;
  transition: background 0.2s;
}
.collapse-btn:hover { background: rgba(255,255,255,0.2); }

.sidebar-nav { flex: 1; padding: 16px 8px; display: flex; flex-direction: column; gap: 4px; }
.nav-item {
  display: flex; align-items: center; gap: 12px;
  padding: 10px 12px; border-radius: var(--radius-sm);
  color: rgba(255,255,255,0.6); text-decoration: none;
  font-size: 14px; font-weight: 500; transition: all 0.2s;
  white-space: nowrap;
}
.nav-item:hover { background: rgba(255,255,255,0.08); color: white; }
.nav-item.active { background: rgba(255,77,28,0.2); color: white; border-left: 3px solid var(--accent); }
.nav-icon { font-size: 18px; flex-shrink: 0; }
.feature-badge {
  margin-left: auto; padding: 2px 7px; background: var(--accent);
  color: white; border-radius: 4px; font-size: 10px; font-weight: 800;
  letter-spacing: 0.05em;
}

.sidebar-footer {
  padding: 16px; border-top: 1px solid rgba(255,255,255,0.08);
  display: flex; flex-direction: column; gap: 12px;
}
.user-info { display: flex; align-items: center; gap: 10px; }
.user-avatar {
  width: 36px; height: 36px; border-radius: 50%; background: var(--accent);
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; color: white; font-size: 14px; flex-shrink: 0;
}
.user-info strong { display: block; font-size: 13px; font-weight: 700; color: white; margin-bottom: 3px; }
.logout-btn { color: rgba(255,255,255,0.5) !important; width: 100%; justify-content: center; }
.logout-btn:hover { color: white !important; }

/* MAIN */
.main-content { flex: 1; display: flex; flex-direction: column; min-width: 0; }

.top-bar {
  height: var(--header-height); background: white; border-bottom: 1px solid var(--border);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; position: sticky; top: 0; z-index: 50;
}
.page-breadcrumb { font-size: 13px; font-weight: 600; color: #64748B; }
.top-bar-right { display: flex; align-items: center; gap: 12px; }

.notification-btn {
  position: relative; cursor: pointer; font-size: 20px; padding: 4px;
  width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;
  border-radius: var(--radius-sm); transition: background 0.2s;
}
.notification-btn:hover { background: var(--surface); }
.notif-dot {
  position: absolute; top: 4px; right: 4px;
  width: 8px; height: 8px; border-radius: 50%; background: var(--accent);
  border: 2px solid white;
}
.notif-dropdown {
  position: absolute; top: calc(100% + 8px); right: 0;
  width: 280px; background: white; border: 1px solid var(--border);
  border-radius: var(--radius-md); box-shadow: var(--shadow-lg); z-index: 100;
  overflow: hidden; animation: fadeInUp 0.2s ease;
}
.notif-header { padding: 12px 16px; font-weight: 700; font-size: 13px; border-bottom: 1px solid var(--border); background: var(--surface); }
.notif-item { padding: 12px 16px; font-size: 13px; border-bottom: 1px solid var(--border); transition: background 0.15s; cursor: pointer; }
.notif-item:hover { background: var(--surface); }
.notif-item:last-child { border-bottom: none; }

.user-chip {
  width: 36px; height: 36px; border-radius: 50%; background: var(--accent);
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; color: white; font-size: 14px; cursor: pointer;
}

.content-area { flex: 1; padding: 28px; overflow-y: auto; }
  `]
})
export class EnterpriseLayoutComponent implements OnInit {
  sidebarCollapsed = false;
  showNotifs = false;
  userName = '';
  userInitial = '';

  constructor(private auth: AuthService, public router: Router) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    this.userName = user?.name || 'Enterprise';
    this.userInitial = this.userName.charAt(0).toUpperCase();
  }

  logout(): void { this.auth.logout(); }
}
