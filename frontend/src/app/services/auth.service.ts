// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { MockDataService } from './mock-data.service';
import { User } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private mockData: MockDataService, private router: Router) {}

  login(email: string, password: string): { success: boolean; message: string } {
    const user = this.mockData.getUserByEmail(email);
    if (!user) return { success: false, message: 'No account found with this email.' };
    if (user.password !== password) return { success: false, message: 'Incorrect password.' };
    localStorage.setItem('sd_current_user', JSON.stringify(user));
    return { success: true, message: 'Login successful!' };
  }

  signup(name: string, email: string, password: string, role: 'enterprise' | 'client', company?: string, phone?: string): { success: boolean; message: string } {
    const existing = this.mockData.getUserByEmail(email);
    if (existing) return { success: false, message: 'An account with this email already exists.' };
    const newUser: User = {
      id: 'u' + Date.now(),
      name, email, password, role, company, phone
    };
    this.mockData.addUser(newUser);
    localStorage.setItem('sd_current_user', JSON.stringify(newUser));
    return { success: true, message: 'Account created successfully!' };
  }

  driverLogin(email: string, password: string): { success: boolean; message: string } {
    const user = this.mockData.getUserByEmail(email);
    if (!user || user.role !== 'driver') return { success: false, message: 'No driver account found.' };
    if (user.password !== password) return { success: false, message: 'Incorrect password.' };
    localStorage.setItem('sd_current_user', JSON.stringify(user));
    return { success: true, message: 'Driver login successful!' };
  }

  logout(): void {
    localStorage.removeItem('sd_current_user');
    this.router.navigate(['/']);
  }

  getCurrentUser(): User | null {
    const raw = localStorage.getItem('sd_current_user');
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  hasRole(role: string): boolean {
    return this.getCurrentUser()?.role === role;
  }

  redirectToDashboard(): void {
    const user = this.getCurrentUser();
    if (!user) { this.router.navigate(['/login']); return; }
    switch (user.role) {
      case 'enterprise': this.router.navigate(['/enterprise']); break;
      case 'client': this.router.navigate(['/client']); break;
      case 'driver': this.router.navigate(['/driver']); break;
    }
  }
}
