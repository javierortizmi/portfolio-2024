import { describe, expect, it } from "vitest";

import { pickLocale } from "@/lib/locale";

describe("pickLocale", () => {
  it("returns the first supported language in preference order", () => {
    expect(pickLocale(["es-ES", "en-US"])).toBe("es");
    expect(pickLocale(["en-GB", "es"])).toBe("en");
  });

  it("matches on the primary subtag, case-insensitively", () => {
    expect(pickLocale(["ES-mx"])).toBe("es");
  });

  it("skips unsupported languages", () => {
    expect(pickLocale(["fr-FR", "de", "es"])).toBe("es");
  });

  it("falls back to the default locale", () => {
    expect(pickLocale(["fr", "de"])).toBe("en");
    expect(pickLocale([])).toBe("en");
  });
});
