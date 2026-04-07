// src/app/components/enterprise/route-optimization.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../services/mock-data.service';
import { Delivery, Driver } from '../../models/models';

interface OptimizedRoute {
  driver: Driver;
  deliveries: Delivery[];
  totalDistance: string;
  estimatedTime: string;
  fuelSaving: string;
  route: string[];
}

@Component({
  selector: 'app-route-optimization',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="animate-fade-up">
  <div class="page-header">
    <h1>Route Optimization</h1>
    <p>Analyze and optimize delivery routes to save time and fuel.</p>
  </div>

  <!-- HERO BANNER -->
  <div class="hero-banner">
    <div class="hero-left">
      <div class="pulse-icon">🤖</div>
      <div>
        <h2>Route Engine</h2>
        <p>Analyzes traffic patterns, driver locations, and package priorities to create optimal multi-stop routes.</p>
      </div>
    </div>
    <div class="hero-stats" *ngIf="!optimizing && optimizedRoutes.length === 0">
      <div class="ai-stat"><strong>{{ activeDeliveries.length }}</strong><span>Deliveries to optimize</span></div>
      <div class="ai-stat"><strong>{{ availableDrivers }}</strong><span>Drivers available</span></div>
      <div class="ai-stat"><strong>~30%</strong><span>Avg fuel savings</span></div>
    </div>
    <div class="optimization-result-stats" *ngIf="optimizedRoutes.length > 0">
      <div class="res-stat green"><strong>{{ totalTimeSaved }}</strong><span>minutes saved</span></div>
      <div class="res-stat orange"><strong>{{ totalFuelSaved }} DT</strong><span>fuel savings</span></div>
      <div class="res-stat blue"><strong>{{ optimizedRoutes.length }}</strong><span>routes created</span></div>
    </div>
    <button class="btn btn-primary btn-lg optimize-btn" (click)="optimize()" [disabled]="optimizing">
      <span *ngIf="!optimizing">⚡ Optimize Routes</span>
      <span *ngIf="optimizing" class="optimizing-text">🔄 Analyzing...</span>
    </button>
  </div>

  <!-- LOADING STATE -->
  <div class="loading-overlay" *ngIf="optimizing">
    <div class="loading-card">
      <div class="loading-spinner">🤖</div>
      <h3>Processing......</h3>
      <div class="loading-steps">
        <div class="load-step" [class.done]="loadStep > 0" [class.active]="loadStep === 0">
          <span>{{ loadStep > 0 ? '✅' : '⏳' }}</span> Scanning {{ activeDeliveries.length }} delivery locations
        </div>
        <div class="load-step" [class.done]="loadStep > 1" [class.active]="loadStep === 1">
          <span>{{ loadStep > 1 ? '✅' : loadStep === 1 ? '⏳' : '○' }}</span> Analyzing traffic patterns
        </div>
        <div class="load-step" [class.done]="loadStep > 2" [class.active]="loadStep === 2">
          <span>{{ loadStep > 2 ? '✅' : loadStep === 2 ? '⏳' : '○' }}</span> Calculating optimal sequences
        </div>
        <div class="load-step" [class.done]="loadStep > 3" [class.active]="loadStep === 3">
          <span>{{ loadStep > 3 ? '✅' : loadStep === 3 ? '⏳' : '○' }}</span> Assigning routes to drivers
        </div>
      </div>
    </div>
  </div>

  <!-- DELIVERIES LIST (before optimization) -->
  <div class="deliveries-section" *ngIf="!optimizing && optimizedRoutes.length === 0">
    <div class="section-title"><span>📦</span> Deliveries Awaiting Optimization</div>
    <div class="delivery-cards">
      <div class="delivery-opt-card" *ngFor="let d of activeDeliveries">
        <div class="opt-card-header">
          <strong style="color:var(--accent)">{{ d.trackingNumber }}</strong>
          <span [class]="'badge badge-' + getStatusClass(d.status)">{{ getStatusLabel(d.status) }}</span>
        </div>
        <div class="opt-card-client">{{ d.clientName }}</div>
        <div class="opt-card-route">
          <span class="route-point pickup">📍 {{ shortenAddr(d.pickupAddress) }}</span>
          <span class="route-arrow">→</span>
          <span class="route-point delivery">🏠 {{ shortenAddr(d.deliveryAddress) }}</span>
        </div>
        <div class="opt-card-footer">
          <span>📦 {{ d.packageDescription.substring(0, 30) }}</span>
          <span *ngIf="d.driverName">🚗 {{ d.driverName }}</span>
        </div>
      </div>
    </div>
    <div class="empty-state" *ngIf="activeDeliveries.length === 0">
      <span>✅</span>
      <p>All deliveries are already optimized!</p>
    </div>
  </div>

  <!-- OPTIMIZED ROUTES (after optimization) -->
  <div class="optimized-section" *ngIf="!optimizing && optimizedRoutes.length > 0">
    <div class="section-title"><span>🗺️</span> Optimized Routes</div>

    <div class="route-card" *ngFor="let r of optimizedRoutes; let i = index">
      <div class="route-card-header">
        <div class="route-driver-info">
          <div class="route-driver-avatar">{{ r.driver.name.charAt(0) }}</div>
          <div>
            <h3>{{ r.driver.name }}</h3>
            <span>{{ r.driver.vehicle }} · {{ r.driver.location }}</span>
          </div>
        </div>
        <div class="route-metrics">
          <div class="route-metric"><strong>{{ r.totalDistance }}</strong><span>Total dist.</span></div>
          <div class="route-metric"><strong>{{ r.estimatedTime }}</strong><span>Est. time</span></div>
          <div class="route-metric green"><strong>{{ r.fuelSaving }}</strong><span>Fuel saved</span></div>
        </div>
      </div>

      <div class="route-message">
        <span>🤖</span>
        <p>{{ getAiMessage(r, i) }}</p>
      </div>

      <div class="route-steps">
        <div class="route-step start">
          <div class="step-dot-circle start">S</div>
          <div class="step-content">
            <strong>Start — {{ r.driver.location }}</strong>
            <span>Driver current location</span>
          </div>
        </div>
        <div class="route-step" *ngFor="let del of r.deliveries; let j = index">
          <div class="step-dot-circle">{{ j + 1 }}</div>
          <div class="step-content">
            <strong>{{ del.trackingNumber }} — {{ del.clientName }}</strong>
            <span>📍 {{ del.pickupAddress }}</span>
            <span>→ 🏠 {{ del.deliveryAddress }}</span>
          </div>
          <span [class]="'badge badge-' + getStatusClass(del.status)" style="align-self:flex-start">{{ getStatusLabel(del.status) }}</span>
        </div>
      </div>

      <div class="route-actions">
        <button class="btn btn-primary btn-sm" (click)="applyRoute(r)">✅ Apply This Route</button>
        <button class="btn btn-outline btn-sm" (click)="shareRoute(r)">📤 Share with Driver</button>
      </div>
    </div>

    <button class="btn btn-outline" (click)="reset()">↺ Re-optimize</button>
  </div>

  <div class="toast" *ngIf="toast">✅ {{ toast }}</div>
</div>
  `,
  styles: [`
.hero-banner {
  background: linear-gradient(135deg, var(--ink) 0%, #1a2a50 100%);
  border-radius: var(--radius-xl); padding: 28px 32px;
  display: flex; align-items: center; gap: 24px; margin-bottom: 28px; flex-wrap: wrap;
}
.hero-left { display: flex; align-items: center; gap: 16px; flex: 1; }
.pulse-icon {
  font-size: 42px; animation: pulse 2s infinite;
  width: 64px; height: 64px; display: flex; align-items: center; justify-content: center;
  background: rgba(255,77,28,0.2); border-radius: 50%;
}
.hero-left h2 { font-size: 22px; font-weight: 800; color: white; margin-bottom: 4px; }
.hero-left p { font-size: 13px; color: rgba(255,255,255,0.6); max-width: 380px; }
.hero-stats { display: flex; gap: 24px; }
.ai-stat { text-align: center; }
.ai-stat strong { display: block; font-family: var(--font-display); font-size: 26px; font-weight: 800; color: white; }
.ai-stat span { font-size: 12px; color: rgba(255,255,255,0.5); }
.optimization-result-stats { display: flex; gap: 16px; }
.res-stat { text-align: center; padding: 10px 16px; border-radius: var(--radius-md); }
.res-stat.green { background: var(--green-soft); }
.res-stat.green strong { color: var(--green); }
.res-stat.orange { background: var(--accent-soft); }
.res-stat.orange strong { color: var(--accent); }
.res-stat.blue { background: var(--blue-soft); }
.res-stat.blue strong { color: var(--blue); }
.res-stat strong { display: block; font-family: var(--font-display); font-size: 22px; font-weight: 800; }
.res-stat span { font-size: 12px; color: #64748B; }
.optimize-btn { flex-shrink: 0; }
.optimizing-text { display: flex; align-items: center; gap: 8px; }

.loading-overlay { display: flex; justify-content: center; padding: 40px; }
.loading-card {
  background: white; border: 1px solid var(--border); border-radius: var(--radius-xl);
  padding: 40px; text-align: center; width: 100%; max-width: 480px;
}
.loading-spinner { font-size: 48px; animation: spin 2s linear infinite; display: block; margin-bottom: 16px; }
.loading-card h3 { font-size: 20px; font-weight: 800; margin-bottom: 24px; }
.loading-steps { display: flex; flex-direction: column; gap: 12px; text-align: left; }
.load-step { padding: 10px 14px; border-radius: var(--radius-sm); font-size: 14px; color: #94A3B8; display: flex; gap: 10px; align-items: center; transition: all 0.3s; }
.load-step.active { background: var(--accent-soft); color: var(--accent); font-weight: 600; }
.load-step.done { color: var(--green); }

.delivery-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
.delivery-opt-card { background: white; border: 1px solid var(--border); border-radius: var(--radius-md); padding: 16px; }
.opt-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.opt-card-client { font-weight: 700; font-size: 14px; margin-bottom: 10px; }
.opt-card-route { display: flex; flex-direction: column; gap: 4px; margin-bottom: 10px; }
.route-point { font-size: 12px; color: #475569; }
.route-arrow { font-size: 12px; color: #94A3B8; padding: 0 4px; }
.opt-card-footer { font-size: 12px; color: #94A3B8; display: flex; flex-direction: column; gap: 3px; }

.route-card {
  background: white; border: 1px solid var(--border); border-radius: var(--radius-lg);
  padding: 24px; margin-bottom: 20px;
}
.route-card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 16px; }
.route-driver-info { display: flex; align-items: center; gap: 12px; }
.route-driver-avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--ink); color: white; display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-weight: 800; font-size: 18px; }
.route-driver-info h3 { font-size: 16px; font-weight: 800; margin-bottom: 2px; }
.route-driver-info > div > span { font-size: 12px; color: #64748B; }
.route-metrics { display: flex; gap: 16px; }
.route-metric { text-align: center; }
.route-metric strong { display: block; font-family: var(--font-display); font-size: 18px; font-weight: 800; }
.route-metric.green strong { color: var(--green); }
.route-metric span { font-size: 11px; color: #94A3B8; }

.route-message {
  display: flex; gap: 12px; background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
  border: 1px solid #BAE6FD; border-radius: var(--radius-md); padding: 12px 16px;
  margin-bottom: 20px; font-size: 13px; color: #0369A1; align-items: flex-start;
}
.route-message span { font-size: 20px; }

.route-steps { display: flex; flex-direction: column; gap: 0; margin-bottom: 20px; position: relative; }
.route-steps::before { content: ''; position: absolute; left: 15px; top: 36px; bottom: 36px; width: 2px; background: var(--border); z-index: 0; }
.route-step { display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; position: relative; z-index: 1; }
.step-dot-circle {
  width: 32px; height: 32px; border-radius: 50%; background: var(--ink); color: white;
  display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800;
  flex-shrink: 0;
}
.step-dot-circle.start { background: var(--green); }
.step-content { flex: 1; }
.step-content strong { display: block; font-size: 14px; font-weight: 700; }
.step-content span { display: block; font-size: 12px; color: #64748B; }

.route-actions { display: flex; gap: 10px; padding-top: 16px; border-top: 1px solid var(--border); }
.empty-state { text-align: center; padding: 48px; color: #94A3B8; font-size: 15px; }
.empty-state span { font-size: 36px; display: block; margin-bottom: 12px; }
.toast { animation: slideInRight 0.3s ease; }
  `]
})
export class RouteOptimizationComponent implements OnInit {
  activeDeliveries: Delivery[] = [];
  allDrivers: Driver[] = [];
  optimizedRoutes: OptimizedRoute[] = [];
  optimizing = false;
  loadStep = 0;
  availableDrivers = 0;
  totalTimeSaved = '0';
  totalFuelSaved = '0';
  toast = '';

  constructor(private mockData: MockDataService) {}

  ngOnInit(): void {
    this.activeDeliveries = this.mockData.getDeliveries().filter(d => d.status !== 'delivered' && d.status !== 'cancelled');
    this.allDrivers = this.mockData.getDrivers().filter(d => d.status !== 'offline');
    this.availableDrivers = this.allDrivers.filter(d => d.status === 'available').length;
  }

  optimize(): void {
    this.optimizing = true;
    this.loadStep = 0;
    const stepInterval = setInterval(() => {
      this.loadStep++;
      if (this.loadStep > 3) {
        clearInterval(stepInterval);
        setTimeout(() => {
          this.generateOptimizedRoutes();
          this.optimizing = false;
        }, 600);
      }
    }, 700);
  }

  generateOptimizedRoutes(): void {
    const deliveries = [...this.activeDeliveries];
    this.optimizedRoutes = this.allDrivers.slice(0, 3).map((driver, idx) => {
      const driverDeliveries = deliveries.filter((_, i) => i % 3 === idx);
      const dist = (driverDeliveries.length * 12 + 8) + ' km';
      const time = (driverDeliveries.length * 45 + 20) + ' min';
      const saving = (driverDeliveries.length * 4 + 3) + ' DT';
      return { driver, deliveries: driverDeliveries, totalDistance: dist, estimatedTime: time, fuelSaving: saving, route: [] };
    }).filter(r => r.deliveries.length > 0);

    const totalMinutes = this.optimizedRoutes.reduce((acc, r) => acc + parseInt(r.estimatedTime), 0);
    this.totalTimeSaved = Math.round(totalMinutes * 0.28).toString();
    const totalFuel = this.optimizedRoutes.reduce((acc, r) => acc + parseInt(r.fuelSaving), 0);
    this.totalFuelSaved = totalFuel.toString();
  }

  getAiMessage(route: OptimizedRoute, idx: number): string {
    const messages = [
      `System suggests delivering ${route.deliveries.map(d => d.trackingNumber).join(' then ')} to minimize travel time. Route saves ${route.fuelSaving} in fuel costs.`,
      `Optimal sequence identified for ${route.driver.name.split(' ')[0]}: starting from ${route.driver.location}, completing ${route.deliveries.length} stops in ${route.estimatedTime}.`,
      `System detected that combining these deliveries reduces total distance by 28% compared to individual trips.`,
    ];
    return messages[idx % messages.length];
  }

  applyRoute(route: OptimizedRoute): void {
    route.deliveries.forEach(d => {
      this.mockData.updateDeliveryStatus(d.id, 'in_transit');
    });
    this.showToast(`Route applied for ${route.driver.name}. ${route.deliveries.length} deliveries set to In Transit.`);
    this.activeDeliveries = this.mockData.getDeliveries().filter(d => d.status !== 'delivered' && d.status !== 'cancelled');
  }

  shareRoute(route: OptimizedRoute): void {
    this.showToast(`Route shared with ${route.driver.name} via SMS and app notification.`);
  }

  reset(): void { this.optimizedRoutes = []; this.loadStep = 0; this.ngOnInit(); }
  showToast(msg: string): void { this.toast = msg; setTimeout(() => this.toast = '', 3500); }

  shortenAddr(addr: string): string {
    const p = addr.split(','); return p.length > 1 ? p.slice(-2).join(',').trim() : addr.substring(0, 20);
  }
  getStatusClass(s: string): string {
    const m: Record<string,string> = { pending:'pending', assigned:'transit', in_transit:'transit', delivered:'delivered' }; return m[s] || 'pending';
  }
  getStatusLabel(s: string): string {
    const m: Record<string,string> = { pending:'Pending', assigned:'Assigned', in_transit:'In Transit', delivered:'Delivered' }; return m[s] || s;
  }
}
