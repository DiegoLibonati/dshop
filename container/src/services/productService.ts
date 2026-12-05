import type { ProductAPI, ProductListAPI } from "@container/types/app";
import type { ResponseDirect } from "@container/types/responses";

import fashionCategories from "@container/constants/categories.json";

const PRODUCT_FIELDS = "title,price,description,category,images,rating,discountPercentage,reviews";

const FASHION_CATEGORIES: ReadonlySet<string> = new Set(fashionCategories);

const productService = {
  getAll: async (): Promise<ResponseDirect<ProductAPI[]>> => {
    const response = await fetch(`/api/v1/products?limit=0&select=${PRODUCT_FIELDS}`);

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const { products } = (await response.json()) as ResponseDirect<ProductListAPI>;

    return products.filter((product) => FASHION_CATEGORIES.has(product.category));
  },

  getById: async (id: number): Promise<ResponseDirect<ProductAPI | null>> => {
    const response = await fetch(`/api/v1/products/${id}?select=${PRODUCT_FIELDS}`);

    if (response.status === 404) return null;

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    return (await response.json()) as ResponseDirect<ProductAPI>;
  },
};

export default productService;
