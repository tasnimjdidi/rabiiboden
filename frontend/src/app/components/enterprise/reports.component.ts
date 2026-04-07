// src/app/components/enterprise/reports.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService } from '../../services/mock-data.service';
import { Delivery, Driver } from '../../models/models';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="animate-fade-up">
  <div class="page-header">
    <h1>Reports</h1>
    <p>Intelligent insights generated from your delivery data.</p>
  </div>

  <!-- GENERATE BUTTON -->
  <div class="generate-banner" *ngIf="!generated && !generating">
    <div class="generate-left">
      <div class="generate-icon">📊</div>
      <div>
        <h2>Generate Report</h2>
        <p>System will analyze all your deliveries, driver performance, and delivery zones to generate comprehensive insights.</p>
      </div>
    </div>
    <button class="btn btn-primary btn-lg" (click)="generateReport()">🤖 Generate Report</button>
  </div>

  <!-- GENERATING STATE -->
  <div class="loading-overlay" *ngIf="generating">
    <div class="loading-card">
      <div style="font-size:48px;animation:spin 1s linear infinite;display:block;margin-bottom:16px">📊</div>
      <h3>Analyzing your data...</h3>
      <p style="color:#64748B;font-size:14px">Processing {{ deliveries.length }} deliveries and {{ drivers.length }} drivers</p>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" [style.width]="progress + '%'"></div>
      </div>
      <span style="font-size:13px;color:#94A3B8">{{ progress }}% complete</span>
    </div>
  </div>

  <!-- REPORT -->
  <div *ngIf="generated && !generating">
    <!-- REPORT HEADER -->
    <div class="report-header">
      <div class="report-header-left">
        <span class="report-badge">🤖 Generated Report</span>
        <h2>Delivery Performance Report</h2>
        <p>Generated on {{ reportDate | date:'EEEE, MMMM d, y — HH:mm' }}</p>
      </div>
      <div class="report-actions">
        <button class="btn btn-outline btn-sm" (click)="printReport()">🖨️ Print</button>
        <button class="btn btn-outline btn-sm" (click)="generated = false">↺ Regenerate</button>
      </div>
    </div>

    <!-- KPI CARDS -->
    <div class="metric-grid">
      <div class="metric-card">
        <div class="metric-icon" style="background:var(--accent-soft)">📦</div>
        <div class="metric-value" style="color:var(--accent)">{{ report.totalDeliveries }}</div>
        <div class="metric-label">Total Deliveries</div>
        <div class="metric-change">All time</div>
      </div>
      <div class="metric-card">
        <div class="metric-icon" style="background:var(--green-soft)">✅</div>
        <div class="metric-value" style="color:var(--green)">{{ report.deliveredToday }}</div>
        <div class="metric-label">Completed</div>
        <div class="metric-change">{{ successRate }}% success rate</div>
      </div>
      <div class="metric-card">
        <div class="metric-icon" style="background:var(--blue-soft)">🚚</div>
        <div class="metric-value" style="color:var(--blue)">{{ report.inTransit }}</div>
        <div class="metric-label">In Transit</div>
      </div>
      <div class="metric-card">
        <div class="metric-icon" style="background:rgba(148,163,184,0.15)">⏳</div>
        <div class="metric-value" style="color:#64748B">{{ report.pending }}</div>
        <div class="metric-label">Pending</div>
      </div>
      <div class="metric-card">
        <div class="metric-icon" style="background:var(--purple-soft)">⏱️</div>
        <div class="metric-value" style="color:var(--purple)">{{ report.avgDeliveryTime }}</div>
        <div class="metric-label">Avg Delivery Time</div>
        <div class="metric-change">↓ improved</div>
      </div>
    </div>

    <div class="report-grid">
      <!-- DRIVER RANKINGS -->
      <div class="card">
        <div class="section-title"><span>🏆</span> Driver Performance Ranking</div>
        <div class="driver-ranking" *ngFor="let d of report.driverRankings; let i = index">
          <div class="rank-position" [class.gold]="i===0" [class.silver]="i===1" [class.bronze]="i===2">
            {{ i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉' }}
          </div>
          <div class="rank-avatar">{{ d.name.charAt(0) }}</div>
          <div class="rank-info">
            <strong>{{ d.name }}</strong>
            <div class="rank-bar-wrap">
              <div class="rank-bar" [style.width]="(d.deliveries / report.driverRankings[0].deliveries * 100) + '%'"></div>
            </div>
          </div>
          <div class="rank-stats">
            <span class="rank-deliveries">{{ d.deliveries }} deliveries</span>
            <span class="rank-rating">{{ d.rating }}⭐</span>
          </div>
        </div>
      </div>

      <!-- ZONE ACTIVITY -->
      <div class="card">
        <div class="section-title"><span>📍</span> Most Active Delivery Zones</div>
        <div class="zone-list">
          <div class="zone-item" *ngFor="let z of report.zoneActivity; let i = index">
            <div class="zone-rank">{{ i + 1 }}</div>
            <div class="zone-info">
              <strong>{{ z.zone }}</strong>
              <div class="zone-bar-wrap">
                <div class="zone-bar" [style.width]="(z.deliveries / report.zoneActivity[0].deliveries * 100) + '%'"
                  [style.background]="i === 0 ? 'var(--accent)' : i === 1 ? 'var(--blue)' : 'var(--green)'">
                </div>
              </div>
            </div>
            <strong class="zone-count">{{ z.deliveries }}</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- INSIGHTS -->
    <div class="card insights-card">
      <div class="section-title"><span>🤖</span> Insights & Recommendations</div>
      <div class="insights-grid">
        <div class="insight-item" *ngFor="let ins of insights">
          <div class="insight-icon">{{ ins.icon }}</div>
          <div class="insight-content">
            <strong>{{ ins.title }}</strong>
            <p>{{ ins.text }}</p>
          </div>
          <span class="insight-tag" [style.background]="ins.color + '22'" [style.color]="ins.color">{{ ins.tag }}</span>
        </div>
      </div>
    </div>
  </div>
</div>
  `,
  styles: [`
.generate-banner {
  background: linear-gradient(135deg, var(--ink) 0%, #1a2a50 100%);
  border-radius: var(--radius-xl); padding: 32px;
  display: flex; align-items: center; justify-content: space-between; gap: 24px;
}
.generate-left { display: flex; align-items: center; gap: 16px; }
.generate-icon { font-size: 48px; }
.generate-left h2 { font-size: 22px; font-weight: 800; color: white; margin-bottom: 6px; }
.generate-left p { font-size: 13px; color: rgba(255,255,255,0.6); max-width: 400px; }

.loading-overlay { display: flex; justify-content: center; padding: 40px; }
.loading-card { background: white; border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 40px; text-align: center; width: 100%; max-width: 460px; }
.loading-card h3 { font-size: 20px; font-weight: 800; margin-bottom: 8px; }
.progress-bar-wrap { height: 6px; background: var(--border); border-radius: 3px; margin: 20px 0 8px; overflow: hidden; }
.progress-bar-fill { height: 100%; background: var(--accent); border-radius: 3px; transition: width 0.3s; }

.report-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 24px; }
.report-badge { display: inline-block; padding: 4px 12px; background: var(--accent-soft); color: var(--accent); border-radius: 4px; font-size: 12px; font-weight: 700; margin-bottom: 8px; }
.report-header-left h2 { font-size: 24px; font-weight: 800; margin-bottom: 4px; }
.report-header-left p { font-size: 13px; color: #64748B; }
.report-actions { display: flex; gap: 8px; }

.report-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }

.driver-ranking { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--border); }
.driver-ranking:last-child { border-bottom: none; }
.rank-position { font-size: 22px; }
.rank-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--ink); color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; flex-shrink: 0; }
.rank-info { flex: 1; }
.rank-info strong { display: block; font-size: 14px; font-weight: 700; margin-bottom: 6px; }
.rank-bar-wrap { height: 4px; background: var(--border); border-radius: 2px; overflow: hidden; }
.rank-bar { height: 100%; background: var(--accent); border-radius: 2px; transition: width 0.8s ease; }
.rank-stats { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }
.rank-deliveries { font-size: 13px; font-weight: 700; color: var(--ink); }
.rank-rating { font-size: 12px; color: #64748B; }

.zone-list { display: flex; flex-direction: column; gap: 12px; }
.zone-item { display: flex; align-items: center; gap: 12px; }
.zone-rank { width: 24px; height: 24px; border-radius: 50%; background: var(--surface); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; color: #64748B; flex-shrink: 0; }
.zone-info { flex: 1; }
.zone-info strong { display: block; font-size: 14px; font-weight: 700; margin-bottom: 5px; }
.zone-bar-wrap { height: 6px; background: var(--border); border-radius: 3px; overflow: hidden; }
.zone-bar { height: 100%; border-radius: 3px; transition: width 0.8s ease; }
.zone-count { font-family: var(--font-display); font-size: 18px; font-weight: 800; }

.insights-card { }
.insights-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.insight-item { display: flex; gap: 12px; padding: 16px; background: var(--surface); border-radius: var(--radius-md); align-items: flex-start; }
.insight-icon { font-size: 28px; flex-shrink: 0; }
.insight-content { flex: 1; }
.insight-content strong { display: block; font-size: 14px; font-weight: 700; margin-bottom: 4px; }
.insight-content p { font-size: 13px; color: #475569; line-height: 1.5; }
.insight-tag { padding: 3px 10px; border-radius: 100px; font-size: 11px; font-weight: 700; align-self: flex-start; flex-shrink: 0; }

@media (max-width: 768px) { .report-grid { grid-template-columns: 1fr; } .insights-grid { grid-template-columns: 1fr; } }
  `]
})
export class ReportsComponent implements OnInit {
  deliveries: Delivery[] = [];
  drivers: Driver[] = [];
  generated = false;
  generating = false;
  progress = 0;
  reportDate = new Date();
  successRate = 0;

  report = {
    totalDeliveries: 0, deliveredToday: 0, inTransit: 0, pending: 0,
    avgDeliveryTime: '2.4h',
    topDriver: '', topZone: '',
    driverRankings: [] as { name: string; deliveries: number; rating: number }[],
    zoneActivity: [] as { zone: string; deliveries: number }[]
  };

  insights = [
    { icon: '⚡', title: 'Route Efficiency High', text: 'Mohamed Trabelsi completes routes 18% faster than average. Consider assigning him priority deliveries.', tag: 'Performance', color: 'var(--green)' },
    { icon: '⚠️', title: 'Peak Hour Alert', text: 'Deliveries between 11 AM–1 PM take 35% longer. System suggests scheduling fewer pickups during this window.', tag: 'Optimization', color: 'var(--amber)' },
    { icon: '📍', title: 'Zone Opportunity', text: 'Tunis Centre and Ariana account for 60% of volume. Adding one more driver to this zone could reduce delays by 25%.', tag: 'Growth', color: 'var(--blue)' },
    { icon: '🏆', title: 'Top Performer', text: 'Sami Khelil has a 4.9-star rating with zero complaints this month. Eligible for performance bonus.', tag: 'Recognition', color: 'var(--purple)' },
  ];

  constructor(private mockData: MockDataService) {}

  ngOnInit(): void {
    this.deliveries = this.mockData.getDeliveries();
    this.drivers = this.mockData.getDrivers();
  }

  generateReport(): void {
    this.generating = true;
    this.progress = 0;
    const interval = setInterval(() => {
      this.progress += Math.random() * 20 + 10;
      if (this.progress >= 100) {
        this.progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          this.buildReport();
          this.generating = false;
          this.generated = true;
          this.reportDate = new Date();
        }, 400);
      }
    }, 300);
  }

  buildReport(): void {
    this.report.totalDeliveries = this.deliveries.length;
    this.report.deliveredToday = this.deliveries.filter(d => d.status === 'delivered').length;
    this.report.inTransit = this.deliveries.filter(d => d.status === 'in_transit' || d.status === 'assigned').length;
    this.report.pending = this.deliveries.filter(d => d.status === 'pending').length;
    this.successRate = Math.round((this.report.deliveredToday / this.report.totalDeliveries) * 100);
    this.report.driverRankings = this.drivers.map(d => ({
      name: d.name, deliveries: d.deliveriesCompleted, rating: d.rating
    })).sort((a, b) => b.deliveries - a.deliveries);
    this.report.zoneActivity = [
      { zone: 'Tunis Centre → Ariana', deliveries: 28 },
      { zone: 'Sousse → Monastir', deliveries: 19 },
      { zone: 'Sfax → Gabès', deliveries: 14 },
      { zone: 'Tunis → Manouba', deliveries: 11 },
      { zone: 'Bizerte → Tunis', deliveries: 8 },
    ];
  }

  printReport(): void { window.print(); }
}
