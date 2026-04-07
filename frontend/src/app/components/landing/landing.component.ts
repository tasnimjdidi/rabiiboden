// src/app/components/landing/landing.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
<div class="landing">
  <!-- NAV -->
  <nav class="nav">
    <div class="nav-inner">
      <div class="logo" (click)="router.navigate(['/'])">
        <span class="logo-icon">🚀</span>
        <span>Smart<strong>Delivery</strong></span>
      </div>
      <div class="nav-links">
        <a (click)="scrollTo('how-it-works')">How It Works</a>
        <a (click)="scrollTo('features')">Smart Features</a>
        <a (click)="router.navigate(['/track'])">Track Delivery</a>
      </div>
      <div class="nav-actions">
        <button class="btn btn-outline btn-sm" (click)="router.navigate(['/login'])">Log In</button>
        <button class="btn btn-primary btn-sm" (click)="router.navigate(['/signup'])">Sign Up Free</button>
      </div>
    </div>
  </nav>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-badge">✦ Smart Logistics Platform</div>
    <h1 class="hero-title">Smarter Deliveries<br><span class="gradient-text">Smart Platform</span></h1>
    <p class="hero-subtitle">Manage fleets, optimize routes, and delight clients — all from one intelligent platform built for Tunisia's growing logistics sector.</p>
    <div class="hero-actions">
      <button class="btn btn-primary btn-lg" (click)="router.navigate(['/signup'])">
        <span>🎯</span> Start Free Today
      </button>
      <button class="btn btn-outline btn-lg" (click)="router.navigate(['/track'])">
        <span>📦</span> Track a Package
      </button>
      <button class="btn btn-secondary btn-lg" (click)="router.navigate(['/driver-access'])">
        <span>🚗</span> Driver Access
      </button>
    </div>
    <div class="hero-stats">
      <div class="stat"><strong>2,400+</strong><span>Deliveries/day</span></div>
      <div class="stat-divider"></div>
      <div class="stat"><strong>98.4%</strong><span>On-time rate</span></div>
      <div class="stat-divider"></div>
      <div class="stat"><strong>150+</strong><span>Drivers active</span></div>
      <div class="stat-divider"></div>
      <div class="stat"><strong>24 Gov.</strong><span>Coverage</span></div>
    </div>
  </section>

  <!-- QUICK TRACK -->
  <section class="quick-track">
    <div class="track-card">
      <h3>📍 Quick Track</h3>
      <p>Enter your tracking number to see real-time status</p>
      <div class="track-input-row">
        <input [(ngModel)]="trackingInput" placeholder="e.g. #1001, #1002, #1003" class="form-control" (keyup.enter)="trackPackage()" />
        <button class="btn btn-primary" (click)="trackPackage()">Track Now</button>
      </div>
    </div>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section" id="how-it-works">
    <div class="section-badge">⚙️ Process</div>
    <h2 class="section-heading">How It Works</h2>
    <p class="section-sub">Three simple steps to seamless delivery management</p>
    <div class="steps-grid">
      <div class="step-card">
        <div class="step-num">01</div>
        <div class="step-icon">🏢</div>
        <h3>Enterprise Creates</h3>
        <p>Companies register deliveries, assign drivers, and set pickup/drop-off details in seconds.</p>
      </div>
      <div class="step-arrow">→</div>
      <div class="step-card">
        <div class="step-num">02</div>
        <div class="step-icon">🤖</div>
        <h3>Optimizes</h3>
        <p>Our Smart engine analyzes routes, traffic, and driver locations to suggest the most efficient delivery sequence.</p>
      </div>
      <div class="step-arrow">→</div>
      <div class="step-card">
        <div class="step-num">03</div>
        <div class="step-icon">✅</div>
        <h3>Client Receives</h3>
        <p>Clients track their packages in real-time and receive instant notifications on every status change.</p>
      </div>
    </div>
  </section>

  <!-- SMART FEATURES -->
  <section class="section features-section" id="features">
    <div class="section-badge">🧠 Artificial Intelligence</div>
    <h2 class="section-heading">Smart Automation</h2>
    <p class="section-sub">Every feature is enhanced by machine intelligence</p>
    <div class="features-grid">
      <div class="feature-card featured">
        <div class="feature-icon">🗺️</div>
        <h3>Route Optimization</h3>
        <p>System calculates the most efficient multi-stop delivery routes, reducing fuel costs by up to 30%.</p>
        <div class="feature-tag">Core Feature</div>
      </div>
      <div class="feature-card">
        <div class="feature-icon">📊</div>
        <h3>Intelligent Reports</h3>
        <p>Generate natural language reports — ask "Which driver is underperforming this week?" and get instant answers.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">⏱️</div>
        <h3>ETA Prediction</h3>
        <p>Smart models predict arrival times with 94% accuracy based on historical patterns.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🔔</div>
        <h3>Smart Alerts</h3>
        <p>Proactive notifications when deliveries are at risk of delay, with suggested corrective actions.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">🤖</div>
        <h3>Assistant</h3>
        <p>Chat with your delivery data in plain language. Ask questions, get insights, take action.</p>
      </div>
      <div class="feature-card">
        <div class="feature-icon">📍</div>
        <h3>Live GPS Tracking</h3>
        <p>Real-time driver location sharing with clients and enterprise admins.</p>
      </div>
    </div>
  </section>

  <!-- ROLES SECTION -->
  <section class="section roles-section">
    <div class="section-badge">👥 Roles</div>
    <h2 class="section-heading">Built for Everyone</h2>
    <div class="roles-grid">
      <div class="role-card enterprise-card">
        <div class="role-icon">🏢</div>
        <h3>Enterprise</h3>
        <ul>
          <li>✦ Full delivery management</li>
          <li>✦ Driver assignment & tracking</li>
          <li>✦ Smart route optimization</li>
          <li>✦ Automated reports</li>
          <li>✦ Smart assistant chatbot</li>
        </ul>
        <button class="btn btn-primary" (click)="router.navigate(['/signup'])">Get Started →</button>
      </div>
      <div class="role-card client-card">
        <div class="role-icon">👤</div>
        <h3>Client</h3>
        <ul>
          <li>✦ Real-time package tracking</li>
          <li>✦ Delivery history</li>
          <li>✦ ETA notifications</li>
          <li>✦ Driver contact info</li>
        </ul>
        <button class="btn btn-outline" (click)="router.navigate(['/signup'])">Join as Client →</button>
      </div>
      <div class="role-card driver-card">
        <div class="role-icon">🚗</div>
        <h3>Driver</h3>
        <ul>
          <li>✦ View assigned deliveries</li>
          <li>✦ One-tap status updates</li>
          <li>✦ GPS location sharing</li>
          <li>✦ Earnings & performance</li>
        </ul>
        <button class="btn btn-secondary" (click)="router.navigate(['/driver-access'])">Driver Access →</button>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-inner">
      <div class="logo footer-logo">
        <span class="logo-icon">🚀</span>
        <span>Smart<strong>Delivery</strong></span>
      </div>
      <p class="footer-copy">© 2024 SmartDelivery Platform — University Project Demo</p>
      <div class="footer-links">
        <span (click)="router.navigate(['/login'])">Login</span>
        <span (click)="router.navigate(['/signup'])">Sign Up</span>
        <span (click)="router.navigate(['/track'])">Track</span>
        <span (click)="router.navigate(['/driver-access'])">Drivers</span>
      </div>
    </div>
  </footer>
