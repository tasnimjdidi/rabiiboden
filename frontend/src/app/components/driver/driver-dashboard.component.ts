// src/app/components/driver/driver-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../services/mock-data.service';
import { AuthService } from '../../services/auth.service';
import { Delivery, Driver } from '../../models/models';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="animate-fade-up">
  <!-- DRIVER PROFILE -->
  <div class="driver-profile-card">
    <div class="profile-avatar">{{ driverInfo?.name?.charAt(0) || 'D' }}</div>
    <div class="profile-info">
      <h2>{{ driverInfo?.name || currentUser?.name }}</h2>
      <div class="profile-meta">
        <span>🚗 {{ driverInfo?.vehicle || 'Vehicle' }}</span>
        <span>⭐ {{ driverInfo?.rating || '4.8' }} rating</span>
        <span>📦 {{ driverInfo?.deliveriesCompleted || 0 }} completed</span>
      </div>
    </div>
    <div class="profile-status">
      <div class="status-indicator" [class]="'status-' + (driverInfo?.status || 'available')">
        {{ driverInfo?.status === 'available' ? '🟢 Available' : driverInfo?.status === 'busy' ? '🔵 On Route' : '⚫ Offline' }}
      </div>
      <button class="btn btn-outline btn-sm" (click)="toggleStatus()">Toggle Status</button>
    </div>
  </div>

  <!-- TODAY STATS -->
  <div class="metric-grid" style="margin-bottom:24px">
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--blue-soft)">📋</div>
      <div class="metric-value" style="color:var(--blue)">{{ myDeliveries.length }}</div>
      <div class="metric-label">Assigned Today</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--amber-soft)">🚚</div>
      <div class="metric-value" style="color:var(--amber)">{{ activeDeliveries.length }}</div>
      <div class="metric-label">In Progress</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--green-soft)">✅</div>
      <div class="metric-value" style="color:var(--green)">{{ completedToday }}</div>
      <div class="metric-label">Completed Today</div>
    </div>
    <div class="metric-card">
      <div class="metric-icon" style="background:var(--purple-soft)">⭐</div>
      <div class="metric-value" style="color:var(--purple)">{{ driverInfo?.rating || '4.8' }}</div>
      <div class="metric-label">Rating</div>
    </div>
  </div>

  <!-- GPS BANNER -->
  <div class="gps-banner" [class.active]="gpsActive">
    <div class="gps-left">
      <span class="gps-icon" [class.pulse]="gpsActive">📍</span>
      <div>
        <strong>{{ gpsActive ? 'GPS Location Active' : 'GPS Location Sharing' }}</strong>
        <p>{{ gpsActive ? 'Your location is being shared with dispatch and clients.' : 'Share your location with dispatch for real-time tracking.' }}</p>
      </div>
    </div>
    <button class="btn btn-sm" [class]="gpsActive ? 'btn-outline' : 'btn-primary'" (click)="toggleGPS()">
      {{ gpsActive ? '🛑 Stop Sharing' : '📍 Share Location' }}
    </button>
  </div>

  <!-- DELIVERIES -->
  <div class="section-title"><span>📦</span> My Deliveries</div>

  <div class="delivery-cards-list">
    <div class="delivery-driver-card" *ngFor="let d of myDeliveries">
      <div class="delivery-card-header">
        <div class="delivery-tracking-info">
          <strong class="tracking-tag">{{ d.trackingNumber }}</strong>
          <span [class]="'badge badge-' + getStatusClass(d.status)">{{ getStatusLabel(d.status) }}</span>
        </div>
        <span class="delivery-time" *ngIf="d.estimatedDelivery">
          ETA: {{ d.estimatedDelivery | date:'HH:mm' }}
        </span>
      </div>

      <div class="delivery-client-row">
        <div class="client-avatar">{{ d.clientName.charAt(0) }}</div>
        <div>
          <strong>{{ d.clientName }}</strong>
          <a [href]="'tel:' + d.clientPhone" class="client-phone">📞 {{ d.clientPhone }}</a>
        </div>
      </div>

      <div class="delivery-route">
        <div class="route-item pickup">
          <span class="route-dot pickup-dot">P</span>
          <div>
            <span class="route-type">Pickup</span>
            <strong>{{ d.pickupAddress }}</strong>
          </div>
        </div>
        <div class="route-connector">↓</div>
        <div class="route-item delivery-dest">
          <span class="route-dot delivery-dot">D</span>
          <div>
            <span class="route-type">Deliver to</span>
            <strong>{{ d.deliveryAddress }}</strong>
          </div>
        </div>
      </div>

      <div class="package-info">
        📦 {{ d.packageDescription }}
        <span *ngIf="d.notes" style="color:#64748B"> · {{ d.notes }}</span>
      </div>

      <div class="delivery-actions">
        <button class="btn btn-outline btn-sm" *ngIf="d.status === 'assigned'" (click)="updateStatus(d, 'pending')">
          ↩ Unaccept
        </button>
        <button class="btn btn-blue btn-sm" *ngIf="d.status === 'pending'" (click)="updateStatus(d, 'assigned')">
          ✅ Accept Delivery
        </button>
        <button class="btn btn-primary btn-sm" *ngIf="d.status === 'assigned'" (click)="updateStatus(d, 'in_transit')">
          🚀 Start Delivery
        </button>
        <button class="btn btn-green btn-sm" *ngIf="d.status === 'in_transit'" (click)="updateStatus(d, 'delivered')">
          ✅ Mark Delivered
        </button>
        <button class="btn btn-outline btn-sm" (click)="simulateNav(d)">
          🗺️ Navigate
        </button>
        <span *ngIf="d.status === 'delivered'" style="color:var(--green);font-weight:700;font-size:13px">✅ Completed!</span>
      </div>
    </div>

    <div class="empty-state" *ngIf="myDeliveries.length === 0">
      <span>🎉</span>
      <h3>No deliveries assigned</h3>
      <p>You have no deliveries at this time. Check back soon!</p>
    </div>
  </div>

  <div class="toast" *ngIf="toast">✅ {{ toast }}</div>
