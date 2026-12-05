// TODO: Pasar esto a env??

import type { HeaderOptionId } from "@container/types/app";

export const TITLE_APP = "DShop";
export const SITE_URL = "https://dshop.libonatis.com.ar";
export const NOTIFICATION_TEXT = "Educational project for practicing MicroFrontends (MFEs).";
export const INSTAGRAM_LINK = "https://www.instagram.com";
export const FACEBOOK_LINK = "https://www.facebook.com";
export const X_LINK = "https://www.x.com";
export const HEADER_OPTION_HREFS: Partial<Record<HeaderOptionId, string>> = {
  newArrivals: "/#new-arrivals",
  brands: "/#brands",
};
export const FIGMA_LINK_CREDITS =
  "https://www.figma.com/community/file/1273571982885059508/e-commerce-website-template-freebie";
