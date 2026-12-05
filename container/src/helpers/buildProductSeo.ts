import type { Product } from "shared-core/sdk";
import type { SeoProps } from "@container/types/props";

export const buildProductSeo = (
  id: string | undefined,
  product: Product | null,
  notFound = false
): SeoProps => {
  const path = `/product/${product?.id ?? id ?? ""}`;

  if (notFound) {
    return {
      title: "Product not found — DShop",
      description: "This product is not available on DShop.",
      noindex: true,
    };
  }

  if (!product) {
    return {
      title: "Product — DShop",
      description: "Browse product details on DShop, a fashion & clothing micro-frontend demo.",
      path,
    };
  }

  const description = product.description
    ? product.description.slice(0, 155).trim()
    : `Buy ${product.name} at DShop.`;

  return {
    title: `${product.name} — DShop`,
    description,
    path,
  };
};
