import { formatPrice } from "@shared-core/helpers/formatPrice";

describe("formatPrice", () => {
  it.each<[number, string]>([
    [25.392533, "$25.39"],
    [24.755094, "$24.76"],
    [180, "$180.00"],
    [24.99, "$24.99"],
    [0, "$0.00"],
    [1234.5, "$1,234.50"],
  ])("should format %d as %s", (value: number, expected: string) => {
    expect(formatPrice(value)).toBe(expected);
  });
});
