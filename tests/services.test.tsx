import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ServicesPage from "@/app/services/page";
import { DELIVERY_SERVICES } from "@/data/services";

describe("ServicesPage rendering, accessibility, and structured data", () => {
  it("renders all 6 delivery services with unique anchor IDs", () => {
    const { container } = render(<ServicesPage />);

    const h1s = screen.getAllByRole("heading", { level: 1 });
    expect(h1s).toHaveLength(1);

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(DELIVERY_SERVICES.length);

    for (const service of DELIVERY_SERVICES) {
      const card = container.querySelector(`#${service.id}`);
      expect(card).not.toBeNull();
      expect(within(card as HTMLElement).getByRole("heading", { name: service.title })).toBeInTheDocument();
    }
  });

  it("renders a keyboard-scrollable comparison table with semantic headers", () => {
    render(<ServicesPage />);

    const tableWrapper = screen.getByLabelText("Delivery service comparison table");
    expect(tableWrapper).toHaveAttribute("tabindex", "0");
    expect(tableWrapper).toHaveClass("overflow-x-auto");

    const table = within(tableWrapper).getByRole("table");
    const colHeaders = within(table).getAllByRole("columnheader");
    expect(colHeaders.map((h) => h.textContent)).toEqual([
      "Service",
      "Typical Window",
      "Weight Limit",
      "Ideal For",
    ]);

    const rowHeaders = within(table).getAllByRole("rowheader");
    expect(rowHeaders).toHaveLength(DELIVERY_SERVICES.length);
  });

  it("emits valid ItemList JSON-LD containing all services", () => {
    const { container } = render(<ServicesPage />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();

    const schema = JSON.parse(script?.textContent ?? "") as {
      "@type": string;
      numberOfItems: number;
      itemListElement: Array<{ item: { "@type": string; name: string } }>;
    };
    expect(schema["@type"]).toBe("ItemList");
    expect(schema.numberOfItems).toBe(DELIVERY_SERVICES.length);
    expect(schema.itemListElement[0].item["@type"]).toBe("Service");
  });
});
