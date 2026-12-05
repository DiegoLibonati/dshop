import { getFinalPriceByDiscount } from "@shared-core/helpers/getFinalPriceByDiscount";

describe("getFinalPriceByDiscount", () => {
  describe("when there is no discount", () => {
    it("should return the original price when the discount is zero", () => {
      expect(getFinalPriceByDiscount(200, 0)).toBe(200);
    });

    it("should return the original price even when it is zero", () => {
      expect(getFinalPriceByDiscount(0, 0)).toBe(0);
    });
  });

  describe("when there is a discount", () => {
    it.each<[number, number, number]>([
      [200, 10, 180],
      [200, 50, 100],
      [100, 100, 0],
      [99, 10, 89.1],
      [29.99, 15.33, 25.392533],
      [0, 10, 0],
    ])(
      "should return %d discounted by %d percent as %d",
      (price: number, discount: number, expected: number) => {
        expect(getFinalPriceByDiscount(price, discount)).toBeCloseTo(expected, 6);
      }
    );

    it("should never return more than the original price for a small discount", () => {
      expect(getFinalPriceByDiscount(24.99, 0.94)).toBeLessThan(24.99);
    });
  });
});
