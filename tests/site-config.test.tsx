import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { JsonLd } from "@/components/JsonLd";
import { DEMO_SHIPMENTS, findDemoShipment } from "@/data/shipments";
import {
  SITE_FULL_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  createPageMetadata,
} from "@/lib/site-config";

describe("site-config helpers", () => {
  it("defaults SITE_URL to the production Vercel URL without quickship.example", () => {
    expect(SITE_URL).toBe("https://quickship-logistics-orpin.vercel.app");
    expect(SITE_URL).not.toContain("quickship.example");
  });

  it("builds normalized absolute URLs", () => {
    expect(absoluteUrl("/")).toBe(SITE_URL);
    expect(absoluteUrl("/track")).toBe(`${SITE_URL}/track`);
    expect(absoluteUrl("services")).toBe(`${SITE_URL}/services`);
  });

  it("creates complete page metadata with canonical, OG, and Twitter image", () => {
    const meta = createPageMetadata({
      title: "Track Parcel",
      description: "Track your demo shipment.",
      path: "/track",
    });

    expect(meta.title).toBe("Track Parcel");
    expect(meta.alternates?.canonical).toBe("/track");
    expect(meta.openGraph?.title).toBe(`Track Parcel | ${SITE_NAME}`);
    expect(meta.openGraph?.images).toEqual([
      expect.objectContaining({ url: "/opengraph-image", width: 1200, height: 630 }),
    ]);
    expect(meta.twitter?.images).toEqual(["/opengraph-image"]);
  });

  it("uses absolute title for the homepage full name", () => {
    const meta = createPageMetadata({
      title: SITE_FULL_NAME,
      description: "Homepage description.",
      path: "/",
    });

    expect(meta.title).toEqual({ absolute: SITE_FULL_NAME });
    expect(meta.alternates?.canonical).toBe("/");
  });
});

describe("crawl files (robots & sitemap)", () => {
  it("generates robots.txt pointing to sitemap.xml", () => {
    const config = robots();
    expect(config.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(config.sitemap).toBe(absoluteUrl("/sitemap.xml"));
    expect(config.host).toBe(SITE_URL);
  });

  it("generates sitemap.xml containing all four primary routes", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toEqual([
      SITE_URL,
      `${SITE_URL}/services`,
      `${SITE_URL}/track`,
      `${SITE_URL}/contact`,
    ]);
  });
});

describe("findDemoShipment helper", () => {
  it("finds valid demo shipments case-insensitively and ignores outer whitespace", () => {
    expect(findDemoShipment("QS-104829")?.trackingId).toBe("QS-104829");
    expect(findDemoShipment("  qs-318762  ")?.status).toBe("Delivered");
  });

  it("returns undefined for blank or unknown tracking IDs", () => {
    expect(findDemoShipment("")).toBeUndefined();
    expect(findDemoShipment("   ")).toBeUndefined();
    expect(findDemoShipment("QS-000000")).toBeUndefined();
  });

  it("includes four uniquely identified demo shipments", () => {
    const ids = new Set(DEMO_SHIPMENTS.map((s) => s.trackingId));
    expect(DEMO_SHIPMENTS).toHaveLength(4);
    expect(ids.size).toBe(4);
  });
});

describe("JsonLd component", () => {
  it("serializes valid JSON-LD and escapes < characters", () => {
    const { container } = render(
      <JsonLd data={{ "@context": "https://schema.org", name: "A <script> Test" }} />
    );
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(script?.textContent).not.toContain("<script>");
    expect(script?.textContent).toContain("\\u003cscript>");
    expect(JSON.parse(script?.textContent ?? "")).toEqual({
      "@context": "https://schema.org",
      name: "A <script> Test",
    });
  });
});
