import axios from "axios";
import type { Product, ProductFormData } from "../types/product";

const API_URL = "/api/products";
// axios.defaults.baseURL = "http://localhost:9000";
axios.defaults.baseURL = "http://192.168.68.128:8080";

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(API_URL);
  return response.data;
};

export const getProductById = async (id: string): Promise<Product> => {
  const response = await axios.get<Product>(`${API_URL}/${id}`);
  return response.data;
};

export const createProduct = async (
  productData: ProductFormData
): Promise<Product> => {
  const response = await axios.post<Product>(API_URL, productData);
  return response.data;
};

export const updateProduct = async (
  id: string,
  productData: ProductFormData
): Promise<Product> => {
  const response = await axios.put<Product>(`${API_URL}/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
