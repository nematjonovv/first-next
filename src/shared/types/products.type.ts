export type Currency = "USD";
export type Category =
  | "electronics"
  | "sports"
  | "fashion"
  | "home"
  | "furniture";

export interface IProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  currency: Currency;
  category: Category;
  inStock: boolean;
  rating: number;
  images: string[];
  createdAt: string;
}
