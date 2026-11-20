import { describe, expect, it } from "vitest";

import {
  deviceTypeLabel,
  formatLocalClock,
  formatMinutes,
  formatTimer,
  formatTry,
  isValidDeviceToken,
  livePlayedSeconds,
  liveRemainingSeconds,
  parsePublicDevice,
  toAmount,
} from "./device-public";

describe("formatTimer", () => {
  it("uses mm:ss under an hour and h:mm:ss above", () => {
    expect(formatTimer(0)).toBe("00:00");
    expect(formatTimer(309)).toBe("05:09");
    expect(formatTimer(3909)).toBe("1:05:09");
    expect(formatTimer(36000)).toBe("10:00:00");
  });

  it("prefixes negative values", () => {
    expect(formatTimer(-75)).toBe("-01:15");
  });
});

describe("formatMinutes", () => {
  it("renders minutes and hours in Turkish", () => {
    expect(formatMinutes(15)).toBe("15 dk");
    expect(formatMinutes(60)).toBe("1 sa");
    expect(formatMinutes(90)).toBe("1 sa 30 dk");
  });
});

describe("live seconds", () => {
  const fetchedAt = 1_000_000;

  it("adds local elapsed time while running", () => {
    expect(livePlayedSeconds(100, false, fetchedAt, fetchedAt + 5_999)).toBe(105);
    expect(liveRemainingSeconds(10, false, fetchedAt, fetchedAt + 15_000)).toBe(-5);
  });

  it("freezes while paused", () => {
    expect(livePlayedSeconds(100, true, fetchedAt, fetchedAt + 60_000)).toBe(100);
    expect(liveRemainingSeconds(600, true, fetchedAt, fetchedAt + 60_000)).toBe(600);
  });

  it("never goes backwards when the clock is behind the fetch time", () => {
    expect(livePlayedSeconds(100, false, fetchedAt, fetchedAt - 5_000)).toBe(100);
  });

  it("returns null remaining without a plan", () => {
    expect(liveRemainingSeconds(null, false, fetchedAt, fetchedAt + 1_000)).toBeNull();
  });
});

describe("amounts", () => {
  it("accepts numbers and decimal strings", () => {
    expect(toAmount(12.5)).toBe(12.5);
    expect(toAmount("150.00")).toBe(150);
    expect(toAmount("")).toBeNull();
    expect(toAmount("abc")).toBeNull();
    expect(toAmount(null)).toBeNull();
  });

  it("formats Turkish lira", () => {
    expect(formatTry(1234.5).replace(/\s/g, " ")).toBe("₺1.234,50");
    expect(formatTry(null)).toBe("-");
  });
});

describe("formatLocalClock", () => {
  it("reads the local time without shifting zones", () => {
    expect(formatLocalClock("2026-11-20T14:05:12")).toBe("14:05");
    expect(formatLocalClock("2026-11-20T23:59:00.123")).toBe("23:59");
    expect(formatLocalClock(null)).toBeNull();
    expect(formatLocalClock("garbage")).toBeNull();
  });
});

describe("isValidDeviceToken", () => {
  it("accepts url-safe keys only", () => {
    expect(isValidDeviceToken("aB3_x-9")).toBe(true);
    expect(isValidDeviceToken("")).toBe(false);
    expect(isValidDeviceToken("../etc")).toBe(false);
    expect(isValidDeviceToken("a/b")).toBe(false);
  });
});

describe("deviceTypeLabel", () => {
  it("maps known types and prettifies unknown ones", () => {
    expect(deviceTypeLabel("PLAYSTATION")).toBe("PlayStation");
    expect(deviceTypeLabel("PC")).toBe("Bilgisayar");
    expect(deviceTypeLabel("ARCADE_CABINET")).toBe("Arcade cabinet");
    expect(deviceTypeLabel(null)).toBeNull();
  });
});

describe("parsePublicDevice", () => {
  it("parses a busy device with string amounts", () => {
    const device = parsePublicDevice({
      deviceName: "PS5 - 1",
      deviceType: "PLAYSTATION",
      branchName: "Merkez",
      status: "BUSY",
      hourlyRate: "120.00",
      games: ["FC 25", "", null],
      session: {
        startedAt: "2026-11-20T13:00:00",
        playedSeconds: 3600,
        plannedMinutes: 90,
        remainingSeconds: 1800,
        paused: false,
        packageName: null,
        gameName: "FC 25",
        hourlyRate: 120,
        timeAmount: "120.00",
        itemsAmount: "45.50",
        amount: "165.50",
        items: [{ name: "Kola", quantity: 2, lineTotal: "45.50" }],
        extensionRequestMinutes: 30,
        extensionRequestedAt: "2026-11-20T13:55:00",
      },
      serverTime: "2026-11-20T14:00:00",
    });
    expect(device).not.toBeNull();
    expect(device!.status).toBe("BUSY");
    expect(device!.hourlyRate).toBe(120);
    expect(device!.games).toEqual(["FC 25"]);
    expect(device!.session!.amount).toBe(165.5);
    expect(device!.session!.items).toEqual([{ name: "Kola", quantity: 2, lineTotal: 45.5 }]);
    expect(device!.session!.extensionRequestMinutes).toBe(30);
  });

  it("parses a free device without session", () => {
    const device = parsePublicDevice({ deviceName: "PC 3", status: "FREE", session: null, games: [] });
    expect(device!.status).toBe("FREE");
    expect(device!.session).toBeNull();
  });

  it("rejects non-objects", () => {
    expect(parsePublicDevice(null)).toBeNull();
    expect(parsePublicDevice("x")).toBeNull();
  });
});
