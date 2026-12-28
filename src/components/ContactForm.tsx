"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircleIcon, CheckCircleIcon } from "@/components/Icons";

interface FormValues {
  fullName: string;
  email: string;
  topic: string;
  trackingId: string;
  message: string;
}

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  topic: "",
  trackingId: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TRACKING_PATTERN = /^QS-\d{6}$/i;

function validateField(name: FieldName, value: string): string {
  const trimmed = value.trim();

  switch (name) {
    case "fullName":
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(trimmed)) {
        return "Enter an email address in the format name@example.com.";
      }
      return "";
    case "topic":
      if (!trimmed) return "Please select an inquiry topic.";
      return "";
    case "trackingId":
      if (trimmed && !TRACKING_PATTERN.test(trimmed)) {
        return "Use the format QS-123456, or leave this field blank.";
      }
      return "";
    case "message":
      if (!trimmed) return "Please enter a brief message about your inquiry.";
      if (trimmed.length < 15) {
        return "Please provide at least 15 characters so we can assist you.";
      }
      return "";
  }
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {}
  );
  const [announcement, setAnnouncement] = useState("");
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (name: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));

    // Clear an existing error while the user actively corrects the field
    if (errors[name]) {
      const nextError = validateField(name, value);
      if (!nextError) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[name];
          return copy;
        });
      }
    }
  };

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const message = validateField(name, values[name]);
    setErrors((prev) => {
      const copy = { ...prev };
      if (message) {
        copy[name] = message;
      } else {
        delete copy[name];
      }
      return copy;
    });
    if (message) {
      setAnnouncement(message);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const fieldOrder: FieldName[] = [
      "fullName",
      "email",
      "topic",
      "trackingId",
      "message",
    ];
    const nextErrors: FormErrors = {};
    const allTouched: Partial<Record<FieldName, boolean>> = {};

    for (const field of fieldOrder) {
      allTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) nextErrors[field] = err;
    }

    setTouched(allTouched);
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((field) => Boolean(nextErrors[field]));
    if (firstInvalid) {
      setAnnouncement(
        `Form could not be submitted. ${nextErrors[firstInvalid]}`
      );
      const element = formRef.current?.elements.namedItem(firstInvalid);
      if (element instanceof HTMLElement) {
        element.focus();
      }
      return;
    }

    setSubmittedData({
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      topic: values.topic,
      trackingId: values.trackingId.trim().toUpperCase(),
      message: values.message.trim(),
    });
    setAnnouncement("Your demo inquiry passed validation.");
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched({});
    setSubmittedData(null);
    setAnnouncement("");
  };

  const getDescribedBy = (
    name: FieldName,
    hintId?: string
  ): string | undefined => {
    const ids: string[] = [];
    if (hintId) ids.push(hintId);
    if (touched[name] && errors[name]) ids.push(`${name}-error`);
    return ids.length ? ids.join(" ") : undefined;
  };

  if (submittedData) {
    return (
      <section
        aria-labelledby="contact-success-heading"
        className="qs-card space-y-5 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircleIcon className="mt-0.5 shrink-0 text-success-fg" />
          <div className="space-y-1">
            <h2
              id="contact-success-heading"
              className="text-xl font-semibold text-ink"
            >
              Inquiry received (demo preview)
            </h2>
            <p className="text-sm text-ink-muted">
              Thank you, {submittedData.fullName}. This contact form is a
              demonstration, so your message stayed in this browser and was not
              sent to a server or email inbox.
            </p>
          </div>
        </div>

        <dl className="grid gap-4 rounded-lg border border-line-subtle bg-surface-subtle p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-ink-muted">Email</dt>
            <dd className="mt-0.5 text-ink">{submittedData.email}</dd>
          </div>
          <div>
            <dt className="font-medium text-ink-muted">Topic</dt>
            <dd className="mt-0.5 text-ink">{submittedData.topic}</dd>
          </div>
          {submittedData.trackingId && (
            <div>
              <dt className="font-medium text-ink-muted">Tracking ID</dt>
              <dd className="mt-0.5 font-mono text-ink">
                {submittedData.trackingId}
              </dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="font-medium text-ink-muted">Message</dt>
            <dd className="mt-0.5 whitespace-pre-wrap text-ink">
              {submittedData.message}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={handleReset}
          className="qs-btn-secondary"
        >
          Send Another Inquiry
        </button>
      </section>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
      className="qs-card space-y-6 p-6 sm:p-8"
    >
      <div>
        <h2
          id="contact-form-heading"
          className="text-xl font-semibold text-ink"
        >
          Send Us a Message
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Required fields are marked with <span aria-hidden="true">*</span>.
        </p>
      </div>

      {/* Single polite live region for dynamic error announcements */}
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-semibold text-ink"
          >
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={touched.fullName && errors.fullName ? "true" : "false"}
            aria-describedby={getDescribedBy("fullName")}
            className={`qs-input ${
              touched.fullName && errors.fullName ? "user-invalid-fallback" : ""
            }`}
          />
          {touched.fullName && errors.fullName && (
            <p
              id="fullName-error"
              className="qs-error-msg"
              data-visible="true"
            >
              <AlertCircleIcon className="mt-0.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-semibold text-ink"
          >
            Email address <span aria-hidden="true">*</span>
          </label>
          <span id="email-hint" className="mb-1.5 block text-xs text-ink-muted">
            Format: name@example.com
          </span>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={touched.email && errors.email ? "true" : "false"}
            aria-describedby={getDescribedBy("email", "email-hint")}
            className={`qs-input ${
              touched.email && errors.email ? "user-invalid-fallback" : ""
            }`}
          />
          {touched.email && errors.email && (
            <p id="email-error" className="qs-error-msg" data-visible="true">
              <AlertCircleIcon className="mt-0.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="topic"
              className="mb-1.5 block text-sm font-semibold text-ink"
            >
              Inquiry topic <span aria-hidden="true">*</span>
            </label>
            <select
              id="topic"
              name="topic"
              required
              value={values.topic}
              onChange={(e) => {
                updateField("topic", e.target.value);
                setTouched((prev) => ({ ...prev, topic: true }));
                const msg = validateField("topic", e.target.value);
                setErrors((prev) => {
                  const copy = { ...prev };
                  if (msg) copy.topic = msg;
                  else delete copy.topic;
                  return copy;
                });
              }}
              onBlur={() => handleBlur("topic")}
              aria-invalid={touched.topic && errors.topic ? "true" : "false"}
              aria-describedby={getDescribedBy("topic")}
              className={`qs-input ${
                touched.topic && errors.topic ? "user-invalid-fallback" : ""
              }`}
            >
              <option value="">Select a topic...</option>
              <option value="Parcel Tracking Help">Parcel Tracking Help</option>
              <option value="Business Shipping Quote">
                Business Shipping Quote
              </option>
              <option value="Scheduled Bulk & Freight">
                Scheduled Bulk &amp; Freight
              </option>
              <option value="E-Commerce Returns">E-Commerce Returns</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
            {touched.topic && errors.topic && (
              <p id="topic-error" className="qs-error-msg" data-visible="true">
                <AlertCircleIcon className="mt-0.5 shrink-0" />
                <span>{errors.topic}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="trackingId"
              className="mb-1 block text-sm font-semibold text-ink"
            >
              Tracking ID <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="trackingId"
              name="trackingId"
              type="text"
              placeholder="e.g. QS-104829"
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              enterKeyHint="next"
              value={values.trackingId}
              onChange={(e) => updateField("trackingId", e.target.value)}
              onBlur={() => handleBlur("trackingId")}
              aria-invalid={
                touched.trackingId && errors.trackingId ? "true" : "false"
              }
              aria-describedby={getDescribedBy("trackingId", "trackingId-hint")}
              className={`qs-input font-mono ${
                touched.trackingId && errors.trackingId
                  ? "user-invalid-fallback"
                  : ""
              }`}
            />
            <span
              id="trackingId-hint"
              className="mt-1 block text-xs text-ink-muted"
            >
              Format: QS- followed by 6 digits
            </span>
            {touched.trackingId && errors.trackingId && (
              <p
                id="trackingId-error"
                className="qs-error-msg"
                data-visible="true"
              >
                <AlertCircleIcon className="mt-0.5 shrink-0" />
                <span>{errors.trackingId}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1 block text-sm font-semibold text-ink"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <span
            id="message-hint"
            className="mb-1.5 block text-xs text-ink-muted"
          >
            Minimum 15 characters.
          </span>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            minLength={15}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={touched.message && errors.message ? "true" : "false"}
            aria-describedby={getDescribedBy("message", "message-hint")}
            className={`qs-input min-h-32 resize-y ${
              touched.message && errors.message ? "user-invalid-fallback" : ""
            }`}
          />
          {touched.message && errors.message && (
            <p id="message-error" className="qs-error-msg" data-visible="true">
              <AlertCircleIcon className="mt-0.5 shrink-0" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-line-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          Demo form: Your information stays in this browser and is not sent to a
          server.
        </p>
        <button type="submit" className="qs-btn-primary sm:min-w-44">
          Submit Inquiry
        </button>
      </div>
    </form>
  );
}
