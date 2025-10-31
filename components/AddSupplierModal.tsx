import React, { useState, useEffect } from 'react';
import { Supplier } from '../types';

interface AddSupplierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (supplier: Omit<Supplier, 'id'> | Supplier) => void;
  supplier?: Supplier;
  title: string;
}

const initialFormState: Omit<Supplier, 'id'> = {
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
};

const InputField: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input 
        {...props} 
        className="p-3 bg-background border border-border-color rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
    />
);

const AddSupplierModal: React.FC<AddSupplierModalProps> = ({ isOpen, onClose, onSave, supplier, title }) => {
  const [formData, setFormData] = useState<Omit<Supplier, 'id'>>(initialFormState);

  useEffect(() => {
    if (supplier) {
      setFormData(supplier);
    } else {
      setFormData(initialFormState);
    }
  }, [supplier, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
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
      <div className="bg-surface rounded-xl shadow-xl p-8 w-full max-w-lg m-4">
        <form onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold text-text-primary mb-6">{title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField type="text" name="name" placeholder="Supplier Name" value={formData.name} onChange={handleChange} required />
            <InputField type="text" name="contactPerson" placeholder="Contact Person" value={formData.contactPerson} onChange={handleChange} />
            <InputField type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
            <InputField type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
            <div className="md:col-span-2">
                <InputField type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
            </div>
          </div>
          <div className="mt-8 flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-5 py-2.5 bg-background font-semibold rounded-lg hover:bg-border-color">Cancel</button>
            <button type="submit" className="px-5 py-2.5 bg-primary font-semibold rounded-lg hover:opacity-90">Save Supplier</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSupplierModal;
