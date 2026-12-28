import type { ProcessStep, ServiceItem } from "@/types/logistics";

export const DELIVERY_SERVICES: ServiceItem[] = [
  {
    id: "express-same-day",
    title: "Same-Day Express",
    shortDescription:
      "Urgent door-to-door urban delivery within hours for time-sensitive documents and parcels.",
    description:
      "Built for businesses and individuals that cannot wait until tomorrow. Our dedicated local courier network picks up directly from your doorstep and delivers across the metro area the very same day.",
    deliveryWindow: "Within 4–8 hours",
    maxWeight: "Up to 15 kg",
    idealFor: "Documents, medical supplies, urgent retail orders",
    features: [
      "Direct point-to-point courier dispatch",
      "Real-time milestone updates via tracking ID",
      "Proof of delivery confirmation",
      "Priority customer support line",
    ],
    icon: "bolt",
  },
  {
    id: "next-day-standard",
    title: "Next-Day Last-Mile",
    shortDescription:
      "Reliable overnight delivery connecting regional fulfillment hubs to residential and business doors.",
    description:
      "Our flagship last-mile service balances speed and predictable pricing. Parcels collected by our afternoon cutoff travel overnight through our regional sortation hubs for next-business-day delivery.",
    deliveryWindow: "Next business day",
    maxWeight: "Up to 30 kg",
    idealFor: "E-commerce brands, subscriptions, everyday parcels",
    features: [
      "Evening pickup windows across major cities",
      "Automated status notifications at every hub scan",
      "Flexible residential and office drop-off",
      "Two complimentary re-delivery attempts",
    ],
    icon: "truck",
  },
  {
    id: "scheduled-freight",
    title: "Scheduled Bulk & Freight",
    shortDescription:
      "Planned multi-parcel and palletized shipments with guaranteed delivery slots for growing teams.",
    description:
      "When your operations move larger volumes, QuickShip coordinates scheduled pickups, consolidated routing, and appointment-based deliveries so your receiving docks stay organized.",
    deliveryWindow: "1–3 business days",
    maxWeight: "Up to 500 kg",
    idealFor: "B2B restocks, retail chains, wholesale distributors",
    features: [
      "Time-window delivery appointments",
      "Consolidated multi-box shipment tracking",
      "Dedicated dispatch coordinator",
      "Tail-lift vehicle availability on request",
    ],
    icon: "box",
  },
  {
    id: "ecommerce-fulfillment",
    title: "E-Commerce Returns & Reverse",
    shortDescription:
      "Simple doorstep return pickups and hub inspection routing that keep your shoppers confident.",
    description:
      "Hassle-free returns turn one-time buyers into repeat customers. We collect return parcels straight from customer addresses, verify package condition at pickup, and route inventory back to your warehouse.",
    deliveryWindow: "2–4 business days",
    maxWeight: "Up to 25 kg",
    idealFor: "Online stores, apparel brands, electronics retailers",
    features: [
      "Paperless QR pickup options",
      "Return shipment status visibility",
      "Consolidated back-to-warehouse drop-offs",
      "Simple weekly pickup scheduling",
    ],
    icon: "shield",
  },
  {
    id: "regional-network",
    title: "Inter-City Corridor",
    shortDescription:
      "Scheduled linehaul connections linking commercial hubs across regional corridors efficiently.",
    description:
      "Our inter-city service connects major metropolitan regions through fixed daily departures, reducing transit uncertainty and keeping regional supply lines predictable.",
    deliveryWindow: "2–3 business days",
    maxWeight: "Up to 50 kg",
    idealFor: "Regional offices, spare parts, multi-city merchants",
    features: [
      "Fixed daily linehaul departures",
      "Hub-to-door or hub-to-hub handoff",
      "Tamper-evident seal handling",
      "Transparent milestone timestamps",
    ],
    icon: "globe",
  },
  {
    id: "timed-delivery",
    title: "Timed Slot Delivery",
    shortDescription:
      "Morning, afternoon, or evening delivery slots tailored to your customers' availability.",
    description:
      "Eliminate missed deliveries by letting recipients select a practical delivery window. Our route planning groups nearby stops within each slot for dependable arrival times.",
    deliveryWindow: "2-hour chosen slot",
    maxWeight: "Up to 25 kg",
    idealFor: "Fragile goods, high-value orders, busy households",
    features: [
      "Choice of morning, afternoon, or evening slots",
      "Pre-arrival driver check-in notice",
      "Careful handling guidelines enforced",
      "Optional signature verification",
    ],
    icon: "clock",
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Book a Pickup",
    description:
      "Choose the delivery speed that matches your shipment and share pickup and destination details.",
  },
  {
    number: "02",
    title: "Collection & Hub Scan",
    description:
      "A QuickShip courier collects your parcel and logs a tracking ID as it enters our sortation hub.",
  },
  {
    number: "03",
    title: "Routed Through Our Network",
    description:
      "Your package moves along the fastest regional corridor with timestamped scan updates along the way.",
  },
  {
    number: "04",
    title: "Doorstep Delivery",
    description:
      "Our last-mile driver completes delivery and records confirmation directly to the parcel timeline.",
  },
];
