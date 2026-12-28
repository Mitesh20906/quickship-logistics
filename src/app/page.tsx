import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  SearchIcon,
  ServiceIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { DELIVERY_SERVICES, HOW_IT_WORKS_STEPS } from "@/data/services";
import {
  DEMO_CONTACT,
  SITE_DESCRIPTION,
  SITE_FULL_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  createPageMetadata,
} from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  title: SITE_FULL_NAME,
  description: SITE_DESCRIPTION,
  path: "/",
});

const ORGANIZATION_AND_WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      email: DEMO_CONTACT.email,
      telephone: DEMO_CONTACT.phone,
      logo: absoluteUrl("/icon.svg"),
      address: {
        "@type": "PostalAddress",
        streetAddress: DEMO_CONTACT.streetAddress,
        addressLocality: DEMO_CONTACT.locality,
        addressRegion: DEMO_CONTACT.region,
        postalCode: DEMO_CONTACT.postalCode,
        addressCountry: DEMO_CONTACT.country,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  ],
};

const FEATURED_SERVICES = DELIVERY_SERVICES.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <JsonLd data={ORGANIZATION_AND_WEBSITE_SCHEMA} />
      {/* Hero Section */}
      <section className="border-b border-line-subtle bg-surface">
        <div className="site-container grid gap-10 py-14 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand">
              Last-Mile Logistics &amp; Parcel Tracking
            </p>

            <h1 className="max-w-2xl text-[length:var(--text-size-4xl)] font-bold leading-[1.12] tracking-tight text-ink">
              Predictable delivery from dispatch hub to doorstep.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              QuickShip helps e-commerce teams, offices, and households move
              parcels across urban and inter-city routes with clear milestone
              visibility at every step.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/track" className="qs-btn-primary">
                <SearchIcon width={16} height={16} />
                <span>Track a Parcel</span>
              </Link>
              <Link href="/services" className="qs-btn-secondary">
                <span>Explore Services</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          {/* Quick-Track Preview Card (uses GET navigation to /track?id=...) */}
          <div className="lg:col-span-5">
            <div className="qs-card border-line bg-canvas p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-ink">
                  Quick Parcel Lookup
                </h2>
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                  Demo Data
                </span>
              </div>
              <p className="mt-1.5 text-sm text-ink-muted">
                Enter a sample tracking ID to inspect shipment status and scan
                history.
              </p>

              <search className="mt-5">
                <form action="/track" method="GET" className="space-y-3">
                  <label
                    htmlFor="hero-tracking-id"
                    className="block text-xs font-semibold uppercase tracking-wide text-ink-secondary"
                  >
                    Tracking ID
                  </label>
                  <input
                    id="hero-tracking-id"
                    name="id"
                    type="search"
                    defaultValue=""
                    placeholder="e.g. QS-104829"
                    autoCorrect="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    className="qs-input font-mono"
                  />
                  <button type="submit" className="qs-btn-primary w-full">
                    <SearchIcon width={16} height={16} />
                    <span>Check Status</span>
                  </button>
                </form>
              </search>

              <div className="mt-5 border-t border-line-subtle pt-4 text-xs text-ink-muted">
                <span className="font-medium text-ink-secondary">
                  Sample IDs:
                </span>{" "}
                <Link
                  href="/track?id=QS-104829"
                  className="font-mono font-semibold text-brand hover:underline"
                >
                  QS-104829
                </Link>
                ,{" "}
                <Link
                  href="/track?id=QS-209415"
                  className="font-mono font-semibold text-brand hover:underline"
                >
                  QS-209415
                </Link>
                ,{" "}
                <Link
                  href="/track?id=QS-318762"
                  className="font-mono font-semibold text-brand hover:underline"
                >
                  QS-318762
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section aria-labelledby="about-heading" className="section-spacing">
        <div className="site-container grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              About QuickShip
            </p>
            <h2
              id="about-heading"
              className="text-[length:var(--text-size-3xl)] font-bold leading-tight tracking-tight text-ink"
            >
              Built around clarity, careful handling, and on-time handoffs.
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-base leading-relaxed text-ink-secondary">
              QuickShip is a logistics and last-mile delivery platform designed
              to remove guesswork from local and regional shipping. From urgent
              single-envelope couriers to scheduled multi-box dispatches, every
              parcel follows a consistent scan-and-verify workflow.
            </p>
            <p className="text-base leading-relaxed text-ink-secondary">
              We focus on practical fundamentals: clear pickup cutoffs,
              readable status updates, straightforward service tiers, and
              accessible digital tools that work reliably on desktop, tablet,
              and mobile devices.
            </p>

            <ul className="grid gap-3 pt-2 sm:grid-cols-2">
              {[
                "Door-to-door courier collection",
                "Timestamped hub scan updates",
                "Dedicated B2B & e-commerce lanes",
                "Accessible light and dark interface",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-medium text-ink"
                >
                  <CheckCircleIcon
                    width={18}
                    height={18}
                    className="shrink-0 text-brand"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Delivery Services Preview */}
      <section
        aria-labelledby="services-heading"
        className="section-spacing border-y border-line-subtle bg-surface-subtle"
      >
        <div className="site-container space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Delivery Services
              </p>
              <h2
                id="services-heading"
                className="text-[length:var(--text-size-3xl)] font-bold leading-tight tracking-tight text-ink"
              >
                Flexible shipping for every timeline
              </h2>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              <span>View all {DELIVERY_SERVICES.length} services</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {FEATURED_SERVICES.map((service) => (
              <article
                key={service.id}
                className="qs-card flex flex-col p-[var(--space-card-pad)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <ServiceIcon name={service.icon} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                  {service.shortDescription}
                </p>

                <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line-subtle pt-4 text-xs">
                  <div>
                    <dt className="text-ink-muted">Speed</dt>
                    <dd className="font-semibold text-ink">
                      {service.deliveryWindow}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Capacity</dt>
                    <dd className="font-semibold text-ink">
                      {service.maxWeight}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/services#${service.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                >
                  <span>Service details</span>
                  <ArrowRightIcon width={14} height={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-heading" className="section-spacing">
        <div className="site-container space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              How It Works
            </p>
            <h2
              id="how-heading"
              className="text-[length:var(--text-size-3xl)] font-bold leading-tight tracking-tight text-ink"
            >
              Four straightforward steps from pickup to arrival
            </h2>
          </div>

          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.number}
                className="qs-card flex flex-col p-[var(--space-card-pad)]"
              >
                <span className="font-mono text-2xl font-bold text-brand">
                  {step.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bottom Call to Action */}
      <section className="pb-16 sm:pb-20">
        <div className="site-container">
          <div className="rounded-2xl border border-line bg-hero-panel px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl space-y-2">
                <h2 className="text-[length:var(--text-size-2xl)] font-bold tracking-tight">
                  Ready to check a shipment or ask about shipping options?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Try our demo parcel tracker or send an inquiry through our
                  validated contact form.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/track"
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 no-underline transition-colors hover:bg-slate-200"
                >
                  Track Demo Parcel
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-500 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-slate-800"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
