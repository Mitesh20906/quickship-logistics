import type { Metadata } from "next";

const DEFAULT_SITE_URL = "https://quickship-logistics-orpin.vercel.app";

function normalizeBaseUrl(rawUrl?: string): string {
  const candidate = rawUrl?.trim();
  if (!candidate) return DEFAULT_SITE_URL;

  try {
    const parsed = new URL(candidate);
    return parsed.origin + parsed.pathname.replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_NAME = "QuickShip";
export const SITE_FULL_NAME = "QuickShip — Logistics & Parcel Tracking Platform";
export const SITE_DESCRIPTION =
  "Reliable last-mile delivery, regional parcel transport, and clear shipment tracking across urban and inter-city corridors.";

export function absoluteUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") return SITE_URL;
  return `${SITE_URL}${normalizedPath}`;
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = path === "/" ? "/" : path;
  const fullTitle =
    title === SITE_FULL_NAME ? title : `${title} | ${SITE_NAME}`;

  return {
    title: title === SITE_FULL_NAME ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: canonical,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: SITE_FULL_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
