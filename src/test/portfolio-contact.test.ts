import { describe, expect, it } from "vitest";

import { buildContactMailto, portfolioEmail } from "@/lib/portfolio-contact";

describe("portfolio contact email fallback", () => {
  it("prepares a message for Aayushi with the visitor's details", () => {
    const href = buildContactMailto({
      name: "Sam Example",
      email: "sam@example.com",
      subject: "Portfolio enquiry",
      message: "I would like to discuss a project.",
    });
    const parsed = new URL(href);

    expect(parsed.protocol).toBe("mailto:");
    expect(parsed.pathname).toBe(portfolioEmail);
    expect(parsed.searchParams.get("subject")).toBe("Portfolio enquiry");
    expect(parsed.searchParams.get("body")).toBe(
      "I would like to discuss a project.\n\nName: Sam Example\nEmail: sam@example.com",
    );
  });
});