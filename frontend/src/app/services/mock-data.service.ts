// src/app/services/mock-data.service.ts
import { Injectable } from '@angular/core';
import { User, Driver, Delivery, DeliveryStatus } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MockDataService {

  private defaultDrivers: Driver[] = [
    { id: 'd1', name: 'Ali Ben Salah', phone: '+216 55 123 456', email: 'ali@driver.com', status: 'available', deliveriesCompleted: 47, rating: 4.8, location: 'Tunis Centre', vehicle: 'Toyota Hilux' },
    { id: 'd2', name: 'Mohamed Trabelsi', phone: '+216 55 234 567', email: 'mohamed@driver.com', status: 'busy', deliveriesCompleted: 63, rating: 4.6, location: 'Ariana', vehicle: 'Renault Express' },
    { id: 'd3', name: 'Sami Khelil', phone: '+216 55 345 678', email: 'sami@driver.com', status: 'available', deliveriesCompleted: 38, rating: 4.9, location: 'Sousse', vehicle: 'Peugeot Partner' },
  ];

  private defaultDeliveries: Delivery[] = [
    {
      id: 'del1', trackingNumber: '#1001', clientName: 'Entreprise Alpha', clientPhone: '+216 71 111 000', clientEmail: 'alpha@corp.tn',
      pickupAddress: 'Avenue Habib Bourguiba, Tunis', deliveryAddress: 'Rue de Carthage, Ariana', packageDescription: 'Electronics - Laptops x3',
      driverId: 'd2', driverName: 'Mohamed Trabelsi', status: 'in_transit', createdAt: new Date('2024-01-15'), updatedAt: new Date(), estimatedDelivery: new Date(Date.now() + 2*60*60*1000), distance: '12 km', enterpriseId: 'ent1'
    },
    {
      id: 'del2', trackingNumber: '#1002', clientName: 'Société Beta', clientPhone: '+216 73 222 111', clientEmail: 'beta@sarl.tn',
      pickupAddress: 'Zone Industrielle, Sousse', deliveryAddress: 'Avenue du 7 Novembre, Monastir', packageDescription: 'Textile - Fabric rolls',
      driverId: 'd3', driverName: 'Sami Khelil', status: 'assigned', createdAt: new Date('2024-01-15'), updatedAt: new Date(), estimatedDelivery: new Date(Date.now() + 4*60*60*1000), distance: '28 km', enterpriseId: 'ent1'
    },
    {
      id: 'del3', trackingNumber: '#1003', clientName: 'Pharmacie Centrale', clientPhone: '+216 74 333 222',
      pickupAddress: 'Boulevard Taïeb Mehiri, Sfax', deliveryAddress: 'Rue Farhat Hached, Gabès', packageDescription: 'Medical Supplies - Priority',
      driverId: 'd1', driverName: 'Ali Ben Salah', status: 'pending', createdAt: new Date('2024-01-15'), updatedAt: new Date(), distance: '96 km', enterpriseId: 'ent1'
    },
    {
      id: 'del4', trackingNumber: '#1004', clientName: 'Boutique Zara TN', clientPhone: '+216 71 444 333',
      pickupAddress: 'Mall of Sousse, Sousse', deliveryAddress: 'City Stars Mall, Tunis', packageDescription: 'Fashion Items - Season Collection',
      driverId: 'd1', driverName: 'Ali Ben Salah', status: 'delivered', createdAt: new Date('2024-01-14'), updatedAt: new Date(), distance: '140 km', enterpriseId: 'ent1'
    },
    {
      id: 'del5', trackingNumber: '#1005', clientName: 'Restaurant El Aziz', clientPhone: '+216 71 555 444',
      pickupAddress: 'Marché Central, Tunis', deliveryAddress: 'Rue Ibn Khaldoun, Manouba', packageDescription: 'Food Supplies - Refrigerated',
      driverId: 'd2', driverName: 'Mohamed Trabelsi', status: 'delivered', createdAt: new Date('2024-01-14'), updatedAt: new Date(), distance: '18 km', enterpriseId: 'ent1'
    },
  ];

  private defaultUsers: User[] = [
    { id: 'ent1', name: 'Enterprise Admin', email: 'admin@smartdelivery.tn', password: 'admin123', role: 'enterprise', company: 'Smart Logistics TN' },
    { id: 'cli1', name: 'Client Demo', email: 'client@demo.tn', password: 'client123', role: 'client', phone: '+216 71 000 111' },
    { id: 'drv1', name: 'Ali Ben Salah', email: 'ali@driver.com', password: 'driver123', role: 'driver', phone: '+216 55 123 456' },
    { id: 'drv2', name: 'Mohamed Trabelsi', email: 'mohamed@driver.com', password: 'driver123', role: 'driver', phone: '+216 55 234 567' },
    { id: 'drv3', name: 'Sami Khelil', email: 'sami@driver.com', password: 'driver123', role: 'driver', phone: '+216 55 345 678' },
  ];

  constructor() {
    this.initializeData();
  }

  private initializeData(): void {
    if (!localStorage.getItem('sd_initialized')) {
      localStorage.setItem('sd_users', JSON.stringify(this.defaultUsers));
      localStorage.setItem('sd_drivers', JSON.stringify(this.defaultDrivers));
      localStorage.setItem('sd_deliveries', JSON.stringify(this.defaultDeliveries));
      localStorage.setItem('sd_initialized', 'true');
    }
  }

  getUsers(): User[] {
    return JSON.parse(localStorage.getItem('sd_users') || '[]');
  }

  getUserByEmail(email: string): User | undefined {
    return this.getUsers().find(u => u.email === email);
  }

  addUser(user: User): void {
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem('sd_users', JSON.stringify(users));
  }

  getDrivers(): Driver[] {
    return JSON.parse(localStorage.getItem('sd_drivers') || '[]');
  }

  updateDriverStatus(driverId: string, status: Driver['status']): void {
    const drivers = this.getDrivers();
    const idx = drivers.findIndex(d => d.id === driverId);
    if (idx !== -1) {
      drivers[idx].status = status;
      localStorage.setItem('sd_drivers', JSON.stringify(drivers));
    }
  }

  getDeliveries(): Delivery[] {
    const raw = JSON.parse(localStorage.getItem('sd_deliveries') || '[]');
    return raw.map((d: Delivery) => ({
      ...d,
      createdAt: new Date(d.createdAt),
      updatedAt: new Date(d.updatedAt),
    }));
  }

  getDeliveryByTracking(trackingNumber: string): Delivery | undefined {
    return this.getDeliveries().find(d => d.trackingNumber === trackingNumber);
  }

  getDeliveriesByDriver(driverId: string): Delivery[] {
    return this.getDeliveries().filter(d => d.driverId === driverId);
  }

  addDelivery(delivery: Delivery): void {
    const deliveries = this.getDeliveries();
    deliveries.push(delivery);
    localStorage.setItem('sd_deliveries', JSON.stringify(deliveries));
  }

  updateDeliveryStatus(deliveryId: string, status: DeliveryStatus): void {
    const deliveries = JSON.parse(localStorage.getItem('sd_deliveries') || '[]');
    const idx = deliveries.findIndex((d: Delivery) => d.id === deliveryId);
    if (idx !== -1) {
      deliveries[idx].status = status;
      deliveries[idx].updatedAt = new Date();
      localStorage.setItem('sd_deliveries', JSON.stringify(deliveries));
    }
  }

  resetData(): void {
    localStorage.removeItem('sd_initialized');
    this.initializeData();
  }
}
