// src/app/components/client/client-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { AuthService } from '../../services/auth.service';
import { Delivery } from '../../models/models';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="animate-fade-up">
  <!-- WELCOME -->
  <div class="client-welcome">
    <div class="welcome-left">
      <h1>Welcome back, {{ userName }}! 👋</h1>
      <p>Track your deliveries and stay up to date on package status.</p>
    </div>
    <button class="btn btn-primary" (click)="router.navigate(['/track'])">📍 Track a Package</button>
  </div>

  <!-- QUICK TRACK -->
  <div class="quick-track-bar card">
    <span>🔍</span>
    <input type="text" [(ngModel)]="quickTrack" class="form-control" placeholder="Quick track — enter tracking number" style="flex:1" (keyup.enter)="goTrack()" />
    <button class="btn btn-primary btn-sm" (click)="goTrack()">Track</button>
  </div>

  <!-- STATS -->
  <div class="metric-grid">
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--accent-soft)">📦</div>
      <div class="metric-value" style="color:var(--accent)">{{ allDeliveries.length }}</div>
      <div class="metric-label">Total Orders</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--blue-soft)">🚚</div>
      <div class="metric-value" style="color:var(--blue)">{{ inTransitCount }}</div>
      <div class="metric-label">In Transit</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--green-soft)">✅</div>
      <div class="metric-value" style="color:var(--green)">{{ deliveredCount }}</div>
      <div class="metric-label">Delivered</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:rgba(148,163,184,0.15)">⏳</div>
      <div class="metric-value" style="color:#64748B">{{ pendingCount }}</div>
      <div class="metric-label">Pending</div>
    </div>
  </div>

  <!-- ACTIVE DELIVERIES -->
  <div *ngIf="activeDeliveries.length > 0">
    <div class="section-title"><span>🚚</span> Active Deliveries</div>
    <div class="active-delivery-cards">
      <div class="active-card" *ngFor="let d of activeDeliveries">
        <div class="active-card-header">
          <strong class="active-tracking">{{ d.trackingNumber }}</strong>
          <span [class]="'badge badge-' + getStatusClass(d.status)">{{ getStatusLabel(d.status) }}</span>
        </div>
        <div class="active-route">
          <span class="route-from">📍 {{ shortenAddr(d.pickupAddress) }}</span>
          <span class="route-to-arrow">→</span>
          <span class="route-to">🏠 {{ shortenAddr(d.deliveryAddress) }}</span>
        </div>
        <div class="active-progress">
          <div class="progress-mini">
            <div class="mini-step" [class.done]="true">●</div>
            <div class="mini-line" [class.done]="d.status !== 'pending'"></div>
            <div class="mini-step" [class.done]="d.status !== 'pending'">●</div>
            <div class="mini-line" [class.done]="d.status === 'in_transit' || d.status === 'delivered'"></div>
            <div class="mini-step" [class.done]="d.status === 'in_transit' || d.status === 'delivered'">●</div>
            <div class="mini-line" [class.done]="d.status === 'delivered'"></div>
            <div class="mini-step" [class.done]="d.status === 'delivered'">●</div>
          </div>
          <div class="progress-labels">
            <span>Created</span><span>Assigned</span><span>Transit</span><span>Delivered</span>
          </div>
        </div>
        <div class="active-footer">
          <div *ngIf="d.driverName">
            <span>🚗 Driver: <strong>{{ d.driverName }}</strong></span>
          </div>
          <div *ngIf="d.estimatedDelivery && d.status === 'in_transit'">
            <span>⏱️ ETA: <strong style="color:var(--blue)">{{ d.estimatedDelivery | date:'HH:mm' }}</strong></span>
          </div>
          <button class="btn btn-outline btn-sm" (click)="trackDelivery(d.trackingNumber)">View Details →</button>
        </div>
      </div>
    </div>
  </div>

  <!-- ALL DELIVERIES -->
  <div class="section-title" style="margin-top:28px"><span>📋</span> All My Deliveries</div>
  <div class="card" style="padding:0">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Tracking</th>
            <th>Description</th>
            <th>From</th>
            <th>To</th>
            <th>Driver</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let d of allDeliveries">
            <td><strong style="color:var(--accent)">{{ d.trackingNumber }}</strong></td>
            <td style="font-size:13px">{{ d.packageDescription.substring(0, 25) }}...</td>
            <td style="font-size:12px;color:#64748B">{{ shortenAddr(d.pickupAddress) }}</td>
            <td style="font-size:12px;color:#64748B">{{ shortenAddr(d.deliveryAddress) }}</td>
            <td style="font-size:13px">{{ d.driverName || '—' }}</td>
            <td><span [class]="'badge badge-' + getStatusClass(d.status)">{{ getStatusLabel(d.status) }}</span></td>
            <td>
              <button class="btn btn-outline btn-sm" (click)="trackDelivery(d.trackingNumber)">Track →</button>
            </td>
          </tr>
          <tr *ngIf="allDeliveries.length === 0">
            <td colspan="7" style="text-align:center;padding:32px;color:#94A3B8">No deliveries found</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
  `,
  styles: [`
