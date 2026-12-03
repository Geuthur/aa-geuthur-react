// React
import type { ReactNode } from "react";

// Third Party
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

// AA Geuthur React
import { withProvider } from "@/__tests__/testUtils";
import * as ApiCalls from "@/Api/calls";
import { useIsAdmin } from "@/Hooks/useIsAdmin";

const wrapper = ({ children }: { children: ReactNode }) => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return withProvider(<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>);
};

describe("useIsAdmin", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should be true for an admin", async () => {
    // Test Data
    vi.spyOn(ApiCalls, "loadUserData").mockResolvedValue({ user: { is_admin: true } } as never);

    // Test Action
    const { result } = renderHook(() => useIsAdmin(), { wrapper });

    // Expected Result
    await waitFor(() => expect(result.current).toBe(true));
  });

  it("should be false for a user without admin flag", async () => {
    // Test Data
    const spy = vi
      .spyOn(ApiCalls, "loadUserData")
      .mockResolvedValue({ user: { is_admin: false } } as never);

    // Test Action
    const { result } = renderHook(() => useIsAdmin(), { wrapper });

    // Expected Result
    await waitFor(() => expect(spy).toHaveBeenCalledTimes(1));
    expect(result.current).toBe(false);
  });

  it("should be false while loading and after an error", async () => {
    // Test Data
    const spy = vi.spyOn(ApiCalls, "loadUserData").mockRejectedValue(new Error("Failed"));

    // Test Action
    const { result } = renderHook(() => useIsAdmin(), { wrapper });

    // Expected Result
    expect(result.current).toBe(false);
    await waitFor(() => expect(spy).toHaveBeenCalledTimes(1));
    expect(result.current).toBe(false);
  });
});
