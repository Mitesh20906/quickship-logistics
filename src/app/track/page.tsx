import type { Metadata } from "next";
import { TrackingClient } from "@/components/TrackingClient";
import { createPageMetadata } from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  title: "Track Parcel",
  description:
    "Look up QuickShip demo shipment statuses, delivery progress milestones, and timestamped scan timelines using a sample tracking ID.",
  path: "/track",
});

interface TrackPageProps {
  searchParams: Promise<{ id?: string | string[] }>;
}

export default async function TrackPage({ searchParams }: TrackPageProps) {
  const params = await searchParams;
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id;
  const initialParam = rawId ?? "";

  return (
    <section className="section-spacing">
      <div className="site-container space-y-8">
        <header className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Parcel Tracking
          </p>
          <h1 className="text-[length:var(--text-size-3xl)] font-bold leading-tight tracking-tight text-ink">
            Track your shipment
          </h1>
          <p className="text-base text-ink-secondary">
            Enter a tracking ID below to view status milestones, origin and
            destination hubs, and timestamped scan events.
          </p>
        </header>

        <TrackingClient initialParam={initialParam} />
      </div>
    </section>
  );
}
