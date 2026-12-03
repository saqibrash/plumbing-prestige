import { describe, expect, it } from "vitest";
import { AREAS, SERVICES, SITE } from "@/data/site";
import { SERVICE_IMAGES } from "@/data/service-images";

describe("Flush Away Plumbing service rules", () => {
  it("uses the verified business identity and contact details", () => {
    expect(SITE.name).toBe("Flush Away Plumbing Ltd");
    expect(SITE.googleBusinessName).toBe("Flush Away Plumbing Ltd");
    expect(SITE.phoneDisplay).toBe("07841 785060");
    expect(SITE.phoneHref).toBe("tel:+447841785060");
    expect(SITE.whatsappHref).toBe("https://wa.me/447841785060");
    expect(SITE.email).toBe("nikos_91@live.com");
  });

  it("offers only the eight approved plumbing services", () => {
    expect(SERVICES.map((service) => service.slug)).toEqual([
      "emergency-plumbing",
      "drain-unblocking",
      "leak-detection",
      "bathroom-plumbing",
      "pipe-repairs",
      "toilet-repairs",
      "tap-repairs",
      "appliance-plumbing",
    ]);
    expect(Object.keys(SERVICE_IMAGES).sort()).toEqual(SERVICES.map((service) => service.slug).sort());
  });

  it("contains no boiler, gas or heating service references", () => {
    const serviceContent = JSON.stringify(SERVICES).toLowerCase();
    expect(serviceContent).not.toMatch(/boiler|gas boiler|heating/);
  });

  it("links only to related services that exist", () => {
    const slugs = new Set(SERVICES.map((service) => service.slug));
    for (const service of SERVICES) {
      expect(service.related.every((related) => slugs.has(related))).toBe(true);
    }
  });

  it("does not list Bridgend as a service area", () => {
    expect(AREAS.some((area) => area.name === "Bridgend")).toBe(false);
  });
});
