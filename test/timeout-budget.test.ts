// SPDX-FileCopyrightText: 2026 Jandira Technologies, LLC
//
// SPDX-License-Identifier: Apache-2.0

// The timeout regression no longer uses a fixed 250 ms budget. These lock
// the calibration the server test now uses.

import { describe, expect, it } from "vitest";

import { timeoutBudgetMs, versionAtLeast } from "./helpers.js";

describe("timeoutBudgetMs", () => {
  it("keeps the old 250 ms floor on a fast cold conversion", () => {
    expect(timeoutBudgetMs(0)).toBe(250);
    expect(timeoutBudgetMs(10)).toBe(250);
    expect(timeoutBudgetMs(62.5)).toBe(250);
  });

  it("gives four times a slower cold conversion, rounded up", () => {
    expect(timeoutBudgetMs(62.6)).toBe(251);
    expect(timeoutBudgetMs(63)).toBe(252);
    expect(timeoutBudgetMs(238)).toBe(952);
    expect(timeoutBudgetMs(1000)).toBe(4000);
  });
});

describe("versionAtLeast", () => {
  it("accepts the patched vitest, dompurify and serde_json versions", () => {
    expect(versionAtLeast("4.1.12", "4.1.12")).toBe(true);
    expect(versionAtLeast("4.2.0", "4.1.12")).toBe(true);
    expect(versionAtLeast("3.5.1", "3.5.1")).toBe(true);
    expect(versionAtLeast("1.0.158", "1.0.157")).toBe(true);
  });

  it("rejects the versions the patches replace", () => {
    expect(versionAtLeast("3.2.7", "4.1.12")).toBe(false);
    expect(versionAtLeast("3.4.18", "3.5.1")).toBe(false);
    expect(versionAtLeast("1.0.154", "1.0.157")).toBe(false);
  });
});
