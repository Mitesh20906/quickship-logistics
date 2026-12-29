import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { DELIVERY_SERVICES } from "@/data/services";

let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
}));

describe("SiteHeader navigation and responsive menu", () => {
  beforeEach(() => {
    mockPathname = "/";
  });

  it("renders all primary navigation links and marks the active route", () => {
    mockPathname = "/services";
    render(<SiteHeader />);

    const primaryNav = screen.getByRole("navigation", { name: "Primary" });
    expect(primaryNav).toHaveClass("hidden", "md:flex");

    const homeLink = within(primaryNav).getByRole("link", { name: "Home" });
    const trackLink = within(primaryNav).getByRole("link", { name: "Track Parcel" });
    const servicesLink = within(primaryNav).getByRole("link", { name: "Services" });
    const contactLink = within(primaryNav).getByRole("link", { name: "Contact" });

    expect(homeLink).toHaveAttribute("href", "/");
    expect(trackLink).toHaveAttribute("href", "/track");
    expect(servicesLink).toHaveAttribute("href", "/services");
    expect(contactLink).toHaveAttribute("href", "/contact");
    expect(servicesLink).toHaveAttribute("aria-current", "page");
    expect(homeLink).not.toHaveAttribute("aria-current");
  });

  it("opens and closes the mobile navigation menu and handles Escape", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);

    const menuButton = screen.getByRole("button", { name: "Open menu" });
    const mobileNav = document.getElementById("mobile-navigation");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(mobileNav).toHaveAttribute("hidden");
    expect(mobileNav).toHaveClass("md:hidden");

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(mobileNav).not.toHaveAttribute("hidden");
    expect(within(mobileNav!).getByRole("link", { name: "Track Parcel" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    expect(mobileNav).toHaveAttribute("hidden");
  });
});

describe("HomePage content and accessibility", () => {
  it("renders hero, company intro, 3 featured services, 4 steps, CTA, and valid JSON-LD", () => {
    const { container } = render(<HomePage />);

    // Exactly one h1
    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(/Predictable delivery/i);

    // Quick parcel lookup GET form inside <search>
    const searchRegion = container.querySelector("search");
    expect(searchRegion).not.toBeNull();
    const form = searchRegion?.querySelector("form");
    expect(form).toHaveAttribute("action", "/track");
    expect(form).toHaveAttribute("method", "GET");
    expect(screen.getByLabelText("Tracking ID")).toHaveAttribute("name", "id");

    // Sample links navigate with query param
    expect(screen.getByRole("link", { name: "QS-104829" })).toHaveAttribute(
      "href",
      "/track?id=QS-104829"
    );

    // Featured services (first 3)
    const servicesHeading = screen.getByRole("heading", {
      name: /Flexible shipping for every timeline/i,
    });
    const servicesSection = servicesHeading.closest("section");
    expect(within(servicesSection!).getAllByRole("article")).toHaveLength(3);

    // How it works (4 steps)
    const howHeading = screen.getByRole("heading", {
      name: /Four straightforward steps/i,
    });
    const howSection = howHeading.closest("section");
    expect(within(howSection!).getAllByRole("listitem")).toHaveLength(4);

    // Bottom CTA copy (clear demo disclosure, no developer-oriented wording)
    expect(
      screen.getByText(
        "Try our demo parcel tracker or visit our contact page to preview the inquiry form."
      )
    ).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/validated contact form/i);

    // Organization & WebSite JSON-LD
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(script?.textContent).not.toContain("quickship.example");
    const schema = JSON.parse(script?.textContent ?? "") as {
      "@graph": Array<Record<string, unknown>>;
    };
    expect(schema["@graph"].map((node) => node["@type"])).toEqual([
      "Organization",
      "WebSite",
    ]);
    const orgNode = schema["@graph"][0];
    expect(orgNode.name).toBe("QuickShip");
    expect(orgNode.url).toBe("https://quickship-logistics-orpin.vercel.app");
    expect(orgNode.logo).toBe(
      "https://quickship-logistics-orpin.vercel.app/icon.svg"
    );
    expect(orgNode).not.toHaveProperty("email");
    expect(orgNode).not.toHaveProperty("telephone");
    expect(orgNode).not.toHaveProperty("address");
  });
});

describe("SiteFooter links and demo disclosure", () => {
  it("links to valid service anchors and discloses sample demo data", () => {
    const { container } = render(<SiteFooter />);

    const validServiceIds = new Set(DELIVERY_SERVICES.map((s) => s.id));
    const serviceLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/services#"));

    expect(serviceLinks.length).toBeGreaterThan(0);
    for (const link of serviceLinks) {
      const id = link.getAttribute("href")?.replace("/services#", "") ?? "";
      expect(validServiceIds.has(id)).toBe(true);
    }

    expect(screen.getByText(/sample demo data/i)).toBeInTheDocument();
    expect(screen.getByText(/Demonstration website/i)).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Phase 1|prototype|quickship\.example/i);
  });
});
