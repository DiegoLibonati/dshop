import { http, HttpResponse } from "msw";

import productService from "@container/services/productService";

import { mockMswServer } from "@tests/__mocks__/mswServer.mock";
import {
  mockApiProduct,
  mockApiProductList,
  mockApiProducts,
} from "@tests/__mocks__/products.mock";

const PRODUCT_FIELDS = "title,price,description,category,images,rating,discountPercentage,reviews";

describe("productService", () => {
  describe("getAll", () => {
    it("should request every product, unpaginated, with only the fields the app reads", async () => {
      let requestUrl: URL | undefined;

      mockMswServer.use(
        http.get("/api/v1/products", ({ request }) => {
          requestUrl = new URL(request.url);
          return HttpResponse.json(mockApiProductList);
        })
      );

      await productService.getAll();

      expect(requestUrl?.searchParams.get("limit")).toBe("0");
      expect(requestUrl?.searchParams.get("select")).toBe(PRODUCT_FIELDS);
    });

    it("should return only the fashion products of the list when the request succeeds", async () => {
      mockMswServer.use(
        http.get("/api/v1/products", () => {
          return HttpResponse.json(mockApiProductList);
        })
      );

      const result = await productService.getAll();

      expect(result).toEqual(mockApiProducts);
    });

    it("should throw with the status when the response is not ok", async () => {
      mockMswServer.use(
        http.get("/api/v1/products", () => {
          return new HttpResponse(null, { status: 500 });
        })
      );

      await expect(productService.getAll()).rejects.toThrow("HTTP error! status: 500");
    });
  });

  describe("getById", () => {
    it("should return the product for the requested id when the request succeeds", async () => {
      let requestedId: string | readonly string[] | undefined;
      let requestUrl: URL | undefined;

      mockMswServer.use(
        http.get("/api/v1/products/:id", ({ params, request }) => {
          requestedId = params.id;
          requestUrl = new URL(request.url);
          return HttpResponse.json(mockApiProduct);
        })
      );

      const result = await productService.getById(7);

      expect(requestedId).toBe("7");
      expect(requestUrl?.searchParams.get("select")).toBe(PRODUCT_FIELDS);
      expect(result).toEqual(mockApiProduct);
    });

    it("should resolve to null when the product does not exist", async () => {
      mockMswServer.use(
        http.get("/api/v1/products/:id", () => {
          return HttpResponse.json({ message: "Product with id '999' not found" }, { status: 404 });
        })
      );

      await expect(productService.getById(999)).resolves.toBeNull();
    });

    it("should throw with the status when the response fails for another reason", async () => {
      mockMswServer.use(
        http.get("/api/v1/products/:id", () => {
          return new HttpResponse(null, { status: 500 });
        })
      );

      await expect(productService.getById(1)).rejects.toThrow("HTTP error! status: 500");
    });
  });
});
