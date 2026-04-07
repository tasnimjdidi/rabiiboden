# 🚀 Smart Delivery Platform

A full Angular prototype of a smart delivery management platform for university project demonstration.

---

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
ng serve

# 3. Open browser
# http://localhost:4200
```

---

## 🔐 Demo Login Accounts

| Role | Email | Password | Access |
|------|-------|----------|--------|
| **Enterprise/Admin** | admin@smartdelivery.tn | admin123 | Full platform management |
| **Client** | client@demo.tn | client123 | Package tracking |
| **Driver — Ali** | ali@driver.com | driver123 | Driver dashboard |
| **Driver — Mohamed** | mohamed@driver.com | driver123 | Driver dashboard |
| **Driver — Sami** | sami@driver.com | driver123 | Driver dashboard |

> **Enterprise demo button** is pre-filled on the login page — just click it!

---

## 📱 Pages & Features

### Public Pages
| Page | URL | Description |
|------|-----|-------------|
| Landing | `/` | Hero, How it works, Smart features, role cards |
| Login | `/login` | Simulate auth with demo creds |
| Sign Up | `/signup` | Role selection (Enterprise / Client) |
| Driver Access | `/driver-access` | Special driver login |
| Public Tracking | `/track` | Track any delivery by number |

### Enterprise Dashboard (`/enterprise/...`)
| Page | URL | Feature |
|------|-----|---------|
| Dashboard | `/enterprise/dashboard` | KPIs, recent deliveries, Info banner |
| Create Delivery | `/enterprise/create-delivery` | Form with auto-driver assignment |
| Deliveries | `/enterprise/deliveries` | Full table, filters, inline status update |
| Drivers | `/enterprise/drivers` | Driver cards, GPS simulation, status control |
| Route Optimization | `/enterprise/route-optimization` | Animated route optimizer, route cards |
| Reports | `/enterprise/reports` | Auto-generated report with rankings |
| Chatbot | Floating button on all pages | Ask natural language delivery questions |

### Driver Dashboard (`/driver/dashboard`)
- View assigned deliveries
- Accept / Start / Mark Delivered buttons
- GPS location sharing toggle
- Navigate simulation

### Client Dashboard (`/client/dashboard`)
- Quick track input
- Active deliveries with mini progress bar
- Full delivery history table

---

## 🏗️ Project Structure

```
src/app/
├── app.component.ts          # Root component
├── app.config.ts             # Angular bootstrap config
├── app.routes.ts             # All routes with lazy loading
├── models/
│   └── models.ts             # TypeScript interfaces
├── services/
│   ├── auth.service.ts       # Login/signup/redirect
│   └── mock-data.service.ts  # LocalStorage data layer
├── guards/
│   └── auth.guard.ts         # Role-based route protection
└── components/
    ├── landing/
    │   └── landing.component.ts
    ├── auth/
    │   ├── login.component.ts
    │   ├── signup.component.ts
    │   └── driver-login.component.ts
    ├── enterprise/
    │   ├── enterprise-layout.component.ts  (sidebar)
    │   ├── dashboard.component.ts
    │   ├── create-delivery.component.ts
    │   ├── deliveries.component.ts
    │   ├── drivers.component.ts
    │   ├── route-optimization.component.ts
    │   └── reports.component.ts
    ├── driver/
    │   ├── driver-layout.component.ts
    │   └── driver-dashboard.component.ts
    ├── client/
    │   ├── client-layout.component.ts
    │   └── client-dashboard.component.ts
    └── shared/
        ├── chatbot.component.ts
        └── tracking.component.ts
```

---

## 🤖 Smart Features (Simulated)

### Route Optimizer
- Animated loading with step-by-step analysis
- Groups deliveries by driver and geography
- Shows estimated time + fuel savings
- Apply route to update delivery statuses

### Reports Generator
- Progress bar animation
- KPI cards: total, delivered, in-transit, avg time
- Driver performance rankings with bar charts
- Zone activity analysis
- Insights section with 4 recommendations

### Chatbot
- Floating button on all enterprise/driver pages
- Responds to natural language queries
- Has real data from localStorage:
  - "Generate delivery report for today"
  - "Which driver completed the most deliveries?"
  - "Show delayed deliveries"
  - "How many in transit?"

---

## 🎨 Design System

- **Font**: Syne (headings) + DM Sans (body)
- **Primary color**: `#FF4D1C` (orange-red accent)
- **Style**: Modern SaaS dashboard — dark sidebar, white cards
- **Status colors**:
  - 🔘 Gray = Pending
  - 🔵 Blue = In Transit / Assigned
  - 🟢 Green = Delivered

---

## 🔧 Tech Details

- Angular 17 (Standalone Components, lazy-loaded routes)
- Angular Reactive Forms
- TypeScript strict mode
- LocalStorage for persistent mock data
- No backend needed — fully frontend

---

## 📦 Mock Deliveries

| # | Route | Driver | Status |
|---|-------|--------|--------|
| #1001 | Tunis → Ariana | Mohamed Trabelsi | In Transit |
| #1002 | Sousse → Monastir | Sami Khelil | Assigned |
| #1003 | Sfax → Gabès | Ali Ben Salah | Pending |
| #1004 | Sousse → Tunis | Ali Ben Salah | Delivered |
| #1005 | Tunis → Manouba | Mohamed Trabelsi | Delivered |

---

Built with ❤️ for University Project Demonstration
