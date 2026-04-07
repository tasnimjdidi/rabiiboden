// src/app/components/enterprise/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { Delivery, Driver } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
<div class="animate-fade-up">
  <div class="page-header">
    <h1>Dashboard</h1>
    <p>Welcome back! Here's what's happening today.</p>
  </div>

  <!-- METRIC CARDS -->
  <div class="metric-grid">
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--accent-soft)">📦</div>
      <div class="metric-value" style="color:var(--accent)">{{ totalDeliveries }}</div>
      <div class="metric-label">Total Deliveries</div>
      <div class="metric-change">↑ +12% this week</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:rgba(148,163,184,0.15)">⏳</div>
      <div class="metric-value" style="color:#64748B">{{ pendingCount }}</div>
      <div class="metric-label">Pending</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--blue-soft)">🚚</div>
      <div class="metric-value" style="color:var(--blue)">{{ inTransitCount }}</div>
      <div class="metric-label">In Transit</div>
      <div class="metric-change" style="color:var(--blue)">Live tracking</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--green-soft)">✅</div>
      <div class="metric-value" style="color:var(--green)">{{ deliveredCount }}</div>
      <div class="metric-label">Delivered</div>
      <div class="metric-change">↑ 98% success rate</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--purple-soft)">⏱️</div>
      <div class="metric-value" style="color:var(--purple)">2.4h</div>
      <div class="metric-label">Avg Delivery Time</div>
      <div class="metric-change">↓ 15 min improvement</div>
    </div>
  </div>

  <!-- QUICK ACTIONS -->
  <div class="quick-actions">
    <a routerLink="../create-delivery" class="action-card accent-action">
      <span>➕</span>
      <div><strong>New Delivery</strong><p>Create & assign now</p></div>
    </a>
    <a routerLink="../route-optimization" class="action-card opt-action">
      <span>🤖</span>
      <div><strong>Optimize Routes</strong><p>Save time & fuel</p></div>
    </a>
    <a routerLink="../reports" class="action-card report-action">
      <span>📊</span>
      <div><strong>Reports</strong><p>Generate insights</p></div>
    </a>
    <a routerLink="../drivers" class="action-card driver-action">
      <span>🚗</span>
      <div><strong>Manage Drivers</strong><p>{{ availableDrivers }} available</p></div>
    </a>
  </div>

  <div class="dashboard-grid">
    <!-- RECENT DELIVERIES -->
    <div class="card">
      <div class="section-title">
        <span>📦</span> Recent Deliveries
        <a routerLink="../deliveries" style="margin-left:auto;font-size:13px;color:var(--accent);font-weight:600">View all →</a>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Tracking</th>
              <th>Client</th>
              <th>Route</th>
              <th>Driver</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let d of recentDeliveries">
              <td><strong style="color:var(--accent)">{{ d.trackingNumber }}</strong></td>
              <td>{{ d.clientName }}</td>
              <td style="font-size:12px;color:#64748B">
                {{ d.pickupAddress.split(',')[1]?.trim() || d.pickupAddress.substring(0,15) }}
                →
                {{ d.deliveryAddress.split(',')[1]?.trim() || d.deliveryAddress.substring(0,15) }}
              </td>
              <td>{{ d.driverName || '—' }}</td>
              <td><span [class]="'badge badge-' + getStatusClass(d.status)">{{ getStatusLabel(d.status) }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- DRIVER STATUS -->
    <div class="card">
      <div class="section-title"><span>🚗</span> Driver Status</div>
      <div class="driver-list">
        <div class="driver-row" *ngFor="let drv of drivers">
          <div class="driver-avatar">{{ drv.name.charAt(0) }}</div>
          <div class="driver-info">
            <strong>{{ drv.name }}</strong>
            <span style="font-size:12px;color:#64748B">{{ drv.vehicle }} · {{ drv.location }}</span>
          </div>
          <div class="driver-stats">
            <span style="font-size:12px;color:#64748B">{{ drv.deliveriesCompleted }} deliveries</span>
            <span [class]="'badge badge-' + drv.status">{{ drv.status }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- INSIGHT BANNER -->
  <div class="info-banner">
    <div class="info-banner-icon">🤖</div>
    <div class="info-banner-content">
      <strong>Insight</strong>
      <p>Route optimization available for today's 3 pending deliveries. Estimated savings: 42 minutes and 15 DT in fuel costs.</p>
    </div>
    <a routerLink="../route-optimization" class="btn btn-primary btn-sm">Optimize Now →</a>
  </div>
</div>
  `,
  styles: [`
.quick-actions {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px;
}
.action-card {
  display: flex; align-items: center; gap: 12px; padding: 16px;
  border-radius: var(--radius-md); text-decoration: none; border: 1px solid var(--border);
  transition: all 0.2s; background: white;
}
.action-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
.action-card > span { font-size: 28px; }
.action-card strong { display: block; font-size: 14px; font-weight: 700; color: var(--ink); margin-bottom: 2px; }
.action-card p { font-size: 12px; color: #64748B; }
.accent-action { border-color: var(--accent); background: var(--accent-soft); }
.opt-action { border-color: var(--purple); background: var(--purple-soft); }
.report-action { border-color: var(--blue); background: var(--blue-soft); }
.driver-action { border-color: var(--green); background: var(--green-soft); }

.dashboard-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; margin-bottom: 24px; }

.driver-list { display: flex; flex-direction: column; gap: 0; }
.driver-row {
  display: flex; align-items: center; gap: 12px; padding: 14px 0;
  border-bottom: 1px solid var(--border);
}
.driver-row:last-child { border-bottom: none; }
.driver-avatar {
  width: 38px; height: 38px; border-radius: 50%; background: var(--ink);
  color: white; display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 15px; flex-shrink: 0;
}
.driver-info { flex: 1; }
.driver-info strong { display: block; font-size: 14px; font-weight: 700; }
.driver-stats { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.badge-available { background: var(--green-soft); color: var(--green); }
.badge-busy { background: var(--blue-soft); color: var(--blue); }
.badge-offline { background: rgba(148,163,184,0.15); color: #64748B; }

.info-banner {
  display: flex; align-items: center; gap: 16px; padding: 20px 24px;
  background: linear-gradient(135deg, var(--ink) 0%, #1a2a4a 100%);
  border-radius: var(--radius-lg); color: white;
}
.info-banner-icon { font-size: 32px; }
.info-banner-content { flex: 1; }
.info-banner-content strong { display: block; font-size: 15px; font-weight: 700; color: white; margin-bottom: 4px; }
.info-banner-content p { font-size: 13px; opacity: 0.7; }

@media (max-width: 1024px) {
  .quick-actions { grid-template-columns: repeat(2, 1fr); }
  .dashboard-grid { grid-template-columns: 1fr; }
}
  `]
})
export class DashboardComponent implements OnInit {
  deliveries: Delivery[] = [];
  drivers: any[] = [];
  recentDeliveries: Delivery[] = [];
  totalDeliveries = 0; pendingCount = 0; inTransitCount = 0; deliveredCount = 0;
  availableDrivers = 0;

  constructor(private mockData: MockDataService) {}

  ngOnInit(): void {
    this.deliveries = this.mockData.getDeliveries();
    this.drivers = this.mockData.getDrivers();
    this.totalDeliveries = this.deliveries.length;
    this.pendingCount = this.deliveries.filter(d => d.status === 'pending').length;
    this.inTransitCount = this.deliveries.filter(d => d.status === 'in_transit' || d.status === 'assigned').length;
    this.deliveredCount = this.deliveries.filter(d => d.status === 'delivered').length;
    this.availableDrivers = this.drivers.filter(d => d.status === 'available').length;
    this.recentDeliveries = this.deliveries.slice(0, 5);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = { pending: 'pending', assigned: 'transit', in_transit: 'transit', delivered: 'delivered', cancelled: 'cancelled' };
    return map[status] || 'pending';
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = { pending: 'Pending', assigned: 'Assigned', in_transit: 'In Transit', delivered: 'Delivered', cancelled: 'Cancelled' };
    return map[status] || status;
  }
}
