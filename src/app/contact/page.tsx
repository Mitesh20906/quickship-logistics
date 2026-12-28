import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  createPageMetadata,
} from "@/lib/site-config";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Support",
  description:
    "Contact QuickShip for parcel tracking questions, delivery window details, or business shipping inquiries.",
  path: "/contact",
});

const CONTACT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SITE_NAME}`,
  url: absoluteUrl("/contact"),
  about: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export default function ContactPage() {
  return (
    <section className="section-spacing">
      <JsonLd data={CONTACT_PAGE_SCHEMA} />
      <div className="site-container space-y-10">
        <header className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Contact Us
          </p>
          <h1 className="text-[length:var(--text-size-3xl)] font-bold leading-tight tracking-tight text-ink">
            Get in touch with QuickShip
          </h1>
          <p className="text-base text-ink-secondary">
            Have a question about a shipment or our delivery services? Send us
            your inquiry.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside
            aria-label="Demo contact details"
            className="space-y-6 lg:col-span-5"
          >
            <div className="qs-card space-y-5 p-6">
              <h2 className="text-lg font-semibold text-ink">
                Support Channels (Demo)
              </h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
                    <MailIcon />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Email</p>
                    <p className="text-ink-muted">
                      Demo only — no live inbox configured
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
                    <PhoneIcon />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Phone</p>
                    <p className="text-ink-muted">
                      Demo only — no live support line
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
                    <MapPinIcon />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">Regional Dispatch</p>
                    <p className="text-ink-muted">
                      Demo only — no active dispatch hub
                    </p>
                  </div>
                </li>
              </ul>

              <div className="border-t border-line-subtle pt-4 text-xs text-ink-muted">
                <p className="font-semibold text-ink-secondary">
                  Operating Hours (Demo)
                </p>
                <p className="mt-1">Monday – Saturday, 8:00 AM – 8:00 PM IST</p>
                <p className="mt-2">
                  Support channel details shown on this page are for
                  demonstration purposes only.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
