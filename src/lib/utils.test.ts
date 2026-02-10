import { cn } from "@/lib/utils";

describe("cn", () => {
  it("merges tailwind classes and keeps the latest conflicting utility", () => {
    expect(cn("p-2", "text-sm", "p-4")).toBe("text-sm p-4");
  });

  it("filters falsy values", () => {
    expect(cn("font-medium", false && "hidden", null, undefined)).toBe(
      "font-medium",
    );
  });
});
