// src/app/components/enterprise/drivers.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../services/mock-data.service';
import { Driver, Delivery } from '../../models/models';

@Component({
  selector: 'app-drivers',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="animate-fade-up">
  <div class="page-header">
    <h1>Driver Management</h1>
    <p>Monitor driver performance and manage assignments.</p>
  </div>

  <div class="drivers-grid">
    <div class="driver-card" *ngFor="let d of drivers">
      <div class="driver-card-header">
        <div class="driver-big-avatar">{{ d.name.charAt(0) }}</div>
        <div class="driver-header-info">
          <h3>{{ d.name }}</h3>
          <span>{{ d.vehicle }}</span>
          <div class="status-row">
            <span [class]="'driver-status-badge status-' + d.status">
              {{ d.status === 'available' ? '🟢 Available' : d.status === 'busy' ? '🔵 On Route' : '⚫ Offline' }}
            </span>
          </div>
        </div>
        <select class="status-selector" [value]="d.status" (change)="changeStatus(d.id, $event)">
          <option value="available">Available</option>
          <option value="busy">Busy</option>
          <option value="offline">Offline</option>
        </select>
      </div>

      <div class="driver-stats-row">
        <div class="stat-item">
          <strong>{{ d.deliveriesCompleted }}</strong>
          <span>Deliveries</span>
        </div>
        <div class="stat-item">
          <strong>{{ d.rating }}⭐</strong>
          <span>Rating</span>
        </div>
        <div class="stat-item">
          <strong>{{ getDriverDeliveries(d.id).length }}</strong>
          <span>Active</span>
        </div>
        <div class="stat-item">
          <strong>{{ getSuccessRate(d) }}%</strong>
          <span>Success</span>
        </div>
      </div>

      <div class="driver-contact">
        <a [href]="'tel:' + d.phone" class="contact-btn">📞 {{ d.phone }}</a>
        <a [href]="'mailto:' + d.email" class="contact-btn">✉️ {{ d.email }}</a>
      </div>

      <div class="driver-deliveries" *ngIf="getDriverDeliveries(d.id).length > 0">
        <div class="delivery-mini" *ngFor="let del of getDriverDeliveries(d.id)">
          <span style="color:var(--accent);font-weight:700;font-size:13px">{{ del.trackingNumber }}</span>
          <span style="font-size:12px;color:#64748B;flex:1;margin:0 8px">{{ del.clientName }}</span>
          <span [class]="'badge badge-' + getStatusClass(del.status)">{{ getStatusLabel(del.status) }}</span>
        </div>
      </div>

      <div class="driver-location">
        <span>📍</span>
        <span>Last seen: {{ d.location }}</span>
        <button class="btn btn-outline btn-sm" (click)="simulateGPS(d)">Track Live 🗺️</button>
      </div>
    </div>
  </div>

  <div class="toast" *ngIf="toast">✅ {{ toast }}</div>
</div>
  `,
  styles: [`
.drivers-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px; }

.driver-card {
  background: white; border: 1px solid var(--border); border-radius: var(--radius-lg);
  padding: 24px; transition: box-shadow 0.2s;
}
.driver-card:hover { box-shadow: var(--shadow-md); }

.driver-card-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
.driver-big-avatar {
  width: 56px; height: 56px; border-radius: 50%; background: var(--ink); color: white;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-size: 22px; font-weight: 800; flex-shrink: 0;
}
.driver-header-info { flex: 1; }
.driver-header-info h3 { font-size: 17px; font-weight: 800; margin-bottom: 2px; }
.driver-header-info > span { font-size: 12px; color: #64748B; display: block; margin-bottom: 6px; }
.status-row { display: flex; gap: 8px; }
.driver-status-badge {
  padding: 3px 10px; border-radius: 100px; font-size: 12px; font-weight: 600;
}
.status-available { background: var(--green-soft); color: var(--green); }
.status-busy { background: var(--blue-soft); color: var(--blue); }
.status-offline { background: rgba(148,163,184,0.15); color: #64748B; }
.status-selector {
  padding: 5px 8px; border: 1px solid var(--border); border-radius: var(--radius-sm);
  font-size: 12px; font-family: var(--font-body); cursor: pointer; background: white;
  outline: none; align-self: flex-start;
}

.driver-stats-row {
  display: grid; grid-template-columns: repeat(4, 1fr);
  background: var(--surface); border-radius: var(--radius-md); padding: 14px;
  margin-bottom: 16px; gap: 8px;
}
.stat-item { text-align: center; }
.stat-item strong { display: block; font-family: var(--font-display); font-size: 18px; font-weight: 800; }
.stat-item span { font-size: 11px; color: #94A3B8; font-weight: 500; }

.driver-contact { display: flex; gap: 8px; margin-bottom: 14px; flex-wrap: wrap; }
.contact-btn {
  padding: 6px 12px; background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-sm); font-size: 12px; color: var(--ink); text-decoration: none;
  transition: all 0.15s;
}
.contact-btn:hover { background: var(--ink); color: white; }

.driver-deliveries {
  border: 1px solid var(--border); border-radius: var(--radius-md); padding: 10px;
  margin-bottom: 14px; display: flex; flex-direction: column; gap: 6px;
}
.delivery-mini { display: flex; align-items: center; padding: 4px 0; }

.driver-location {
  display: flex; align-items: center; gap: 8px; font-size: 12px; color: #94A3B8;
  padding-top: 12px; border-top: 1px solid var(--border);
}
.driver-location span:nth-child(2) { flex: 1; }

.toast { animation: slideInRight 0.3s ease; }
  `]
})
export class DriversComponent implements OnInit {
  drivers: Driver[] = [];
  allDeliveries: Delivery[] = [];
  toast = '';

  constructor(private mockData: MockDataService) {}

  ngOnInit(): void {
    this.drivers = this.mockData.getDrivers();
    this.allDeliveries = this.mockData.getDeliveries();
  }

  getDriverDeliveries(driverId: string): Delivery[] {
    return this.allDeliveries.filter(d => d.driverId === driverId && d.status !== 'delivered' && d.status !== 'cancelled');
  }

  getSuccessRate(driver: Driver): number {
    return Math.round(92 + driver.rating * 1.2);
  }

  changeStatus(driverId: string, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as Driver['status'];
    this.mockData.updateDriverStatus(driverId, status);
    this.drivers = this.mockData.getDrivers();
    this.showToast('Driver status updated');
  }

  simulateGPS(driver: Driver): void {
    this.showToast(`📍 Tracking ${driver.name} — Live GPS simulation active`);
  }

  showToast(msg: string): void { this.toast = msg; setTimeout(() => this.toast = '', 3000); }

  getStatusClass(s: string): string {
    const m: Record<string,string> = { pending:'pending', assigned:'transit', in_transit:'transit', delivered:'delivered' };
    return m[s] || 'pending';
  }
  getStatusLabel(s: string): string {
    const m: Record<string,string> = { pending:'Pending', assigned:'Assigned', in_transit:'In Transit', delivered:'Delivered' };
    return m[s] || s;
  }
}
