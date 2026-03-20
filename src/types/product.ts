export interface ProductApiItem {
  id: number;
  title: string;
  brand?: string;
  sku?: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail?: string;
  category?: string;
}

export interface ProductsResponse {
  products: ProductApiItem[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductRow {
  id: number;
  title: string;
  brand: string;
  sku: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  isLocal?: boolean;
}

export interface AddProductPayload {
  title: string;
  price: number;
  brand: string;
  sku: string;
}

export type SortField = 'title' | 'brand' | 'sku' | 'price' | 'rating' | 'stock';
export type SortOrder = 'asc' | 'desc';
