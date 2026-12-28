import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import TrackPage from "@/app/track/page";
import { TrackingClient } from "@/components/TrackingClient";

describe("Parcel tracking flows (TrackingClient)", () => {
  it("renders demo data notice and initial sample shipments table", () => {
    render(<TrackingClient />);

    const note = screen.getByRole("note");
    expect(note).toHaveTextContent(/Demo Shipment Data/i);
    expect(note).not.toHaveTextContent(/Phase 1/i);
    const table = screen.getByRole("table");
    const rows = within(table).getAllByRole("row");
    // 1 header row + 4 demo shipments
    expect(rows).toHaveLength(5);
    expect(screen.getByRole("cell", { name: "Next-Day Last-Mile" })).toBeInTheDocument();
  });

  it("shows shipment details, progress steps, and timeline for valid tracking ID", async () => {
    const user = userEvent.setup();
    render(<TrackingClient />);

    const input = screen.getByLabelText("Tracking ID");
    await user.type(input, "  qs-104829  ");
    await user.click(screen.getByRole("button", { name: /Track Shipment/i }));

    expect(
      screen.getByRole("region", { name: /Tracking details for QS-104829/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Bengaluru Central Hub")).toBeInTheDocument();
    expect(screen.getByText("Mumbai — Andheri West")).toBeInTheDocument();

    const currentStep = screen
      .getAllByRole("listitem")
      .find((item) => item.getAttribute("aria-current") === "step");
    expect(currentStep).toHaveTextContent("In Transit");
    expect(
      screen.getByRole("heading", { name: "Shipment Timeline" })
    ).toBeInTheDocument();
  });

  it("supports clicking sample ID quick-select buttons", async () => {
    const user = userEvent.setup();
    render(<TrackingClient />);

    await user.click(screen.getByRole("button", { name: /QS-318762/i }));

    expect(
      screen.getByRole("region", { name: /Tracking details for QS-318762/i })
    ).toBeInTheDocument();
    expect(screen.getByText("Delivered on 27 Dec 2026")).toBeInTheDocument();
  });

  it("shows a validation error on blank submit and clears it when typing", async () => {
    const user = userEvent.setup();
    render(<TrackingClient />);

    await user.click(screen.getByRole("button", { name: /Track Shipment/i }));

    const input = screen.getByLabelText("Tracking ID");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent(/QS-104829/i);

    await user.type(input, "Q");
    expect(input).toHaveAttribute("aria-invalid", "false");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("displays a helpful not-found message for invalid tracking IDs", async () => {
    const user = userEvent.setup();
    render(<TrackingClient />);

    await user.type(screen.getByLabelText("Tracking ID"), "QS-999999");
    await user.click(screen.getByRole("button", { name: /Track Shipment/i }));

    expect(
      screen.getByRole("heading", { name: /No demo shipment found for QS-999999/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/QS-104829, QS-209415, QS-318762, QS-412058/)).toBeInTheDocument();
  });
});

describe("TrackPage server query parameter behavior", () => {
  it("loads the requested shipment directly from ?id= query param", async () => {
    const page = await TrackPage({
      searchParams: Promise.resolve({ id: "QS-318762" }),
    });
    render(page);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("region", { name: /Tracking details for QS-318762/i })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Tracking ID")).toHaveValue("QS-318762");
  });

  it("uses the first value when ?id= is passed as an array", async () => {
    const page = await TrackPage({
      searchParams: Promise.resolve({ id: ["QS-209415", "QS-999999"] }),
    });
    render(page);

    expect(
      screen.getByRole("region", { name: /Tracking details for QS-209415/i })
    ).toBeInTheDocument();
  });

  it("renders the sample shipments table when no ?id= query param is provided", async () => {
    const page = await TrackPage({
      searchParams: Promise.resolve({}),
    });
    render(page);

    expect(screen.getByRole("heading", { name: "Available Demo Shipments" })).toBeInTheDocument();
  });
});
