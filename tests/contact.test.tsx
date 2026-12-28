import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import ContactPage from "@/app/contact/page";
import { ContactForm } from "@/components/ContactForm";

describe("ContactForm validation and submission", () => {
  it("validates required fields on empty submit and focuses fullName", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Submit Inquiry" }));

    const fullNameInput = screen.getByLabelText(/Full name/i);
    const emailInput = screen.getByLabelText(/Email address/i);
    const topicSelect = screen.getByLabelText(/Inquiry topic/i);
    const messageInput = screen.getByRole("textbox", { name: /^Message/i });

    expect(fullNameInput).toHaveAttribute("aria-invalid", "true");
    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(topicSelect).toHaveAttribute("aria-invalid", "true");
    expect(messageInput).toHaveAttribute("aria-invalid", "true");
    expect(fullNameInput).toHaveFocus();

    expect(document.getElementById("fullName-error")).toHaveTextContent(
      "Please enter your full name."
    );
    expect(document.getElementById("email-error")).toHaveTextContent(
      "Please enter your email address."
    );
    expect(document.getElementById("topic-error")).toHaveTextContent(
      "Please select an inquiry topic."
    );
    expect(document.getElementById("message-error")).toHaveTextContent(
      "Please enter a brief message about your inquiry."
    );

    expect(fullNameInput.getAttribute("aria-describedby")).toContain("fullName-error");
  });

  it("validates format errors on blur and clears them when corrected", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    const emailInput = screen.getByLabelText(/Email address/i);
    await user.type(emailInput, "not-an-email");
    await user.tab();

    expect(emailInput).toHaveAttribute("aria-invalid", "true");
    expect(document.getElementById("email-error")).toHaveTextContent(
      "Enter an email address in the format name@example.com."
    );
    expect(document.querySelector('[aria-live="polite"]')).toHaveTextContent(
      "Enter an email address in the format name@example.com."
    );

    await user.clear(emailInput);
    await user.type(emailInput, "priya@example.com");
    expect(emailInput).toHaveAttribute("aria-invalid", "false");
    expect(document.getElementById("email-error")).toBeNull();

    const trackingInput = screen.getByLabelText(/Tracking ID/i);
    await user.type(trackingInput, "BAD-123");
    await user.tab();
    expect(document.getElementById("trackingId-error")).toHaveTextContent(
      "Use the format QS-123456, or leave this field blank."
    );
  });

  it("submits valid input into a client-side confirmation view and allows reset", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText(/Full name/i), "Priya Nair");
    await user.type(screen.getByLabelText(/Email address/i), "priya.nair@example.com");
    await user.selectOptions(
      screen.getByLabelText(/Inquiry topic/i),
      "Business Shipping Quote"
    );
    await user.type(screen.getByLabelText(/Tracking ID/i), "qs-104829");
    await user.type(
      screen.getByRole("textbox", { name: /^Message/i }),
      "We need scheduled next-day deliveries across Bengaluru and Mumbai."
    );
    await user.click(screen.getByRole("button", { name: "Submit Inquiry" }));

    expect(
      screen.getByRole("heading", { name: /Inquiry received \(demo preview\)/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/not sent to a server or email inbox/i)).toBeInTheDocument();
    expect(screen.getByText("QS-104829")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Send Another Inquiry" }));
    expect(screen.getByLabelText(/Full name/i)).toHaveValue("");
  });
});

describe("ContactPage layout and structured data", () => {
  it("renders single h1, customer-friendly wording, demo notice, and valid ContactPage JSON-LD", () => {
    const { container } = render(<ContactPage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByText(
        /Have a question about a shipment or our delivery services\? Send us your inquiry\./i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Demo form: Your information stays in this browser and is not sent to a server\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("complementary", { name: "Demo contact details" })).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/Phase 1|quickship\.example|client-side validation/i);

    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    expect(script?.textContent).not.toContain("quickship.example");
    const schema = JSON.parse(script?.textContent ?? "") as { "@type": string };
    expect(schema["@type"]).toBe("ContactPage");
  });
});
