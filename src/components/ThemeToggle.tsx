"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

type ThemeScheme = "light" | "dark";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): ThemeScheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredScheme(): ThemeScheme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(override: ThemeScheme | null) {
  const metas = document.querySelectorAll<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  const targetContent = override ?? "light dark";
  metas.forEach((meta) => {
    meta.content = targetContent;
  });
}

/**
 * Accessible two-state color-scheme toggle backed by `<meta name="color-scheme">`.
 * - Defaults to the OS preference (`light dark`).
 * - Stores an explicit override only when it differs from the current OS scheme;
 *   reverting to the OS scheme removes the localStorage entry.
 * - Keeps multiple tabs synchronized via the `storage` event.
 */
export function ThemeToggle() {
  const [renderedScheme, setRenderedScheme] = useState<ThemeScheme | null>(
    null
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const syncFromEnvironment = () => {
      const stored = readStoredScheme();
      applyMetaScheme(stored);
      setRenderedScheme(stored ?? (media.matches ? "dark" : "light"));
    };

    syncFromEnvironment();

    const handleSystemChange = () => {
      // Do NOT erase an explicit stored override when the OS changes to match it.
      const stored = readStoredScheme();
      if (!stored) {
        setRenderedScheme(media.matches ? "dark" : "light");
      }
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        syncFromEnvironment();
      }
    };

    media.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      media.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleToggle = () => {
    const system = getSystemScheme();
    const current = renderedScheme ?? readStoredScheme() ?? system;
    const target: ThemeScheme = current === "dark" ? "light" : "dark";
    const nextOverride: ThemeScheme | null = target === system ? null : target;

    try {
      if (nextOverride) {
        window.localStorage.setItem(STORAGE_KEY, nextOverride);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Persistence may be blocked; still apply for the current session.
    }

    applyMetaScheme(nextOverride);
    setRenderedScheme(target);
  };

  const isDark = renderedScheme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md border border-line bg-surface px-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle cursor-pointer"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
      <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
