import React, { useState } from "react";
import type { ProductFormData } from "../../types/product";
import { createProduct, updateProduct } from "../../services/productService";

interface ProductFormProps {
  initialData?: ProductFormData;
  onSuccess: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({
  initialData,
  onSuccess,
}) => {
  const [formData, setFormData] = useState<ProductFormData>(
    initialData || {
      id: "",
      name: "",
      price: 0,
      imageUrl: "",
      description: "",
      category: "",
    }
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (initialData) {
        await updateProduct(initialData.id, formData);
      } else {
        await createProduct(formData);
      }
      onSuccess();
    } catch (err) {
      setError("An error occurred while saving the product.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500">{error}</p>}
      <div>
        <label htmlFor="name" className="block">
          Product Name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border rounded p-2 w-full"
        />
      </div>
      <div>
        <label htmlFor="price" className="block">
          Price
        </label>
        <input
          type="number"
          name="price"
          id="price"
          value={formData.price}
          onChange={handleChange}
          required
          className="border rounded p-2 w-full"
        />
      </div>
      <div>
        <label htmlFor="image" className="block">
          Image URL
        </label>
        <input
          type="text"
          name="image"
          id="image"
          value={formData.imageUrl}
          onChange={handleChange}
          required
          className="border rounded p-2 w-full"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="bg-blue-600 text-white p-2 rounded"
      >
        {isLoading ? "Saving..." : "Save Product"}
      </button>
    </form>
  );
};

export default ProductForm;
