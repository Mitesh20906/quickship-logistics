"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, LogoMark, MenuIcon } from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/track", label: "Track Parcel" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu when Escape is pressed
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line-subtle bg-header backdrop-blur-sm">
      <div className="site-container flex min-h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="inline-flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-brand no-underline"
        >
          <LogoMark />
          <span className="text-ink">QuickShip</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className="nav-link whitespace-nowrap py-2 text-sm font-medium text-ink-secondary transition-colors hover:text-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:bg-surface-subtle md:hidden cursor-pointer"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="border-t border-line-subtle bg-surface md:hidden"
      >
        <ul className="site-container flex flex-col py-3">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className="nav-link flex min-h-12 items-center rounded-md px-3 text-base font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
