import { describe, expect, it } from "vitest";
import { shouldDisplayPartnerLogo } from "@/lib/partnerVisibility";

describe("shouldDisplayPartnerLogo", () => {
  it.each(["Farmily", "Nanade", "Nanaade", "Nanaade AI"])(
    "hides %s",
    (name) => {
      expect(shouldDisplayPartnerLogo(name)).toBe(false);
    },
  );

  it("keeps other partner logos visible", () => {
    expect(shouldDisplayPartnerLogo("Scintilla Innovations")).toBe(true);
  });
});
