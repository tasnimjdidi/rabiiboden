// src/app/components/shared/tracking.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { Delivery } from '../../models/models';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="tracking-page">
  <div class="tracking-header">
    <div class="back-home" (click)="router.navigate(['/'])">← Back to Home</div>
    <div class="tracking-logo">🚀 Smart<strong>Delivery</strong></div>
  </div>

  <div class="tracking-container">
    <h1>📦 Track Your Delivery</h1>
    <p>Enter your tracking number to get real-time status</p>

    <div class="track-input-card">
      <div class="track-input-group">
        <input type="text" [(ngModel)]="trackingInput" class="track-input" placeholder="Enter tracking number (e.g. #1001)" (keyup.enter)="track()" />
        <button class="btn btn-primary btn-lg" (click)="track()">Track</button>
      </div>
      <div class="sample-nums">
        Try: <span (click)="trackingInput = '#1001'; track()">#1001</span>
        <span (click)="trackingInput = '#1002'; track()">#1002</span>
        <span (click)="trackingInput = '#1003'; track()">#1003</span>
        <span (click)="trackingInput = '#1004'; track()">#1004</span>
      </div>
    </div>

    <!-- NOT FOUND -->
    <div class="not-found" *ngIf="searched && !delivery">
      <span>🔍</span>
      <h3>Tracking number not found</h3>
      <p>Please check your tracking number and try again.</p>
    </div>

    <!-- RESULT -->
    <div class="tracking-result animate-fade-up" *ngIf="delivery">
      <div class="result-header">
        <div class="result-tracking">
          <span class="tracking-num">{{ delivery.trackingNumber }}</span>
          <span [class]="'badge badge-' + getStatusClass(delivery.status)" style="font-size:14px;padding:6px 14px">{{ getStatusLabel(delivery.status) }}</span>
        </div>
        <div class="result-eta" *ngIf="delivery.status === 'in_transit' || delivery.status === 'assigned'">
          <span>⏱️ Estimated Arrival</span>
          <strong>{{ getETA() }}</strong>
        </div>
      </div>

      <!-- PROGRESS STEPS -->
      <div class="progress-track">
        <div class="progress-step">
          <div class="step-dot" [class.done]="isStepDone(0)" [class.active]="isStepActive(0)">
            {{ isStepDone(0) ? '✓' : '1' }}
          </div>
          <span class="step-label" [class.done]="isStepDone(0)" [class.active]="isStepActive(0)">Order Created</span>
        </div>
        <div class="step-line" [class.done]="isStepDone(0)"></div>
        <div class="progress-step">
          <div class="step-dot" [class.done]="isStepDone(1)" [class.active]="isStepActive(1)">
            {{ isStepDone(1) ? '✓' : '2' }}
          </div>
          <span class="step-label" [class.done]="isStepDone(1)" [class.active]="isStepActive(1)">Driver Assigned</span>
        </div>
        <div class="step-line" [class.done]="isStepDone(1)"></div>
        <div class="progress-step">
          <div class="step-dot" [class.done]="isStepDone(2)" [class.active]="isStepActive(2)">
            {{ isStepDone(2) ? '✓' : '3' }}
          </div>
          <span class="step-label" [class.done]="isStepDone(2)" [class.active]="isStepActive(2)">In Transit</span>
        </div>
        <div class="step-line" [class.done]="isStepDone(2)"></div>
        <div class="progress-step">
          <div class="step-dot" [class.done]="isStepDone(3)" [class.active]="isStepActive(3)">
            {{ isStepDone(3) ? '✓' : '4' }}
          </div>
          <span class="step-label" [class.done]="isStepDone(3)" [class.active]="isStepActive(3)">Delivered</span>
        </div>
      </div>

      <!-- DETAILS GRID -->
      <div class="details-grid">
        <div class="detail-card">
          <div class="detail-icon">👤</div>
          <div class="detail-content">
            <span class="detail-label">Recipient</span>
            <strong>{{ delivery.clientName }}</strong>
            <span>{{ delivery.clientPhone }}</span>
          </div>
        </div>
        <div class="detail-card">
          <div class="detail-icon">📍</div>
          <div class="detail-content">
            <span class="detail-label">Pickup</span>
            <strong>{{ delivery.pickupAddress }}</strong>
          </div>
        </div>
        <div class="detail-card">
          <div class="detail-icon">🏠</div>
          <div class="detail-content">
            <span class="detail-label">Delivery To</span>
            <strong>{{ delivery.deliveryAddress }}</strong>
          </div>
        </div>
        <div class="detail-card">
          <div class="detail-icon">📦</div>
          <div class="detail-content">
            <span class="detail-label">Package</span>
            <strong>{{ delivery.packageDescription }}</strong>
          </div>
        </div>
        <div class="detail-card" *ngIf="delivery.driverName">
          <div class="detail-icon">🚗</div>
          <div class="detail-content">
            <span class="detail-label">Driver</span>
            <strong>{{ delivery.driverName }}</strong>
            <span>Active on route</span>
          </div>
        </div>
        <div class="detail-card">
          <div class="detail-icon">📅</div>
          <div class="detail-content">
            <span class="detail-label">Order Date</span>
            <strong>{{ delivery.createdAt | date:'MMM d, y — HH:mm' }}</strong>
          </div>
        </div>
      </div>

      <!-- DELIVERED MESSAGE -->
      <div class="delivered-banner" *ngIf="delivery.status === 'delivered'">
        <span>🎉</span>
        <div>
          <strong>Package Delivered Successfully!</strong>
          <p>Your package has been delivered. Thank you for using SmartDelivery.</p>
        </div>
      </div>
    </div>
  </div>
