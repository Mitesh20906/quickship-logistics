import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ServiceIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { DELIVERY_SERVICES } from "@/data/services";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  createPageMetadata,
} from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  title: "Delivery Services & Shipping Tiers",
  description:
    "Compare QuickShip delivery tiers including same-day express, next-day last-mile, scheduled freight, and e-commerce returns.",
  path: "/services",
});

const SERVICES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE_NAME} Delivery Services`,
  url: absoluteUrl("/services"),
  numberOfItems: DELIVERY_SERVICES.length,
  itemListElement: DELIVERY_SERVICES.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.shortDescription,
      url: `${absoluteUrl("/services")}#${service.id}`,
      serviceType: service.title,
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
  })),
};

export default function ServicesPage() {
  return (
    <section className="section-spacing">
      <JsonLd data={SERVICES_SCHEMA} />
      <div className="site-container space-y-12">
        <header className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Delivery Services
          </p>
          <h1 className="text-[length:var(--text-size-3xl)] font-bold leading-tight tracking-tight text-ink">
            Shipping options built for every schedule
          </h1>
          <p className="text-base text-ink-secondary">
            Choose from urgent local courier dispatch, overnight last-mile
            routes, scheduled freight, and reverse logistics tailored to your
            parcel weight and timing.
          </p>
        </header>

        {/* Full Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DELIVERY_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="qs-card flex scroll-mt-24 flex-col p-[var(--space-card-pad)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <ServiceIcon name={service.icon} />
              </div>

              <h2 className="mt-5 text-xl font-semibold text-ink">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {service.description}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-md border border-line-subtle bg-surface-subtle p-3 text-xs">
                <div>
                  <dt className="text-ink-muted">Delivery window</dt>
                  <dd className="mt-0.5 font-semibold text-ink">
                    {service.deliveryWindow}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Max weight</dt>
                  <dd className="mt-0.5 font-semibold text-ink">
                    {service.maxWeight}
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-secondary">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircleIcon
                      width={16}
                      height={16}
                      className="mt-0.5 shrink-0 text-brand"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-line-subtle pt-4 text-xs text-ink-muted">
                <strong className="font-semibold text-ink-secondary">
                  Best for:
                </strong>{" "}
                {service.idealFor}
              </p>
            </article>
          ))}
        </div>

        {/* At-a-glance Comparison Table */}
        <section
          aria-labelledby="comparison-heading"
          className="qs-card overflow-hidden"
        >
          <div className="border-b border-line-subtle px-6 py-4">
            <h2
              id="comparison-heading"
              className="text-lg font-semibold text-ink"
            >
              Service Comparison
            </h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              Quick overview of transit windows and parcel weight limits.
            </p>
          </div>
          <div
            className="overflow-x-auto"
            tabIndex={0}
            aria-label="Delivery service comparison table"
          >
            <table className="w-full min-w-[40rem] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-line-subtle bg-surface-subtle text-xs uppercase tracking-wide text-ink-muted">
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Service
                  </th>
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Typical Window
                  </th>
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Weight Limit
                  </th>
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Ideal For
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-subtle">
                {DELIVERY_SERVICES.map((service) => (
                  <tr key={service.id} className="hover:bg-surface-subtle/60">
                    <th
                      scope="row"
                      className="whitespace-nowrap px-6 py-3.5 text-start font-semibold text-ink"
                    >
                      {service.title}
                    </th>
                    <td className="whitespace-nowrap px-6 py-3.5 text-ink-secondary">
                      {service.deliveryWindow}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-ink-secondary">
                      {service.maxWeight}
                    </td>
                    <td className="px-6 py-3.5 text-ink-muted">
                      {service.idealFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA Banner */}
        <div className="qs-card flex flex-col gap-5 bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-ink">
              Need help choosing a shipping lane?
            </h2>
            <p className="text-sm text-ink-secondary">
              Reach out with your parcel volume and destinations via our contact
              form.
            </p>
          </div>
          <Link href="/contact" className="qs-btn-primary shrink-0">
            <span>Request Information</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
