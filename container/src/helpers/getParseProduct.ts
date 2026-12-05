import type { ProductAPI } from "@container/types/app";
import type { Product } from "shared-core/sdk";

export const getParseProduct = (apiProduct: ProductAPI): Product => {
  return {
    id: String(apiProduct.id),
    name: apiProduct.title,
    discount: apiProduct.discountPercentage,
    images: apiProduct.images.map((img) => {
      return {
        id: `img-${apiProduct.id}-${img}`,
        src: img,
        alt: apiProduct.title,
      };
    }),
    price: apiProduct.price,
    rate: apiProduct.rating,
    reviews: apiProduct.reviews.map((review, index) => {
      return {
        id: `rev-${apiProduct.id}-${index}`,
        name: review.reviewerName,
        description: review.comment,
        value: review.rating,
      };
    }),
    colors: [
      { id: "col-1", color: "Red" },
      { id: "col-2", color: "Blue" },
      { id: "col-3", color: "Black" },
    ],
    sizes: [
      { id: "size-1", size: "Small" },
      { id: "size-2", size: "Medium" },
      { id: "size-3", size: "Large" },
      { id: "size-4", size: "X-Large" },
    ],
    description: apiProduct.description,
  };
};
