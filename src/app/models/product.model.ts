export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  dimensions?: { width: number; height: number; depth: number };
  weight?: number;
  sku?: string;
  brand?: string;
  rating: number;
  images: string[];
  thumbnail: string;
  stock: number;
  discountPercentage: number;
}