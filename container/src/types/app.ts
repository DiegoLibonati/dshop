export interface HeaderOption {
  id: HeaderOptionId;
  name: string;
  href?: string;
  isMenu?: boolean;
  open?: boolean;
}
export type HeaderOptionId = "shop" | "onSale" | "newArrivals" | "brands";

export interface FooterSection {
  id: FooterSectionId;
  title: string;
  content: FooterContent[];
}
export type FooterSectionId = "company" | "help" | "faq" | "resources";
export interface FooterContent {
  title: string;
}

export interface ProductAPI {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  images: string[];
  rating: number;
  discountPercentage: number;
  reviews: ProductReviewAPI[];
}

export interface ProductReviewAPI {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface ProductListAPI {
  products: ProductAPI[];
  total: number;
  skip: number;
  limit: number;
}
