import axios from "axios";
import type { Product } from "./shopSlice";

export async function fetchProducts(): Promise<Product[]> {
  const { data } = await axios.get<Product[]>(
    "https://fakestoreapi.com/products",
    {
      timeout: 10000,
    },
  );
  return data;
}
