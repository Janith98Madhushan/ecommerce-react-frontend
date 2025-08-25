import React from 'react';
import Modal from 'react-modal';
import { Product } from '../../types/product';

interface ProductModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
  product?: Product;
  onSave: (product: Product) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onRequestClose, product, onSave }) => {
  const [formData, setFormData] = React.useState<Product | undefined>(product);

  React.useEffect(() => {
    setFormData(product);
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => (prev ? { ...prev, [name]: value } : undefined));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      onSave(formData);
      onRequestClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onRequestClose} ariaHideApp={false}>
      <h2>{product ? 'Edit Product' : 'Create Product'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData?.name || ''}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={formData?.price || ''}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="image"
          placeholder="Product Image URL"
          value={formData?.image || ''}
          onChange={handleChange}
          required
        />
        <button type="submit">{product ? 'Update' : 'Create'}</button>
      </form>
      <button onClick={onRequestClose}>Cancel</button>
    </Modal>
  );
};

export default ProductModal;