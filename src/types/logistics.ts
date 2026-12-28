export type ShipmentStatus =
  | "Order Processed"
  | "Picked Up"
  | "In Transit"
  | "Out for Delivery"
  | "Delivered";

export interface TrackingEvent {
  timestamp: string;
  location: string;
  status: ShipmentStatus;
  description: string;
}

export interface Shipment {
  trackingId: string;
  serviceType: string;
  status: ShipmentStatus;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  weight: string;
  recipientInitials: string;
  events: TrackingEvent[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  deliveryWindow: string;
  maxWeight: string;
  idealFor: string;
  features: string[];
  icon: "bolt" | "truck" | "box" | "globe" | "shield" | "clock";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}
