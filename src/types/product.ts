export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}

// Also define and export ProductFormData if needed:
export interface ProductFormData {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
}
