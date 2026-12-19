/**
 * Copyright 2026 Circle Internet Group, Inc.  All rights reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, expect, it } from "vitest";
import { groupTransactionsByMonth } from "@/lib/utils/transaction-months";

describe("groupTransactionsByMonth", () => {
  const now = new Date(2026, 0, 10, 12);

  it.each(["en-US", "th-TH", "ja-JP"])("sorts across years in %s without parsing labels", locale => {
    const december = new Date(2025, 11, 31, 23, 59);
    const groups = groupTransactionsByMonth([
      { id: 1, created_at: new Date(2025, 0, 10).toISOString() },
      { id: 2, created_at: december.toISOString() },
      { id: 3, created_at: new Date(2026, 0, 1).toISOString() },
      { id: 4, created_at: new Date(2025, 11, 12).toISOString() },
    ], now, locale);

    expect(groups.map(group => group.transactions.map(tx => tx.id))).toEqual([[3], [2, 4], [1]]);
    expect(groups[0].label).toBe("This month");
    expect(groups[1].label).toBe(december.toLocaleString(locale, { month: "long", year: "numeric" }));
  });

  it("returns no groups when a search has no matches", () => {
    expect(groupTransactionsByMonth([], now)).toEqual([]);
  });
});
