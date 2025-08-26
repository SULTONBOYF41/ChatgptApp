// lib/api.ts
import axios from "axios";

export const api = axios.create({
  // Backend URL'ingizni shu yerga qo'ying (dev):
  baseURL: "http://localhost:3000", // misol. O'zingiznikiga moslang
  timeout: 15000,
});

// Misol endpointlar (keyin haqiqiy backend bilan almashtirasiz)
export const fetchProducts = async () => {
  const { data } = await api.get("/api/products");
  return data as Array<Product>;
};

export const fetchProduct = async (id: number | string) => {
  const { data } = await api.get(`/api/products/${id}`);
  return data as Product;
};

export const createOrder = async (payload: OrderPayload) => {
  const { data } = await api.post("/api/orders", payload);
  return data as { orderId: string };
};

// ---- Types ----
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  qty: number;
}

export interface OrderPayload {
  items: { productId: number; qty: number; price: number }[];
  customer?: { name?: string; phone?: string; address?: string };
  note?: string;
  total: number;
}
