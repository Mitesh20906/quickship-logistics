import type { Shipment } from "@/types/logistics";

/**
 * DEMO DATA ONLY
 * These sample shipments are static client-side fixtures created for
 * demonstration and testing in Phase 1. No live carrier API or database is used.
 */
export const DEMO_SHIPMENTS: Shipment[] = [
  {
    trackingId: "QS-104829",
    serviceType: "Next-Day Last-Mile",
    status: "In Transit",
    origin: "Bengaluru Central Hub",
    destination: "Mumbai — Andheri West",
    estimatedDelivery: "29 Dec 2026, by 6:00 PM",
    weight: "2.4 kg",
    recipientInitials: "A.M.",
    events: [
      {
        timestamp: "28 Dec 2026, 09:40 AM",
        location: "Pune Linehaul Gateway",
        status: "In Transit",
        description: "Parcel departed regional transit facility en route to Mumbai hub.",
      },
      {
        timestamp: "27 Dec 2026, 10:15 PM",
        location: "Bengaluru Central Hub",
        status: "In Transit",
        description: "Sorted and loaded onto overnight corridor transport.",
      },
      {
        timestamp: "27 Dec 2026, 04:20 PM",
        location: "Bengaluru — Indiranagar",
        status: "Picked Up",
        description: "Collected from sender doorstep by courier team.",
      },
      {
        timestamp: "27 Dec 2026, 11:05 AM",
        location: "QuickShip Dispatch",
        status: "Order Processed",
        description: "Shipping label generated and pickup scheduled.",
      },
    ],
  },
  {
    trackingId: "QS-209415",
    serviceType: "Same-Day Express",
    status: "Out for Delivery",
    origin: "Delhi — Okhla Hub",
    destination: "Gurugram — Cyber City",
    estimatedDelivery: "28 Dec 2026, 3:30 PM – 5:00 PM",
    weight: "0.8 kg",
    recipientInitials: "R.S.",
    events: [
      {
        timestamp: "28 Dec 2026, 01:15 PM",
        location: "Gurugram Last-Mile Depot",
        status: "Out for Delivery",
        description: "Assigned to local courier for final doorstep delivery.",
      },
      {
        timestamp: "28 Dec 2026, 11:50 AM",
        location: "Delhi — Okhla Hub",
        status: "In Transit",
        description: "Express dispatch completed and transferred to metro route.",
      },
      {
        timestamp: "28 Dec 2026, 10:10 AM",
        location: "New Delhi — Nehru Place",
        status: "Picked Up",
        description: "Priority parcel collected from sender office.",
      },
      {
        timestamp: "28 Dec 2026, 09:25 AM",
        location: "QuickShip Dispatch",
        status: "Order Processed",
        description: "Express booking confirmed and courier dispatched.",
      },
    ],
  },
  {
    trackingId: "QS-318762",
    serviceType: "Inter-City Corridor",
    status: "Delivered",
    origin: "Hyderabad Fulfillment Hub",
    destination: "Chennai — T. Nagar",
    estimatedDelivery: "Delivered on 27 Dec 2026",
    weight: "5.1 kg",
    recipientInitials: "P.K.",
    events: [
      {
        timestamp: "27 Dec 2026, 02:48 PM",
        location: "Chennai — T. Nagar",
        status: "Delivered",
        description: "Delivered to recipient address and signed on receipt.",
      },
      {
        timestamp: "27 Dec 2026, 08:30 AM",
        location: "Chennai South Depot",
        status: "Out for Delivery",
        description: "Loaded onto delivery van for scheduled morning run.",
      },
      {
        timestamp: "26 Dec 2026, 07:05 PM",
        location: "Hyderabad Fulfillment Hub",
        status: "In Transit",
        description: "Departed origin hub via south corridor linehaul.",
      },
      {
        timestamp: "26 Dec 2026, 01:40 PM",
        location: "Hyderabad — Gachibowli",
        status: "Picked Up",
        description: "Package scanned and picked up from merchant facility.",
      },
      {
        timestamp: "26 Dec 2026, 09:00 AM",
        location: "QuickShip Dispatch",
        status: "Order Processed",
        description: "Consignment record created and label issued.",
      },
    ],
  },
  {
    trackingId: "QS-412058",
    serviceType: "Scheduled Bulk & Freight",
    status: "Order Processed",
    origin: "Ahmedabad Regional Depot",
    destination: "Jaipur — Malviya Nagar",
    estimatedDelivery: "30 Dec 2026, by 5:00 PM",
    weight: "42.0 kg",
    recipientInitials: "V.T.",
    events: [
      {
        timestamp: "28 Dec 2026, 12:30 PM",
        location: "QuickShip Dispatch",
        status: "Order Processed",
        description: "Freight booking received; awaiting scheduled afternoon pickup.",
      },
    ],
  },
];

export const SHIPMENT_STATUS_STEPS = [
  "Order Processed",
  "Picked Up",
  "In Transit",
  "Out for Delivery",
  "Delivered",
] as const;

export function findDemoShipment(rawInput: string): Shipment | undefined {
  const normalized = rawInput.trim().toUpperCase();
  if (!normalized) return undefined;
  return DEMO_SHIPMENTS.find(
    (item) => item.trackingId.toUpperCase() === normalized
  );
}
