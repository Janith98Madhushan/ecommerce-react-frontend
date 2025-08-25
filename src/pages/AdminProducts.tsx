import React, { useEffect, useState } from 'react';
import { getProducts, deleteProduct } from '../services/productService';
import ProductForm from '../components/products/ProductForm';
import ProductList from '../components/products/ProductList';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
      setIsLoading(false);
    };
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter(product => product.id !== id));
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
  };

  const handleFormSubmit = (product) => {
    if (selectedProduct) {
      // Update product logic
    } else {
      // Create product logic
    }
    setSelectedProduct(null);
  };

  return (
    <div className="admin-products">
      <h1 className="text-2xl font-bold">Admin Products</h1>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <>
          <ProductForm product={selectedProduct} onSubmit={handleFormSubmit} />
          <ProductList products={products} onDelete={handleDelete} onEdit={handleEdit} />
        </>
      )}
    </div>
  );
};

export default AdminProducts;