import { http } from './http';
import type { ProductApiItem, ProductsResponse, ProductRow } from '@/types/product';

const PRODUCT_FIELDS = 'id,title,brand,sku,price,rating,stock,thumbnail,category';

function normalizeProduct(product: ProductApiItem): ProductRow {
  return {
    id: product.id,
    title: product.title,
    brand: product.brand ?? product.category ?? '—',
    sku: product.sku ?? `SKU-${product.id}`,
    category: product.category ?? 'Без категории',
    price: product.price,
    rating: product.rating,
    stock: product.stock,
    thumbnail: product.thumbnail ?? '',
  };
}

export async function fetchProducts(search: string): Promise<ProductRow[]> {
  const path = search.trim()
    ? `/products/search?q=${encodeURIComponent(search.trim())}&limit=0&select=${PRODUCT_FIELDS}`
    : `/products?limit=0&select=${PRODUCT_FIELDS}`;

  const response = await http<ProductsResponse>(path);
  return response.products.map(normalizeProduct);
}
