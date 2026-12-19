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

function monthKey(date: Date) {
  return date.getFullYear() * 12 + date.getMonth();
}

export function groupTransactionsByMonth<T extends { created_at: string }>(
  transactions: readonly T[],
  now = new Date(),
  locale?: string,
) {
  const groups = new Map<number, {
    key: number;
    label: string;
    transactions: (T & { formattedDate: string })[];
  }>();
  const currentMonth = monthKey(now);

  for (const transaction of transactions) {
    const date = new Date(transaction.created_at);
    const key = monthKey(date);
    let group = groups.get(key);
    if (!group) {
      group = {
        key,
        label: key === currentMonth
          ? "This month"
          : date.toLocaleString(locale, { month: "long", year: "numeric" }),
        transactions: [],
      };
      groups.set(key, group);
    }

    const diffDays = Math.ceil(Math.abs(now.getTime() - date.getTime()) / 86_400_000);
    const formattedDate = diffDays <= 7
      ? date.toLocaleDateString("en-US", { weekday: "long" })
      : date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    group.transactions.push({ ...transaction, formattedDate });
  }

  return Array.from(groups.values()).sort((a, b) => b.key - a.key);
}
