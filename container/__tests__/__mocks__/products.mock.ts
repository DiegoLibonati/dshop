import type { ProductAPI, ProductListAPI, ProductReviewAPI } from "@container/types/app";

export const mockApiReviews: ProductReviewAPI[] = [
  {
    rating: 5,
    comment: "Fits perfectly and feels great.",
    date: "2025-04-30T09:41:02.053Z",
    reviewerName: "Evan Wright",
    reviewerEmail: "evan.wright@x.dummyjson.com",
  },
  {
    rating: 2,
    comment: "The color faded after one wash.",
    date: "2025-04-30T09:41:02.053Z",
    reviewerName: "Hunter Gordon",
    reviewerEmail: "hunter.gordon@x.dummyjson.com",
  },
];

export const mockApiProduct: ProductAPI = {
  id: 1,
  title: "Blue Shirt",
  price: 50,
  description: "A comfortable blue shirt.",
  category: "mens-shirts",
  images: ["https://example.com/blue-1.png", "https://example.com/blue-2.png"],
  rating: 4.38,
  discountPercentage: 12.5,
  reviews: mockApiReviews,
};

export const mockApiProductWithoutImages: ProductAPI = {
  ...mockApiProduct,
  id: 99,
  title: "No Image Product",
  images: [],
};

export const mockApiProductWithoutReviews: ProductAPI = {
  ...mockApiProduct,
  id: 98,
  title: "No Review Product",
  reviews: [],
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
    rating: Number((3 + (id % 20) / 10).toFixed(2)),
    discountPercentage: id,
    reviews: mockApiReviews,
  };
});

export const mockApiNonFashionProduct: ProductAPI = {
  id: 100,
  title: "Red Lipstick",
  price: 12.99,
  description: "A lipstick, which a clothing store does not sell.",
  category: "beauty",
  images: ["https://example.com/lipstick.png"],
  rating: 4.1,
  discountPercentage: 8.2,
  reviews: [],
};

export const mockApiProductList: ProductListAPI = {
  products: [...mockApiProducts, mockApiNonFashionProduct],
  total: mockApiProducts.length + 1,
  skip: 0,
  limit: mockApiProducts.length + 1,
};
