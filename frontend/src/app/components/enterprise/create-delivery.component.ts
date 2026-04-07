// src/app/components/enterprise/create-delivery.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { AuthService } from '../../services/auth.service';
import { Driver, Delivery } from '../../models/models';

@Component({
  selector: 'app-create-delivery',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
<div class="animate-fade-up">
  <div class="page-header">
    <h1>Create Delivery</h1>
    <p>Fill in the details to create and assign a new delivery.</p>
  </div>

  <div class="create-grid">
    <div class="card delivery-form-card">
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-section">
          <div class="form-section-title">👤 Client Information</div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Client Name *</label>
              <input type="text" formControlName="clientName" class="form-control" placeholder="Company or person name" />
              <span class="field-error" *ngIf="form.get('clientName')?.touched && form.get('clientName')?.invalid">Required</span>
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number *</label>
              <input type="tel" formControlName="clientPhone" class="form-control" placeholder="+216 XX XXX XXX" />
              <span class="field-error" *ngIf="form.get('clientPhone')?.touched && form.get('clientPhone')?.invalid">Required</span>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Email (optional)</label>
            <input type="email" formControlName="clientEmail" class="form-control" placeholder="client@example.com" />
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-title">📍 Delivery Details</div>
          <div class="form-group">
            <label class="form-label">Pickup Address *</label>
            <input type="text" formControlName="pickupAddress" class="form-control" placeholder="Full pickup address" />
            <span class="field-error" *ngIf="form.get('pickupAddress')?.touched && form.get('pickupAddress')?.invalid">Required</span>
          </div>
          <div class="form-group">
            <label class="form-label">Delivery Address *</label>
            <input type="text" formControlName="deliveryAddress" class="form-control" placeholder="Full delivery address" />
            <span class="field-error" *ngIf="form.get('deliveryAddress')?.touched && form.get('deliveryAddress')?.invalid">Required</span>
          </div>
          <div class="form-group">
            <label class="form-label">Package Description *</label>
            <textarea formControlName="packageDescription" class="form-control" rows="3" placeholder="Describe the package (type, quantity, weight...)"></textarea>
            <span class="field-error" *ngIf="form.get('packageDescription')?.touched && form.get('packageDescription')?.invalid">Required</span>
          </div>
        </div>

        <div class="form-section">
          <div class="form-section-title">🚗 Driver Assignment</div>
          <div class="form-group">
            <label class="form-label">Assign Driver</label>
            <select formControlName="driverId" class="form-control">
              <option value="">— Auto-assign (System will choose best driver) —</option>
              <option *ngFor="let d of drivers" [value]="d.id" [disabled]="d.status === 'offline'">
                {{ d.name }} — {{ d.status === 'available' ? '✅ Available' : d.status === 'busy' ? '🔵 Busy' : '⚫ Offline' }} ({{ d.vehicle }})
              </option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Notes (optional)</label>
            <input type="text" formControlName="notes" class="form-control" placeholder="Any special instructions..." />
          </div>
        </div>

        <div class="success-msg" *ngIf="successMsg">
          ✅ {{ successMsg }}
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-outline" (click)="resetForm()">Clear Form</button>
          <button type="submit" class="btn btn-primary btn-lg" [disabled]="loading">
            <span *ngIf="!loading">🚀 Create Delivery</span>
            <span *ngIf="loading">Creating...</span>
          </button>
        </div>
      </form>
    </div>

    <!-- SIDEBAR -->
    <div class="create-sidebar">
      <div class="card">
        <div class="section-title">🤖 Assistant</div>
        <p style="font-size:13px;color:#64748B;margin-bottom:16px">System will auto-select the best available driver based on location and workload.</p>
        <div class="ai-suggestion" *ngFor="let s of aiSuggestions">
          <span>{{ s.icon }}</span>
          <p>{{ s.text }}</p>
        </div>
      </div>

      <div class="card">
        <div class="section-title">📋 Quick Fill</div>
        <p style="font-size:13px;color:#64748B;margin-bottom:12px">Load sample data for demo</p>
        <div class="quick-fill-btns">
          <button class="btn btn-outline btn-sm" (click)="quickFill(0)">Sample #1 (Tunis→Ariana)</button>
          <button class="btn btn-outline btn-sm" (click)="quickFill(1)">Sample #2 (Sousse→Monastir)</button>
          <button class="btn btn-outline btn-sm" (click)="quickFill(2)">Sample #3 (Sfax→Gabès)</button>
        </div>
      </div>

      <div class="card">
        <div class="section-title">📦 Recent Deliveries</div>
        <div class="recent-mini" *ngFor="let d of recentDeliveries">
          <span style="color:var(--accent);font-weight:700">{{ d.trackingNumber }}</span>
          <span style="font-size:12px;color:#64748B">{{ d.clientName }}</span>
          <span [class]="'badge badge-' + getStatusClass(d.status)" style="margin-left:auto">{{ getStatusLabel(d.status) }}</span>
        </div>
      </div>
    </div>
  </div>
</div>
  `,
  styles: [`
.create-grid { display: grid; grid-template-columns: 1fr 320px; gap: 20px; }
.delivery-form-card { }
.form-section { margin-bottom: 28px; padding-bottom: 28px; border-bottom: 1px solid var(--border); }
.form-section:last-of-type { border-bottom: none; }
.form-section-title {
  font-family: var(--font-display); font-size: 15px; font-weight: 700;
  margin-bottom: 18px; color: var(--ink);
}
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
textarea.form-control { resize: vertical; min-height: 80px; }
.field-error { font-size: 12px; color: #E11D48; display: block; margin-top: 4px; }
.success-msg { padding: 14px; background: var(--green-soft); color: var(--green); border-radius: var(--radius-md); font-size: 14px; font-weight: 600; margin-bottom: 16px; }
.form-actions { display: flex; justify-content: flex-end; gap: 12px; padding-top: 16px; border-top: 1px solid var(--border); }

.create-sidebar { display: flex; flex-direction: column; gap: 16px; }
.ai-suggestion {
  display: flex; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--border);
  font-size: 13px; color: #475569;
}
.ai-suggestion:last-child { border-bottom: none; }
.ai-suggestion span { font-size: 18px; flex-shrink: 0; }
.quick-fill-btns { display: flex; flex-direction: column; gap: 8px; }
.recent-mini { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
.recent-mini:last-child { border-bottom: none; }

@media (max-width: 1024px) { .create-grid { grid-template-columns: 1fr; } }
@media (max-width: 600px) { .form-row { grid-template-columns: 1fr; } }
  `]
})
export class CreateDeliveryComponent implements OnInit {
  drivers: Driver[] = [];
  recentDeliveries: Delivery[] = [];
  loading = false;
  successMsg = '';
  nextId = 1006;

  aiSuggestions = [
    { icon: '📍', text: 'Ali Ben Salah is closest to Tunis pickup points today.' },
    { icon: '⚡', text: 'Mohamed has 2 active deliveries — best for Sousse region.' },
    { icon: '🤖', text: 'System estimates 2.3h average delivery time for today.' },
  ];

  sampleData = [
    { clientName: 'TechCorp Tunis', clientPhone: '+216 71 100 200', clientEmail: 'tech@corp.tn', pickupAddress: 'Avenue Habib Bourguiba, Tunis', deliveryAddress: 'Rue de la Liberté, Ariana', packageDescription: 'Office Equipment - Printers x2', driverId: 'd1', notes: 'Handle with care' },
    { clientName: 'Boutique Fatma', clientPhone: '+216 73 200 300', clientEmail: '', pickupAddress: 'Zone Industrielle, Sousse', deliveryAddress: 'Rue du Peuple, Monastir', packageDescription: 'Clothing — Summer Collection', driverId: 'd3', notes: '' },
    { clientName: 'Pharmacie El Amal', clientPhone: '+216 74 300 400', clientEmail: 'pharma@amal.tn', pickupAddress: 'Boulevard de la République, Sfax', deliveryAddress: 'Avenue Farhat Hached, Gabès', packageDescription: 'Medical Supplies — Urgent', driverId: 'd1', notes: 'Priority delivery' },
  ];

  form = this.fb.group({
    clientName: ['', Validators.required],
    clientPhone: ['', Validators.required],
    clientEmail: [''],
    pickupAddress: ['', Validators.required],
    deliveryAddress: ['', Validators.required],
    packageDescription: ['', Validators.required],
    driverId: [''],
    notes: ['']
  });

  constructor(private fb: FormBuilder, private mockData: MockDataService, private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.drivers = this.mockData.getDrivers();
    this.recentDeliveries = this.mockData.getDeliveries().slice(-3).reverse();
    this.nextId = 1006 + this.mockData.getDeliveries().filter(d => !['del1','del2','del3','del4','del5'].includes(d.id)).length;
  }

  quickFill(idx: number): void { this.form.patchValue(this.sampleData[idx]); }
  resetForm(): void { this.form.reset(); this.successMsg = ''; }

  onSubmit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const v = this.form.value;
    const selectedDriver = v.driverId ? this.drivers.find(d => d.id === v.driverId) : this.drivers.find(d => d.status === 'available');
    const delivery: Delivery = {
      id: 'del' + Date.now(), trackingNumber: '#' + this.nextId++,
      clientName: v.clientName!, clientPhone: v.clientPhone!, clientEmail: v.clientEmail || undefined,
      pickupAddress: v.pickupAddress!, deliveryAddress: v.deliveryAddress!, packageDescription: v.packageDescription!,
      driverId: selectedDriver?.id, driverName: selectedDriver?.name,
      status: selectedDriver ? 'assigned' : 'pending',
      createdAt: new Date(), updatedAt: new Date(),
      estimatedDelivery: new Date(Date.now() + 3 * 60 * 60 * 1000),
      notes: v.notes || undefined, enterpriseId: this.auth.getCurrentUser()?.id
    };
    setTimeout(() => {
      this.mockData.addDelivery(delivery);
      this.loading = false;
      this.successMsg = `Delivery ${delivery.trackingNumber} created successfully! ${selectedDriver ? 'Assigned to ' + selectedDriver.name : 'Awaiting driver assignment.'}`;
      this.recentDeliveries = this.mockData.getDeliveries().slice(-3).reverse();
      setTimeout(() => this.resetForm(), 3000);
    }, 800);
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = { pending: 'pending', assigned: 'transit', in_transit: 'transit', delivered: 'delivered' };
    return map[status] || 'pending';
  }
  getStatusLabel(status: string): string {
    const map: Record<string, string> = { pending: 'Pending', assigned: 'Assigned', in_transit: 'In Transit', delivered: 'Delivered' };
    return map[status] || status;
  }
}
