import { getParseClothes } from "@container/helpers/getParseClothes";

import { mockApiProduct, mockApiProductWithoutImages } from "@tests/__mocks__/products.mock";

describe("getParseClothes", () => {
  describe("mapping", () => {
    it("should map every api product into a clothes item", () => {
      const clothes = getParseClothes([mockApiProduct, mockApiProductWithoutImages]);

      expect(clothes).toHaveLength(2);
    });

    it("should map the fields from the api product, including its rating and discount", () => {
      const [clothes] = getParseClothes([mockApiProduct]);

      expect(clothes).toEqual({
        id: String(mockApiProduct.id),
        discount: mockApiProduct.discountPercentage,
        name: mockApiProduct.title,
        price: mockApiProduct.price,
        rate: mockApiProduct.rating,
        src: mockApiProduct.images[0],
        description: mockApiProduct.description,
      });
    });

    it("should return the same clothes every time it parses the same api products", () => {
      expect(getParseClothes([mockApiProduct])).toEqual(getParseClothes([mockApiProduct]));
    });
  });

  describe("edge cases", () => {
    it("should fall back to an empty string when the product has no images", () => {
      const [clothes] = getParseClothes([mockApiProductWithoutImages]);

      expect(clothes!.src).toBe("");
    });

    it("should return an empty array when there are no products", () => {
      expect(getParseClothes([])).toEqual([]);
    });
  });
});
