// Central place for talking to the LOCKERROOM API.
// Set NEXT_PUBLIC_API_URL to point the store at another backend (e.g. local dev).
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'https://ecommerce-api-1uf6.onrender.com'
).replace(/\/$/, '');

export interface Product {
  id: number;
  title: string;
  price: string;
  description: string;
  imageUrl: string;
  stockQuantity: number;
}

// Catalog data changes rarely, so cache it for a minute instead of hitting
// the API on every single request (the old `no-store` made every page slow).
const REVALIDATE_SECONDS = 60;

export async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/api/products`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ['products'] },
    });
    if (!res.ok) throw new Error(`Catalog request failed: ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.productsList;
    return Array.isArray(list) ? list : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getProduct(id: string): Promise<Product | null> {
  if (!/^\d+$/.test(id)) return null;
  try {
    const res = await fetch(`${API_URL}/api/products/${id}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ['products', `product-${id}`] },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data.product as Product) ?? null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}
