// src/app/components/enterprise/deliveries.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MockDataService } from '../../services/mock-data.service';
import { Delivery, DeliveryStatus } from '../../models/models';

@Component({
  selector: 'app-deliveries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="animate-fade-up">
  <div class="page-header">
    <h1>Delivery Management</h1>
    <p>Track and manage all deliveries in real-time.</p>
  </div>

  <!-- FILTERS -->
  <div class="filter-bar card">
    <div class="filter-group">
      <input type="text" [(ngModel)]="searchTerm" (ngModelChange)="applyFilters()" placeholder="🔍 Search by tracking, client, address..." class="form-control search-input" />
    </div>
    <div class="filter-group">
      <select [(ngModel)]="statusFilter" (ngModelChange)="applyFilters()" class="form-control filter-select">
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="assigned">Assigned</option>
        <option value="in_transit">In Transit</option>
        <option value="delivered">Delivered</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
    <div class="filter-stats">
      <span>{{ filteredDeliveries.length }} result(s)</span>
    </div>
  </div>

  <!-- STATUS TABS -->
  <div class="status-tabs">
    <button class="status-tab" [class.active]="statusFilter === ''" (click)="statusFilter = ''; applyFilters()">
      All <span class="tab-count">{{ allDeliveries.length }}</span>
    </button>
    <button class="status-tab" [class.active]="statusFilter === 'pending'" (click)="statusFilter = 'pending'; applyFilters()">
      ⏳ Pending <span class="tab-count pending">{{ getCount('pending') }}</span>
    </button>
    <button class="status-tab" [class.active]="statusFilter === 'in_transit'" (click)="statusFilter = 'in_transit'; applyFilters()">
      🚚 In Transit <span class="tab-count transit">{{ getCount('in_transit') + getCount('assigned') }}</span>
    </button>
    <button class="status-tab" [class.active]="statusFilter === 'delivered'" (click)="statusFilter = 'delivered'; applyFilters()">
      ✅ Delivered <span class="tab-count delivered">{{ getCount('delivered') }}</span>
    </button>
  </div>

  <!-- TABLE -->
  <div class="card" style="padding:0">
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Tracking #</th>
            <th>Client</th>
            <th>From</th>
            <th>To</th>
            <th>Package</th>
            <th>Driver</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let d of filteredDeliveries" class="delivery-row">
            <td><strong style="color:var(--accent)">{{ d.trackingNumber }}</strong></td>
            <td>
              <div class="client-cell">
                <strong>{{ d.clientName }}</strong>
                <span>{{ d.clientPhone }}</span>
              </div>
            </td>
            <td style="font-size:13px;color:#64748B;max-width:140px">{{ shortenAddr(d.pickupAddress) }}</td>
            <td style="font-size:13px;color:#64748B;max-width:140px">{{ shortenAddr(d.deliveryAddress) }}</td>
            <td style="font-size:13px;max-width:130px">{{ d.packageDescription.substring(0, 30) }}{{ d.packageDescription.length > 30 ? '...' : '' }}</td>
            <td>
              <div class="driver-chip" *ngIf="d.driverName">
                <span class="driver-initial">{{ d.driverName.charAt(0) }}</span>
                {{ d.driverName.split(' ')[0] }}
              </div>
              <span *ngIf="!d.driverName" style="color:#94A3B8;font-size:13px">Unassigned</span>
            </td>
            <td>
              <span [class]="'badge badge-' + getStatusClass(d.status)">{{ getStatusLabel(d.status) }}</span>
            </td>
            <td style="font-size:12px;color:#94A3B8">{{ d.createdAt | date:'MMM d, HH:mm' }}</td>
            <td>
              <div class="action-btns">
                <select class="status-select" [value]="d.status" (change)="updateStatus(d.id, $event)">
                  <option value="pending">Pending</option>
                  <option value="assigned">Assigned</option>
                  <option value="in_transit">In Transit</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </td>
          </tr>
          <tr *ngIf="filteredDeliveries.length === 0">
            <td colspan="9" style="text-align:center;padding:40px;color:#94A3B8">No deliveries found</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- TOAST -->
  <div class="toast" *ngIf="toast">✅ {{ toast }}</div>
</div>
  `,
  styles: [`
.filter-bar {
  display: flex; align-items: center; gap: 12px; margin-bottom: 16px; flex-wrap: wrap;
}
.search-input { min-width: 280px; flex: 1; }
.filter-select { min-width: 150px; }
.filter-stats { font-size: 13px; color: #64748B; white-space: nowrap; }

.status-tabs { display: flex; gap: 4px; margin-bottom: 16px; flex-wrap: wrap; }
.status-tab {
  padding: 8px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border);
  background: white; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.15s;
  display: flex; align-items: center; gap: 6px;
}
.status-tab:hover { border-color: var(--ink); }
.status-tab.active { background: var(--ink); color: white; border-color: var(--ink); }
.tab-count {
  padding: 1px 7px; border-radius: 100px; font-size: 11px;
  background: var(--surface); color: #64748B;
}
.tab-count.pending { background: rgba(148,163,184,0.2); color: #64748B; }
.tab-count.transit { background: var(--blue-soft); color: var(--blue); }
.tab-count.delivered { background: var(--green-soft); color: var(--green); }
.status-tab.active .tab-count { background: rgba(255,255,255,0.2); color: white; }

.client-cell strong { display: block; font-size: 13px; }
.client-cell span { font-size: 11px; color: #94A3B8; }

.driver-chip {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 500;
}
.driver-initial {
  width: 24px; height: 24px; border-radius: 50%; background: var(--ink);
  color: white; display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700;
}

.action-btns { display: flex; gap: 6px; align-items: center; }
.status-select {
  padding: 5px 8px; border: 1px solid var(--border); border-radius: var(--radius-sm);
  font-size: 12px; font-family: var(--font-body); cursor: pointer; background: white;
  outline: none;
}
.status-select:focus { border-color: var(--accent); }

.toast { animation: slideInRight 0.3s ease; }
  `]
})
export class DeliveriesComponent implements OnInit {
  allDeliveries: Delivery[] = [];
  filteredDeliveries: Delivery[] = [];
  searchTerm = '';
  statusFilter = '';
  toast = '';

  constructor(private mockData: MockDataService) {}

  ngOnInit(): void { this.load(); }

  load(): void {
    this.allDeliveries = this.mockData.getDeliveries();
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredDeliveries = this.allDeliveries.filter(d => {
      const matchStatus = !this.statusFilter || d.status === this.statusFilter ||
        (this.statusFilter === 'in_transit' && d.status === 'assigned');
      const term = this.searchTerm.toLowerCase();
      const matchSearch = !term ||
        d.trackingNumber.toLowerCase().includes(term) ||
        d.clientName.toLowerCase().includes(term) ||
        d.pickupAddress.toLowerCase().includes(term) ||
        d.deliveryAddress.toLowerCase().includes(term);
      return matchStatus && matchSearch;
    });
  }

  getCount(status: string): number {
    return this.allDeliveries.filter(d => d.status === status).length;
  }

  updateStatus(id: string, event: Event): void {
    const status = (event.target as HTMLSelectElement).value as DeliveryStatus;
    this.mockData.updateDeliveryStatus(id, status);
    this.load();
    this.showToast(`Status updated to ${this.getStatusLabel(status)}`);
  }

  showToast(msg: string): void {
    this.toast = msg;
    setTimeout(() => this.toast = '', 3000);
  }

  shortenAddr(addr: string): string {
    const parts = addr.split(',');
    return parts.length > 1 ? parts.slice(-2).join(',').trim() : addr.substring(0, 25);
  }

  getStatusClass(s: string): string {
    const m: Record<string,string> = { pending:'pending', assigned:'transit', in_transit:'transit', delivered:'delivered', cancelled:'cancelled' };
    return m[s] || 'pending';
  }
  getStatusLabel(s: string): string {
    const m: Record<string,string> = { pending:'Pending', assigned:'Assigned', in_transit:'In Transit', delivered:'Delivered', cancelled:'Cancelled' };
    return m[s] || s;
  }
}
