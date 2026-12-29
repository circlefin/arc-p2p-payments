// SPDX-License-Identifier: Apache-2.0

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { WalletBalance } from "@/components/wallet-balance";
import { useBalance } from "@/contexts/balanceContext";

vi.mock("@/contexts/balanceContext", () => ({ useBalance: vi.fn() }));
vi.mock("@/components/fund-wallet-button", () => ({ FundWalletButton: () => null }));
vi.mock("@/components/ui/skeleton", () => ({ Skeleton: () => null }));
vi.mock("sonner", () => ({ toast: {} }));

it.each([
  [0, "0 USDC"],
  [0.000001, "0.000001 USDC"],
  [0.009, "0.009 USDC"],
  [0.01, "0.01 USDC"],
  [12.3, "12.30 USDC"],
] as const)("displays a balance of %s USDC", (token, expected) => {
  vi.mocked(useBalance).mockReturnValue({
    balance: { native: 0, token, loading: false },
    isRefreshing: false,
    refreshBalances: vi.fn(),
  });
  expect(renderToStaticMarkup(createElement(WalletBalance))).toContain(`>${expected}<`);
});
