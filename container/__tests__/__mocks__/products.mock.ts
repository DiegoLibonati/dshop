import type { ProductAPI, ProductListAPI } from "@container/types/app";

export const mockApiProduct: ProductAPI = {
  id: 1,
  title: "Blue Shirt",
  price: 50,
  description: "A comfortable blue shirt.",
  category: "mens-shirts",
  images: ["https://example.com/blue-1.png", "https://example.com/blue-2.png"],
};

export const mockApiProductWithoutImages: ProductAPI = {
  ...mockApiProduct,
  id: 99,
  title: "No Image Product",
  images: [],
};

export const mockApiProducts: ProductAPI[] = Array.from({ length: 22 }, (_, index) => {
  const id = index + 1;

  return {
    id,
    title: `Product ${id}`,
    price: id * 10,
    description: `Description for product ${id}.`,
    category: "mens-shirts",
    images: [`https://example.com/product-${id}.png`],
  };
});

export const mockApiNonFashionProduct: ProductAPI = {
  id: 100,
  title: "Red Lipstick",
  price: 12.99,
  description: "A lipstick, which a clothing store does not sell.",
  category: "beauty",
  images: ["https://example.com/lipstick.png"],
};

export const mockApiProductList: ProductListAPI = {
  products: [...mockApiProducts, mockApiNonFashionProduct],
  total: mockApiProducts.length + 1,
  skip: 0,
  limit: mockApiProducts.length + 1,
};
