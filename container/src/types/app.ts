export interface HeaderOption {
  id: HeaderOptionId;
  name: string;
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
}

export interface ProductListAPI {
  products: ProductAPI[];
  total: number;
  skip: number;
  limit: number;
}
