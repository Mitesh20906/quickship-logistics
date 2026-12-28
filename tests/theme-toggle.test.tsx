import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeToggle } from "@/components/ThemeToggle";

function createMeta(initial = "light dark"): HTMLMetaElement {
  const meta = document.createElement("meta");
  meta.name = "color-scheme";
  meta.content = initial;
  document.head.appendChild(meta);
  return meta;
}

function mockMatchMedia(initialDark: boolean) {
  let matches = initialDark;
  const listeners = new Set<() => void>();

  const mediaQuery = {
    get matches() {
      return matches;
    },
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn((_event: string, cb: () => void) => listeners.add(cb)),
    removeEventListener: vi.fn((_event: string, cb: () => void) => listeners.delete(cb)),
    dispatchEvent: vi.fn(),
  };

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation(() => mediaQuery),
  });

  return {
    setDark(next: boolean) {
      matches = next;
      listeners.forEach((cb) => cb());
    },
  };
}

describe("ThemeToggle light/dark mode functionality", () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  it("switches from system light to dark override and back to system default", async () => {
    const user = userEvent.setup();
    const meta = createMeta("light dark");
    render(<ThemeToggle />);

    const button = screen.getByRole("button", { name: "Switch to dark mode" });
    await user.click(button);

    expect(meta.content).toBe("dark");
    expect(window.localStorage.getItem("color-scheme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();

    // Toggling back matches OS (light), so override is removed instead of pinned
    await user.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(meta.content).toBe("light dark");
    expect(window.localStorage.getItem("color-scheme")).toBeNull();
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument();
  });

  it("loads a stored dark override on mount and syncs all matching meta tags", () => {
    window.localStorage.setItem("color-scheme", "dark");
    const meta1 = createMeta("light dark");
    const meta2 = createMeta("light dark");

    render(<ThemeToggle />);

    expect(meta1.content).toBe("dark");
    expect(meta2.content).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });

  it("follows OS preference changes when unpinned and keeps explicit overrides pinned", () => {
    const media = mockMatchMedia(false);
    const meta = createMeta("light dark");
    render(<ThemeToggle />);

    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeInTheDocument();

    act(() => {
      media.setDark(true);
    });
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();

    // Explicit override stays pinned across OS flips
    window.localStorage.setItem("color-scheme", "dark");
    act(() => {
      media.setDark(false);
    });
    expect(meta.content).toBe("light dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });

  it("syncs across browser tabs via storage event", () => {
    const meta = createMeta("light dark");
    render(<ThemeToggle />);

    act(() => {
      window.localStorage.setItem("color-scheme", "dark");
      window.dispatchEvent(new StorageEvent("storage", { key: "color-scheme" }));
    });

    expect(meta.content).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });

  it("still toggles theme for the session when localStorage throws", async () => {
    const user = userEvent.setup();
    const meta = createMeta("light dark");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage blocked");
    });

    render(<ThemeToggle />);
    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));

    expect(meta.content).toBe("dark");
    expect(screen.getByRole("button", { name: "Switch to light mode" })).toBeInTheDocument();
  });
});
