import assert from "node:assert/strict";
import test from "node:test";
import { detectPlatformFrom } from "../src/lib/platformDetect.ts";

test("classifies Android aarch64 as mobile instead of Windows ARM64", () => {
  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (Linux; Android 14; Pixel 8; aarch64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36",
      platform: "Android",
      architecture: "arm",
      mobile: true,
    }),
    { os: "mobile", isArm: false, archCertain: false },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent: "Mozilla/5.0 (Linux; Android 13; aarch64) AppleWebKit/537.36 Chrome/120.0.0.0",
      platform: "Linux aarch64",
    }),
    { os: "mobile", isArm: false, archCertain: false },
  );
});

test("classifies iPhone, iPad, and iPadOS desktop-mode UA as mobile instead of macOS", () => {
  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
      platform: "iPhone",
      maxTouchPoints: 5,
    }),
    { os: "mobile", isArm: false, archCertain: false },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
      platform: "iPad",
      maxTouchPoints: 5,
    }),
    { os: "mobile", isArm: false, archCertain: false },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
      platform: "MacIntel",
      maxTouchPoints: 5,
    }),
    { os: "mobile", isArm: false, archCertain: false },
  );
});

test("detects Windows x64 and ARM64 accurately", () => {
  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      platform: "Win32",
    }),
    { os: "windows", isArm: false, archCertain: false },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      platform: "Windows",
      architecture: "x86",
    }),
    { os: "windows", isArm: false, archCertain: true },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent: "Mozilla/5.0 (Windows NT 10.0; WOW64; WOA64) AppleWebKit/537.36",
      platform: "Win32",
    }),
    { os: "windows", isArm: true, archCertain: true },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      platform: "Windows",
      architecture: "arm",
    }),
    { os: "windows", isArm: true, archCertain: true },
  );
});

test("detects desktop macOS and Linux x64/ARM64 cleanly", () => {
  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      platform: "MacIntel",
      maxTouchPoints: 0,
    }),
    { os: "macos", isArm: false, archCertain: true },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      platform: "Linux x86_64",
    }),
    { os: "linux", isArm: false, archCertain: false },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent:
        "Mozilla/5.0 (X11; Linux aarch64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36",
      platform: "Linux aarch64",
    }),
    { os: "linux", isArm: true, archCertain: true },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
      platform: "Linux",
      architecture: "arm",
    }),
    { os: "linux", isArm: true, archCertain: true },
  );
});

test("returns unknown when platform signals are empty or unrecognizable", () => {
  assert.deepEqual(
    detectPlatformFrom({
      userAgent: "",
      platform: "",
    }),
    { os: "unknown", isArm: false, archCertain: false },
  );

  assert.deepEqual(
    detectPlatformFrom({
      userAgent: "CustomClient/1.0",
      platform: "",
    }),
    { os: "unknown", isArm: false, archCertain: false },
  );
});
