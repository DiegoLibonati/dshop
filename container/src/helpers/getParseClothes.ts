import type { ProductAPI } from "@container/types/app";
import type { Clothes } from "shared-core/sdk";

export const getParseClothes = (apiProducts: ProductAPI[]): Clothes[] => {
  return apiProducts.map((apiProduct) => {
    return {
      id: String(apiProduct.id),
      discount: apiProduct.discountPercentage,
      name: apiProduct.title,
      price: apiProduct.price,
      rate: apiProduct.rating,
      src: apiProduct.images[0] ?? "",
      description: apiProduct.description,
    };
  });
};