</div>
  `,
  styles: [`
.landing { min-height: 100vh; overflow-x: hidden; }

/* NAV */
.nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  background: rgba(255,255,255,0.92); backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.nav-inner {
  max-width: 1200px; margin: 0 auto;
  padding: 0 24px; height: 64px;
  display: flex; align-items: center; gap: 32px;
}
.logo {
  display: flex; align-items: center; gap: 8px;
  font-family: var(--font-display); font-size: 18px; font-weight: 600;
  cursor: pointer; color: var(--ink);
}
.logo strong { color: var(--accent); }
.logo-icon { font-size: 22px; }
.nav-links {
  display: flex; gap: 24px; flex: 1;
}
.nav-links a {
  font-size: 14px; font-weight: 500; color: #64748B;
  cursor: pointer; transition: color 0.2s;
}
.nav-links a:hover { color: var(--accent); }
.nav-actions { display: flex; gap: 8px; }

/* HERO */
.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  align-items: center; justify-content: center; text-align: center;
  padding: 120px 24px 80px;
  background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,77,28,0.08) 0%, transparent 60%),
              linear-gradient(180deg, #fff 0%, var(--surface) 100%);
}
.hero-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 16px; border-radius: 100px;
  background: var(--accent-soft); color: var(--accent);
  font-size: 13px; font-weight: 700; letter-spacing: 0.03em;
  margin-bottom: 24px;
  animation: fadeInUp 0.5s ease;
}
.hero-title {
  font-size: clamp(40px, 7vw, 80px); font-weight: 800; line-height: 1.1;
  margin-bottom: 20px; letter-spacing: -0.02em;
  animation: fadeInUp 0.5s 0.1s ease both;
}
.gradient-text {
  background: linear-gradient(135deg, var(--accent) 0%, #FF8C5A 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-subtitle {
  max-width: 580px; font-size: 18px; color: #64748B; line-height: 1.7;
  margin-bottom: 36px;
  animation: fadeInUp 0.5s 0.2s ease both;
}
.hero-actions {
  display: flex; flex-wrap: wrap; gap: 12px; justify-content: center;
  margin-bottom: 48px;
  animation: fadeInUp 0.5s 0.3s ease both;
}
.hero-stats {
  display: flex; align-items: center; gap: 0;
  background: white; border: 1px solid var(--border);
  border-radius: var(--radius-lg); padding: 20px 32px;
  box-shadow: var(--shadow-md);
  animation: fadeInUp 0.5s 0.4s ease both;
}
.stat { text-align: center; padding: 0 24px; }
.stat strong { display: block; font-family: var(--font-display); font-size: 24px; font-weight: 800; color: var(--ink); }
.stat span { font-size: 12px; color: #94A3B8; font-weight: 500; }
.stat-divider { width: 1px; height: 40px; background: var(--border); }

/* QUICK TRACK */
.quick-track {
  max-width: 700px; margin: 0 auto 0; padding: 0 24px 60px;
}
.track-card {
  background: var(--ink); color: white; border-radius: var(--radius-lg);
  padding: 32px; text-align: center;
}
.track-card h3 { font-size: 20px; font-weight: 700; margin-bottom: 8px; color: white; }
.track-card p { font-size: 14px; opacity: 0.6; margin-bottom: 20px; }
.track-input-row { display: flex; gap: 12px; }
.track-input-row .form-control { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); color: white; }
.track-input-row .form-control::placeholder { color: rgba(255,255,255,0.4); }
.track-input-row .form-control:focus { border-color: var(--accent); box-shadow: none; }

/* SECTIONS */
.section {
  max-width: 1200px; margin: 0 auto; padding: 80px 24px;
}
.section-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 14px; background: var(--surface); border: 1px solid var(--border);
  border-radius: 100px; font-size: 13px; font-weight: 600;
  color: #64748B; margin-bottom: 16px;
}
.section-heading {
  font-size: 40px; font-weight: 800; margin-bottom: 12px;
  letter-spacing: -0.02em;
}
.section-sub { font-size: 16px; color: #64748B; margin-bottom: 48px; }

/* HOW IT WORKS */
.steps-grid {
  display: flex; align-items: center; gap: 16px;
  flex-wrap: wrap;
}
.step-card {
  flex: 1; min-width: 220px; background: white;
  border: 1px solid var(--border); border-radius: var(--radius-lg);
  padding: 32px 24px; position: relative;
}
.step-num {
  position: absolute; top: 20px; right: 20px;
  font-family: var(--font-display); font-size: 32px; font-weight: 800;
  color: var(--border);
}
.step-icon { font-size: 36px; margin-bottom: 16px; }
.step-card h3 { font-size: 18px; font-weight: 700; margin-bottom: 10px; }
.step-card p { font-size: 14px; color: #64748B; line-height: 1.6; }
.step-arrow { font-size: 28px; color: var(--border); font-weight: 700; }

/* SMART FEATURES */
.features-section { background: transparent; }
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px;
}
.feature-card {
  background: white; border: 1px solid var(--border);
  border-radius: var(--radius-lg); padding: 28px;
  transition: all 0.25s;
}
.feature-card:hover { box-shadow: var(--shadow-md); transform: translateY(-4px); }
.feature-card.featured {
  border-color: var(--accent); background: linear-gradient(135deg, var(--accent-soft), #fff8f6);
}
.feature-icon { font-size: 32px; margin-bottom: 16px; }
.feature-card h3 { font-size: 17px; font-weight: 700; margin-bottom: 10px; }
.feature-card p { font-size: 14px; color: #64748B; line-height: 1.6; }
.feature-tag {
  display: inline-block; margin-top: 14px; padding: 4px 10px;
  background: var(--accent); color: white; border-radius: 4px;
  font-size: 11px; font-weight: 700; letter-spacing: 0.05em;
}

/* ROLES */
.roles-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
}
.role-card {
  border-radius: var(--radius-xl); padding: 36px 28px;
  border: 1px solid var(--border);
}
.enterprise-card { background: linear-gradient(135deg, var(--accent-soft), #FFF); }
.client-card { background: var(--surface); }
.driver-card { background: linear-gradient(135deg, var(--blue-soft), #FFF); }
.role-icon { font-size: 40px; margin-bottom: 16px; }
.role-card h3 { font-size: 22px; font-weight: 800; margin-bottom: 20px; }
.role-card ul { list-style: none; margin-bottom: 28px; }
.role-card li { padding: 6px 0; font-size: 14px; color: #475569; }

/* FOOTER */
.footer { background: var(--ink); color: white; padding: 40px 24px; }
.footer-inner {
  max-width: 1200px; margin: 0 auto;
  display: flex; align-items: center; flex-wrap: wrap; gap: 20px;
}
.footer-logo span { color: white; }
.footer-logo strong { color: var(--accent); }
.footer-copy { flex: 1; color: rgba(255,255,255,0.4); font-size: 13px; text-align: center; }
.footer-links { display: flex; gap: 20px; }
.footer-links span { font-size: 13px; color: rgba(255,255,255,0.5); cursor: pointer; transition: color 0.2s; }
.footer-links span:hover { color: white; }

@media (max-width: 768px) {
  .roles-grid { grid-template-columns: 1fr; }
  .steps-grid { flex-direction: column; }
  .step-arrow { transform: rotate(90deg); }
  .nav-links { display: none; }
  .hero-stats { flex-direction: column; }
  .stat-divider { width: 100%; height: 1px; }
}
  `]
})
export class LandingComponent {
  trackingInput = '';
  constructor(public router: Router) {}

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  trackPackage(): void {
    if (this.trackingInput.trim()) {
      this.router.navigate(['/track'], { queryParams: { id: this.trackingInput.trim() } });
    }
  }
}
