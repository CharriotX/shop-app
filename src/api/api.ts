import { Product } from "@/types";

const API_URL = import.meta.env.VITE_API_URL;

async function fetchApi<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }
  return response.json();
}

export const api = {
  getProducts: (): Promise<Product[]> => fetchApi("/products"),
  getProductsByCategory: (category: string): Promise<Product[]> =>
    fetchApi(`/products/category/${category}`),
  getCategories: (): Promise<string[]> => fetchApi("/products/categories"),
  getProduct: (id: number): Promise<Product> => fetchApi(`/products/${id}`),
};
