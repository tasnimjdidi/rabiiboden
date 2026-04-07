// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/landing/landing.component').then(m => m.LandingComponent) },
  { path: 'login', loadComponent: () => import('./components/auth/login.component').then(m => m.LoginComponent) },
  { path: 'signup', loadComponent: () => import('./components/auth/signup.component').then(m => m.SignupComponent) },
  { path: 'driver-access', loadComponent: () => import('./components/auth/driver-login.component').then(m => m.DriverLoginComponent) },
  { path: 'track', loadComponent: () => import('./components/shared/tracking.component').then(m => m.TrackingComponent) },

  // Enterprise routes
  {
    path: 'enterprise',
    canActivate: [authGuard],
    data: { role: 'enterprise' },
    loadComponent: () => import('./components/enterprise/enterprise-layout.component').then(m => m.EnterpriseLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/enterprise/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'create-delivery', loadComponent: () => import('./components/enterprise/create-delivery.component').then(m => m.CreateDeliveryComponent) },
      { path: 'deliveries', loadComponent: () => import('./components/enterprise/deliveries.component').then(m => m.DeliveriesComponent) },
      { path: 'drivers', loadComponent: () => import('./components/enterprise/drivers.component').then(m => m.DriversComponent) },
      { path: 'route-optimization', loadComponent: () => import('./components/enterprise/route-optimization.component').then(m => m.RouteOptimizationComponent) },
      { path: 'reports', loadComponent: () => import('./components/enterprise/reports.component').then(m => m.ReportsComponent) },
    ]
  },

  // Driver routes
  {
    path: 'driver',
    canActivate: [authGuard],
    data: { role: 'driver' },
    loadComponent: () => import('./components/driver/driver-layout.component').then(m => m.DriverLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/driver/driver-dashboard.component').then(m => m.DriverDashboardComponent) },
    ]
  },

  // Client routes
  {
    path: 'client',
    canActivate: [authGuard],
    data: { role: 'client' },
    loadComponent: () => import('./components/client/client-layout.component').then(m => m.ClientLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/client/client-dashboard.component').then(m => m.ClientDashboardComponent) },
    ]
  },

  { path: '**', redirectTo: '' }
];
