import Link from "next/link";
import { LogoMark } from "@/components/Icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-subtle bg-surface">
      <div className="site-container py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-brand no-underline"
            >
              <LogoMark />
              <span className="text-ink">QuickShip</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Dependable last-mile delivery, scheduled corridor freight, and
              clear parcel tracking for growing businesses and households.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">Platform</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link href="/" className="hover:text-brand hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/track"
                  className="hover:text-brand hover:underline"
                >
                  Track Parcel
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand hover:underline"
                >
                  Delivery Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-brand hover:underline"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">Services</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link
                  href="/services#express-same-day"
                  className="hover:text-brand hover:underline"
                >
                  Same-Day Express
                </Link>
              </li>
              <li>
                <Link
                  href="/services#next-day-standard"
                  className="hover:text-brand hover:underline"
                >
                  Next-Day Last-Mile
                </Link>
              </li>
              <li>
                <Link
                  href="/services#scheduled-freight"
                  className="hover:text-brand hover:underline"
                >
                  Scheduled Freight
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ecommerce-fulfillment"
                  className="hover:text-brand hover:underline"
                >
                  E-Commerce Returns
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-ink">Contact (Demo)</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
              <li>Email: Demo only (no live inbox)</li>
              <li>Phone: Demo only (not active)</li>
              <li>Mon – Sat, 8:00 AM – 8:00 PM IST</li>
              <li>Sample demonstration site</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 QuickShip Logistics. Demonstration website.</p>
          <p>
            Tracking records and contact details shown on this site are sample
            demo data.
          </p>
        </div>
      </div>
    </footer>
  );
}