</div>
  `,
  styles: [`
.tracking-page { min-height: 100vh; background: var(--surface); }

.tracking-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 16px 32px; background: white; border-bottom: 1px solid var(--border);
}
.back-home { font-size: 14px; color: #64748B; cursor: pointer; }
.back-home:hover { color: var(--ink); }
.tracking-logo { font-family: var(--font-display); font-size: 18px; font-weight: 700; }
.tracking-logo strong { color: var(--accent); }

.tracking-container { max-width: 720px; margin: 0 auto; padding: 48px 24px; }
.tracking-container h1 { font-size: 32px; font-weight: 800; margin-bottom: 6px; }
.tracking-container > p { color: #64748B; margin-bottom: 32px; }

.track-input-card { background: white; border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; margin-bottom: 32px; }
.track-input-group { display: flex; gap: 12px; margin-bottom: 12px; }
.track-input { flex: 1; padding: 12px 16px; border: 2px solid var(--border); border-radius: var(--radius-sm); font-size: 16px; font-family: var(--font-body); outline: none; transition: border-color 0.2s; }
.track-input:focus { border-color: var(--accent); }
.sample-nums { font-size: 13px; color: #94A3B8; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.sample-nums span { color: var(--accent); cursor: pointer; font-weight: 600; text-decoration: underline; }

.not-found { text-align: center; padding: 48px; background: white; border-radius: var(--radius-lg); border: 1px solid var(--border); }
.not-found span { font-size: 40px; display: block; margin-bottom: 12px; }
.not-found h3 { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
.not-found p { color: #64748B; font-size: 14px; }

.tracking-result { background: white; border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 28px; }
.result-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 28px; flex-wrap: wrap; gap: 16px; }
.result-tracking { display: flex; align-items: center; gap: 12px; }
.tracking-num { font-family: var(--font-display); font-size: 28px; font-weight: 800; color: var(--accent); }
.result-eta { text-align: right; }
.result-eta span { display: block; font-size: 12px; color: #64748B; margin-bottom: 2px; }
.result-eta strong { font-family: var(--font-display); font-size: 20px; font-weight: 800; color: var(--blue); }

.details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 24px; }
.detail-card { display: flex; gap: 12px; padding: 14px; background: var(--surface); border-radius: var(--radius-md); }
.detail-icon { font-size: 22px; flex-shrink: 0; }
.detail-content { display: flex; flex-direction: column; gap: 2px; }
.detail-label { font-size: 11px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #94A3B8; }
.detail-content strong { font-size: 14px; font-weight: 700; }
.detail-content span { font-size: 12px; color: #64748B; }

.delivered-banner {
  display: flex; gap: 16px; align-items: center; margin-top: 20px;
  padding: 20px; background: var(--green-soft); border: 1px solid rgba(11,138,74,0.2);
  border-radius: var(--radius-md);
}
.delivered-banner span { font-size: 32px; }
.delivered-banner strong { display: block; font-size: 16px; font-weight: 700; color: var(--green); margin-bottom: 4px; }
.delivered-banner p { font-size: 13px; color: #047857; }

@media (max-width: 600px) { .details-grid { grid-template-columns: 1fr; } .progress-track { overflow-x: auto; } }
  `]
})
export class TrackingComponent implements OnInit {
  trackingInput = '';
  delivery: Delivery | undefined;
  searched = false;

  constructor(private mockData: MockDataService, public router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['id']) { this.trackingInput = params['id']; this.track(); }
    });
  }

  track(): void {
    if (!this.trackingInput.trim()) return;
    const input = this.trackingInput.trim();
    const withHash = input.startsWith('#') ? input : '#' + input;
    this.delivery = this.mockData.getDeliveryByTracking(withHash);
    this.searched = true;
  }

  getStatusClass(s: string): string {
    const m: Record<string,string> = { pending:'pending', assigned:'transit', in_transit:'transit', delivered:'delivered', cancelled:'cancelled' }; return m[s] || 'pending';
  }
  getStatusLabel(s: string): string {
    const m: Record<string,string> = { pending:'Pending', assigned:'Driver Assigned', in_transit:'In Transit', delivered:'Delivered', cancelled:'Cancelled' }; return m[s] || s;
  }

  isStepDone(step: number): boolean {
    if (!this.delivery) return false;
    const steps = ['pending', 'assigned', 'in_transit', 'delivered'];
    const current = steps.indexOf(this.delivery.status);
    return current > step;
  }

  isStepActive(step: number): boolean {
    if (!this.delivery) return false;
    const steps = ['pending', 'assigned', 'in_transit', 'delivered'];
    return steps.indexOf(this.delivery.status) === step;
  }

  getETA(): string {
    if (this.delivery?.estimatedDelivery) {
      const d = new Date(this.delivery.estimatedDelivery);
      return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
    return 'Today';
  }
}
