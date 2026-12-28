"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircleIcon,
  CheckCircleIcon,
  MapPinIcon,
  SearchIcon,
} from "@/components/Icons";
import {
  DEMO_SHIPMENTS,
  SHIPMENT_STATUS_STEPS,
  findDemoShipment,
} from "@/data/shipments";
import type { Shipment, ShipmentStatus } from "@/types/logistics";

function getStatusBadgeClasses(status: ShipmentStatus): string {
  switch (status) {
    case "Delivered":
      return "bg-success-bg text-success-fg";
    case "Out for Delivery":
      return "bg-warning-bg text-warning-fg";
    case "In Transit":
    case "Picked Up":
      return "bg-info-bg text-info-fg";
    case "Order Processed":
      return "bg-neutral-bg text-neutral-fg";
  }
}

export function TrackingClient({ initialParam = "" }: { initialParam?: string }) {
  return <TrackingWorkspace key={initialParam} initialParam={initialParam} />;
}

function TrackingWorkspace({ initialParam }: { initialParam: string }) {
  const [inputValue, setInputValue] = useState(initialParam);
  const [submittedId, setSubmittedId] = useState(initialParam.toUpperCase());
  const [result, setResult] = useState<Shipment | null>(() =>
    initialParam ? (findDemoShipment(initialParam) ?? null) : null
  );
  const [validationError, setValidationError] = useState("");
  const [hasSearched, setHasSearched] = useState(Boolean(initialParam));

  const runLookup = (rawId: string) => {
    const trimmed = rawId.trim();
    if (!trimmed) {
      setValidationError("Enter a tracking ID such as QS-104829.");
      setResult(null);
      setHasSearched(false);
      return;
    }

    setValidationError("");
    setSubmittedId(trimmed.toUpperCase());
    setHasSearched(true);
    setResult(findDemoShipment(trimmed) ?? null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runLookup(inputValue);
  };

  const handleSampleClick = (trackingId: string) => {
    setInputValue(trackingId);
    runLookup(trackingId);
  };

  const currentStepIndex = result
    ? SHIPMENT_STATUS_STEPS.indexOf(result.status)
    : -1;

  return (
    <div className="space-y-8">
      {/* Clearly Identified Demo Data Notice */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-lg border border-line bg-accent-soft px-4 py-3 text-sm text-ink"
      >
        <AlertCircleIcon className="mt-0.5 shrink-0 text-accent" />
        <p>
          <strong className="font-semibold">Demo Shipment Data:</strong> This
          tracking lookup searches static sample records stored in the app for
          demonstration purposes. No live carrier API or database is connected.
        </p>
      </div>

      {/* Tracking Search Form */}
      <search className="qs-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="tracking-id"
              className="block text-sm font-semibold text-ink"
            >
              Tracking ID
            </label>
            <p id="tracking-id-hint" className="text-sm text-ink-muted">
              Format: <span className="font-mono">QS-104829</span> (not
              case-sensitive)
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="flex-1">
              <input
                id="tracking-id"
                name="trackingId"
                type="search"
                value={inputValue}
                onChange={(event) => {
                  setInputValue(event.target.value);
                  if (validationError) setValidationError("");
                }}
                placeholder="Enter tracking ID (e.g. QS-104829)"
                autoCorrect="off"
                autoCapitalize="characters"
                spellCheck={false}
                enterKeyHint="search"
                aria-invalid={validationError ? "true" : "false"}
                aria-describedby={
                  validationError
                    ? "tracking-id-hint tracking-id-error"
                    : "tracking-id-hint"
                }
                className="qs-input font-mono"
              />
              {validationError && (
                <p
                  id="tracking-id-error"
                  role="alert"
                  className="qs-error-msg"
                  data-visible="true"
                >
                  <AlertCircleIcon className="mt-0.5 shrink-0" />
                  <span>{validationError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="qs-btn-primary min-h-12 shrink-0 sm:px-6"
            >
              <SearchIcon />
              <span>Track Shipment</span>
            </button>
          </div>
        </form>

        {/* Quick Sample IDs */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line-subtle pt-4">
          <span className="text-xs font-medium uppercase tracking-wide text-ink-muted">
            Try sample IDs:
          </span>
          {DEMO_SHIPMENTS.map((sample) => (
            <button
              key={sample.trackingId}
              type="button"
              onClick={() => handleSampleClick(sample.trackingId)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-surface-subtle px-3 py-1 font-mono text-xs font-semibold text-ink-secondary transition-colors hover:border-brand hover:text-brand cursor-pointer"
            >
              <span>{sample.trackingId}</span>
              <span className="font-sans font-normal text-ink-muted">
                · {sample.status}
              </span>
            </button>
          ))}
        </div>
      </search>

      {/* Dynamic Lookup Result */}
      <div aria-live="polite" aria-atomic="true">
        {hasSearched && !result && (
          <section
            aria-label="Shipment not found"
            className="qs-card border-line p-6 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <AlertCircleIcon className="mt-1 shrink-0 text-danger-fg" />
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-ink">
                  No demo shipment found for{" "}
                  <span className="font-mono">{submittedId}</span>
                </h2>
                <p className="text-sm text-ink-muted">
                  Please check the tracking ID and try again, or select one of
                  the sample demo IDs above:{" "}
                  <span className="font-mono text-ink-secondary">
                    {DEMO_SHIPMENTS.map((s) => s.trackingId).join(", ")}
                  </span>
                  .
                </p>
              </div>
            </div>
          </section>
        )}

        {result && (
          <section
            aria-label={`Tracking details for ${result.trackingId}`}
            className="space-y-6"
          >
            {/* Shipment Overview Card */}
            <div className="qs-card p-6 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-line-subtle pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Demo Tracking ID
                  </p>
                  <h2 className="font-mono text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                    {result.trackingId}
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    {result.serviceType}
                  </p>
                </div>

                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold ${getStatusBadgeClasses(
                    result.status
                  )}`}
                >
                  {result.status === "Delivered" ? (
                    <CheckCircleIcon width={16} height={16} />
                  ) : (
                    <MapPinIcon width={16} height={16} />
                  )}
                  {result.status}
                </span>
              </div>

              <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Origin
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {result.origin}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Destination
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {result.destination}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Estimated Delivery
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {result.estimatedDelivery}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                    Parcel / Recipient
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {result.weight} · {result.recipientInitials}
                  </dd>
                </div>
              </dl>

              {/* Progress Steps */}
              <div className="mt-8 border-t border-line-subtle pt-6">
                <h3 className="text-sm font-semibold text-ink">
                  Delivery Progress
                </h3>
                <ol className="mt-4 grid gap-3 sm:grid-cols-5">
                  {SHIPMENT_STATUS_STEPS.map((step, index) => {
                    const isCompleted = index < currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    return (
                      <li
                        key={step}
                        aria-current={isCurrent ? "step" : undefined}
                        className={`rounded-md border px-3 py-2.5 text-xs font-medium ${
                          isCurrent
                            ? "border-brand bg-brand-soft text-brand font-semibold"
                            : isCompleted
                              ? "border-line bg-surface-subtle text-ink"
                              : "border-line-subtle bg-canvas text-ink-muted"
                        }`}
                      >
                        <span className="block text-[11px] uppercase tracking-wide">
                          {isCompleted
                            ? "Completed"
                            : isCurrent
                              ? "Current"
                              : "Pending"}
                        </span>
                        <span className="mt-0.5 block">{step}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Shipment Timeline */}
            <div className="qs-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink">
                Shipment Timeline
              </h3>
              <ol className="mt-5 space-y-5 border-s-2 border-line ps-5">
                {result.events.map((event, index) => (
                  <li key={`${event.timestamp}-${index}`} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -start-[1.6875rem] top-1 h-3 w-3 rounded-full border-2 border-surface ${
                        index === 0 ? "bg-brand" : "bg-line-strong"
                      }`}
                    />
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <p className="text-sm font-semibold text-ink">
                        {event.status} — {event.location}
                      </p>
                      <time className="text-xs font-medium text-ink-muted">
                        {event.timestamp}
                      </time>
                    </div>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {event.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </div>

      {/* Initial Overview Table of Available Demo Shipments */}
      {!hasSearched && (
        <section aria-labelledby="sample-shipments-heading" className="qs-card overflow-hidden">
          <div className="border-b border-line-subtle px-6 py-4">
            <h2
              id="sample-shipments-heading"
              className="text-base font-semibold text-ink"
            >
              Available Demo Shipments
            </h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              Select any record below or enter its tracking ID above to inspect
              its timeline.
            </p>
          </div>
          <div
            className="overflow-x-auto"
            tabIndex={0}
            aria-label="Sample shipments table"
          >
            <table className="w-full min-w-[38rem] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-line-subtle bg-surface-subtle text-xs uppercase tracking-wide text-ink-muted">
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Tracking ID
                  </th>
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Route
                  </th>
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Service
                  </th>
                  <th scope="col" className="px-6 py-3 text-start font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-end font-semibold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-subtle">
                {DEMO_SHIPMENTS.map((shipment) => (
                  <tr key={shipment.trackingId} className="hover:bg-surface-subtle/60">
                    <th
                      scope="row"
                      className="whitespace-nowrap px-6 py-3.5 text-start font-mono font-semibold text-ink"
                    >
                      {shipment.trackingId}
                    </th>
                    <td className="px-6 py-3.5 text-ink-secondary">
                      {shipment.origin} → {shipment.destination}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-ink-secondary">
                      {shipment.serviceType}
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${getStatusBadgeClasses(
                          shipment.status
                        )}`}
                      >
                        {shipment.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-3.5 text-end">
                      <button
                        type="button"
                        onClick={() => handleSampleClick(shipment.trackingId)}
                        className="text-sm font-semibold text-brand hover:underline cursor-pointer"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
