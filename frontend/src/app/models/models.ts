// src/app/models/models.ts

export type UserRole = 'enterprise' | 'client' | 'driver';
export type DeliveryStatus = 'pending' | 'assigned' | 'in_transit' | 'delivered' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
  company?: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  status: 'available' | 'busy' | 'offline';
  deliveriesCompleted: number;
  rating: number;
  location?: string;
  vehicle?: string;
}

export interface Delivery {
  id: string;
  trackingNumber: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  pickupAddress: string;
  deliveryAddress: string;
  packageDescription: string;
  driverId?: string;
  driverName?: string;
  status: DeliveryStatus;
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: Date;
  distance?: string;
  notes?: string;
  enterpriseId?: string;
}

export interface ChatMessage {
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export interface Report {
  totalDeliveries: number;
  deliveredToday: number;
  inTransit: number;
  pending: number;
  avgDeliveryTime: string;
  topDriver: string;
  topZone: string;
  driverRankings: { name: string; deliveries: number; rating: number }[];
  zoneActivity: { zone: string; deliveries: number }[];
}
