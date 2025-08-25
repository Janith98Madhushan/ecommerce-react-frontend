import { useEffect, useState } from 'react';
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from '../services/productService';
import { Product } from '../types/product';

const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const fetchProductById = async (id: string) => {
    try {
      const product = await getProductById(id);
      return product;
    } catch (err) {
      setError('Failed to fetch product');
    }
  };

  const addProduct = async (product: Product) => {
    try {
      const newProduct = await createProduct(product);
      setProducts((prev) => [...prev, newProduct]);
    } catch (err) {
      setError('Failed to create product');
    }
  };

  const editProduct = async (id: string, product: Product) => {
    try {
      const updatedProduct = await updateProduct(id, product);
      setProducts((prev) => prev.map((p) => (p.id === id ? updatedProduct : p)));
    } catch (err) {
      setError('Failed to update product');
    }
  };

  const removeProduct = async (id: string) => {
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError('Failed to delete product');
    }
  };

  return {
    products,
    loading,
    error,
    fetchProductById,
    addProduct,
    editProduct,
    removeProduct,
  };
};

export default useProducts;