</div>
  `,
  styles: [`
.driver-profile-card {
  background: var(--ink); border-radius: var(--radius-xl); padding: 24px;
  display: flex; align-items: center; gap: 16px; margin-bottom: 24px; flex-wrap: wrap;
}
.profile-avatar {
  width: 64px; height: 64px; border-radius: 50%; background: var(--accent);
  color: white; display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 26px; font-weight: 800; flex-shrink: 0;
}
.profile-info { flex: 1; }
.profile-info h2 { font-size: 22px; font-weight: 800; color: white; margin-bottom: 6px; }
.profile-meta { display: flex; gap: 14px; flex-wrap: wrap; }
.profile-meta span { font-size: 13px; color: rgba(255,255,255,0.6); }
.profile-status { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
.status-indicator { padding: 6px 14px; border-radius: 100px; font-size: 13px; font-weight: 700; }
.status-available { background: var(--green-soft); color: var(--green); }
.status-busy { background: var(--blue-soft); color: var(--blue); }
.status-offline { background: rgba(148,163,184,0.15); color: #94A3B8; }

.gps-banner {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  padding: 16px 20px; background: white; border: 1px solid var(--border);
  border-radius: var(--radius-md); margin-bottom: 24px; transition: all 0.3s;
}
.gps-banner.active { border-color: var(--green); background: var(--green-soft); }
.gps-left { display: flex; align-items: center; gap: 12px; }
.gps-icon { font-size: 24px; }
.gps-icon.pulse { animation: pulse 1.5s infinite; }
.gps-left strong { display: block; font-size: 14px; font-weight: 700; }
.gps-left p { font-size: 12px; color: #64748B; }

.delivery-cards-list { display: flex; flex-direction: column; gap: 16px; }

.delivery-driver-card {
  background: white; border: 1px solid var(--border);
  border-radius: var(--radius-lg); padding: 20px;
  transition: box-shadow 0.2s;
}
.delivery-driver-card:hover { box-shadow: var(--shadow-md); }

.delivery-card-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 14px;
}
.delivery-tracking-info { display: flex; align-items: center; gap: 10px; }
.tracking-tag { font-family: var(--font-display); font-size: 20px; font-weight: 800; color: var(--accent); }
.delivery-time { font-size: 13px; color: var(--blue); font-weight: 700; }

.delivery-client-row {
  display: flex; align-items: center; gap: 10px; margin-bottom: 14px;
  padding-bottom: 14px; border-bottom: 1px solid var(--border);
}
.client-avatar {
  width: 38px; height: 38px; border-radius: 50%; background: var(--surface);
  border: 1px solid var(--border); display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 16px;
}
.client-phone { display: block; font-size: 12px; color: var(--blue); text-decoration: none; }
.client-phone:hover { text-decoration: underline; }

.delivery-route { padding: 14px 0; border-bottom: 1px solid var(--border); margin-bottom: 12px; }
.route-item { display: flex; gap: 10px; align-items: flex-start; }
.route-connector { font-size: 18px; color: #CBD5E1; margin: 4px 0 4px 12px; }
.route-dot {
  width: 28px; height: 28px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 800; flex-shrink: 0; color: white;
}
.pickup-dot { background: var(--blue); }
.delivery-dot { background: var(--green); }
.route-type { font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #94A3B8; display: block; }
.route-item strong { font-size: 13px; display: block; margin-top: 2px; }

.package-info { font-size: 13px; color: #475569; margin-bottom: 14px; }

.delivery-actions {
  display: flex; gap: 8px; flex-wrap: wrap;
  padding-top: 14px; border-top: 1px solid var(--border);
}

.empty-state { text-align: center; padding: 48px; background: white; border-radius: var(--radius-lg); border: 1px solid var(--border); }
.empty-state span { font-size: 40px; display: block; margin-bottom: 12px; }
.empty-state h3 { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
.empty-state p { color: #64748B; font-size: 14px; }
.toast { animation: slideInRight 0.3s ease; }
  `]
})
export class DriverDashboardComponent implements OnInit {
  currentUser: any;
  driverInfo: Driver | undefined;
  myDeliveries: Delivery[] = [];
  activeDeliveries: Delivery[] = [];
  completedToday = 0;
  gpsActive = false;
  toast = '';

  constructor(private mockData: MockDataService, private auth: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();
    const drivers = this.mockData.getDrivers();
    this.driverInfo = drivers.find(d => d.email === this.currentUser?.email);
    if (this.driverInfo) {
      this.myDeliveries = this.mockData.getDeliveriesByDriver(this.driverInfo.id);
      this.activeDeliveries = this.myDeliveries.filter(d => d.status === 'in_transit' || d.status === 'assigned');
      this.completedToday = this.mockData.getDeliveries().filter(d => d.driverId === this.driverInfo?.id && d.status === 'delivered').length;
    }
  }

  toggleStatus(): void {
    if (!this.driverInfo) return;
    const nextStatus = this.driverInfo.status === 'available' ? 'offline' : 'available';
    this.mockData.updateDriverStatus(this.driverInfo.id, nextStatus);
    const drivers = this.mockData.getDrivers();
    this.driverInfo = drivers.find(d => d.id === this.driverInfo?.id);
    this.showToast(`Status updated to ${nextStatus}`);
  }

  toggleGPS(): void {
    this.gpsActive = !this.gpsActive;
    this.showToast(this.gpsActive ? '📍 GPS location sharing activated' : 'GPS sharing stopped');
  }

  updateStatus(delivery: Delivery, status: string): void {
    this.mockData.updateDeliveryStatus(delivery.id, status as any);
    this.ngOnInit();
    const labels: Record<string,string> = { assigned: 'Accepted', in_transit: 'Delivery started!', delivered: '✅ Marked as Delivered', pending: 'Delivery unaccepted' };
    this.showToast(labels[status] || `Status updated`);
  }

  simulateNav(delivery: Delivery): void {
    this.showToast(`🗺️ Navigation started to ${delivery.deliveryAddress}`);
  }

  showToast(msg: string): void { this.toast = msg; setTimeout(() => this.toast = '', 3000); }

  getStatusClass(s: string): string {
    const m: Record<string,string> = { pending:'pending', assigned:'transit', in_transit:'transit', delivered:'delivered' }; return m[s] || 'pending';
  }
  getStatusLabel(s: string): string {
    const m: Record<string,string> = { pending:'Pending', assigned:'Accepted', in_transit:'In Transit', delivered:'Delivered' }; return m[s] || s;
  }
}