.client-welcome {
  display: flex; justify-content: space-between; align-items: flex-start;
  margin-bottom: 24px; flex-wrap: wrap; gap: 16px;
}
.client-welcome h1 { font-size: 26px; font-weight: 800; margin-bottom: 4px; }
.client-welcome p { color: #64748B; font-size: 14px; }

.quick-track-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; }
.quick-track-bar span { font-size: 20px; }

.active-delivery-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; margin-bottom: 28px; }
.active-card { background: white; border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 20px; transition: box-shadow 0.2s; }
.active-card:hover { box-shadow: var(--shadow-md); }
.active-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.active-tracking { font-family: var(--font-display); font-size: 22px; font-weight: 800; color: var(--accent); }
.active-route { display: flex; align-items: center; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; font-size: 13px; }
.route-from { color: #64748B; } .route-to-arrow { color: #CBD5E1; } .route-to { color: #64748B; }

.progress-mini { display: flex; align-items: center; margin-bottom: 6px; }
.mini-step { font-size: 10px; color: #CBD5E1; transition: color 0.3s; }
.mini-step.done { color: var(--green); }
.mini-line { flex: 1; height: 2px; background: #E2E8F0; margin: 0 4px; transition: background 0.3s; }
.mini-line.done { background: var(--green); }
.progress-labels { display: flex; justify-content: space-between; font-size: 10px; color: #94A3B8; }

.active-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); font-size: 13px; flex-wrap: wrap; gap: 8px; }
  `]
})
export class ClientDashboardComponent implements OnInit {
  userName = '';
  allDeliveries: Delivery[] = [];
  activeDeliveries: Delivery[] = [];
  inTransitCount = 0; deliveredCount = 0; pendingCount = 0;
  quickTrack = '';

  constructor(private mockData: MockDataService, private auth: AuthService, public router: Router) {}

  ngOnInit(): void {
    this.userName = this.auth.getCurrentUser()?.name || 'Client';
    this.allDeliveries = this.mockData.getDeliveries();
    this.activeDeliveries = this.allDeliveries.filter(d => d.status !== 'delivered' && d.status !== 'cancelled');
    this.inTransitCount = this.allDeliveries.filter(d => d.status === 'in_transit' || d.status === 'assigned').length;
    this.deliveredCount = this.allDeliveries.filter(d => d.status === 'delivered').length;
    this.pendingCount = this.allDeliveries.filter(d => d.status === 'pending').length;
  }

  goTrack(): void {
    if (this.quickTrack.trim()) this.router.navigate(['/track'], { queryParams: { id: this.quickTrack.trim() } });
  }

  trackDelivery(trackingNumber: string): void {
    this.router.navigate(['/track'], { queryParams: { id: trackingNumber } });
  }

  shortenAddr(addr: string): string {
    const p = addr.split(','); return p.length > 1 ? p.slice(-2).join(',').trim() : addr.substring(0, 20);
  }

  getStatusClass(s: string): string {
    const m: Record<string,string> = { pending:'pending', assigned:'transit', in_transit:'transit', delivered:'delivered', cancelled:'cancelled' }; return m[s] || 'pending';
  }
  getStatusLabel(s: string): string {
    const m: Record<string,string> = { pending:'Pending', assigned:'Driver Assigned', in_transit:'In Transit', delivered:'Delivered', cancelled:'Cancelled' }; return m[s] || s;
  }
}
