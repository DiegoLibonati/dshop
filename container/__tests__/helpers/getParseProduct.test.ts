import { getParseProduct } from "@container/helpers/getParseProduct";

import {
  mockApiProduct,
  mockApiProductWithoutReviews,
  mockApiReviews,
} from "@tests/__mocks__/products.mock";

describe("getParseProduct", () => {
  describe("mapping", () => {
    it("should map the core fields from the api product", () => {
      const product = getParseProduct(mockApiProduct);

      expect(product.id).toBe(String(mockApiProduct.id));
      expect(product.name).toBe(mockApiProduct.title);
      expect(product.price).toBe(mockApiProduct.price);
      expect(product.description).toBe(mockApiProduct.description);
    });

    it("should map every image with a derived id and the title as alt text", () => {
      const product = getParseProduct(mockApiProduct);

      expect(product.images).toEqual(
        mockApiProduct.images.map((image) => ({
          id: `img-${mockApiProduct.id}-${image}`,
          src: image,
          alt: mockApiProduct.title,
        }))
      );
    });

    it("should provide the fixed color and size catalogs", () => {
      const product = getParseProduct(mockApiProduct);

      expect(product.colors.map((color) => color.color)).toEqual(["Red", "Blue", "Black"]);
      expect(product.sizes.map((size) => size.size)).toEqual([
        "Small",
        "Medium",
        "Large",
        "X-Large",
      ]);
    });
  });

  describe("api rating, discount and reviews", () => {
    it("should take the rate from the api rating", () => {
      expect(getParseProduct(mockApiProduct).rate).toBe(mockApiProduct.rating);
    });

    it("should take the discount from the api discount percentage", () => {
      expect(getParseProduct(mockApiProduct).discount).toBe(mockApiProduct.discountPercentage);
    });

    it("should adapt every api review to the shared review shape", () => {
      const product = getParseProduct(mockApiProduct);

      expect(product.reviews).toEqual([
        {
          id: `rev-${mockApiProduct.id}-0`,
          name: mockApiReviews[0]!.reviewerName,
          description: mockApiReviews[0]!.comment,
          value: mockApiReviews[0]!.rating,
        },
        {
          id: `rev-${mockApiProduct.id}-1`,
          name: mockApiReviews[1]!.reviewerName,
          description: mockApiReviews[1]!.comment,
          value: mockApiReviews[1]!.rating,
        },
      ]);
    });

    it("should not expose the reviewer email", () => {
      const product = getParseProduct(mockApiProduct);

      expect(JSON.stringify(product.reviews)).not.toContain(mockApiReviews[0]!.reviewerEmail);
    });

    it("should return an empty reviews list when the product has no reviews", () => {
      expect(getParseProduct(mockApiProductWithoutReviews).reviews).toEqual([]);
    });

    it("should return the same product every time it parses the same api product", () => {
      expect(getParseProduct(mockApiProduct)).toEqual(getParseProduct(mockApiProduct));
    });
  });
});
