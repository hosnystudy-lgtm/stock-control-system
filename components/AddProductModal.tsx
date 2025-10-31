import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'> | Product) => void;
  product?: Product;
  title: string;
}

const generateBarcode = () => {
    return Math.random().toString().slice(2,15);
}

const initialFormState: Omit<Product, 'id'> = {
    name: '',
    sku: '',
    barcode: '',
    category: '',
    purchasePrice: 0,
    sellingPrice: 0,
    stock: 0,
    lowStockThreshold: 10,
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input 
        {...props} 
        className="p-3 bg-background border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
    />
);

const AddProductModal: React.FC<AddProductModalProps> = ({ isOpen, onClose, onSave, product, title }) => {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (product) {
      setFormData(product);
    } else {
      setFormData({...initialFormState, sku: `SKU-${Date.now().toString().slice(-6)}`, barcode: generateBarcode()});
    }
  }, [product, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-surface rounded-xl shadow-xl p-8 w-full max-w-2xl m-4">
        <form onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-text-primary mb-6">{title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField type="text" name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} required />
            <InputField type="text" name="sku" placeholder="SKU" value={formData.sku} onChange={handleChange} required />
            <div className="md:col-span-2">
                <InputField type="text" name="barcode" placeholder="Barcode" value={formData.barcode} onChange={handleChange} required />
            </div>
            <InputField type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
            <InputField type="number" name="purchasePrice" placeholder="Purchase Price" value={formData.purchasePrice} onChange={handleChange} step="0.01" min="0" />
            <InputField type="number" name="sellingPrice" placeholder="Selling Price" value={formData.sellingPrice} onChange={handleChange} step="0.01" min="0" required />
            <InputField type="number" name="stock" placeholder="Stock Quantity" value={formData.stock} onChange={handleChange} step="1" min="0" required/>
            <InputField type="number" name="lowStockThreshold" placeholder="Low Stock Threshold" value={formData.lowStockThreshold} onChange={handleChange} step="1" min="0" />
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-background font-semibold rounded-lg hover:bg-border-color">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-primary font-semibold rounded-lg hover:opacity-90">Save Product</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;
