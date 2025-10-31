import React, { useState } from 'react';
import { Supplier } from '../types';
import AddSupplierModal from './AddSupplierModal';
import ConfirmationModal from './ConfirmationModal';
import EditIcon from './icons/EditIcon';
import DeleteIcon from './icons/DeleteIcon';

interface SuppliersProps {
    suppliers: Supplier[];
    setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
}

const Suppliers: React.FC<SuppliersProps> = ({ suppliers, setSuppliers }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState<Supplier | undefined>(undefined);
    const [supplierToDelete, setSupplierToDelete] = useState<string | null>(null);

    const handleSaveSupplier = (supplier: Omit<Supplier, 'id'> | Supplier) => {
        if ('id' in supplier) {
            setSuppliers(prev => prev.map(s => s.id === supplier.id ? supplier : s));
        } else {
            setSuppliers(prev => [...prev, { ...supplier, id: crypto.randomUUID() }]);
        }
        setIsAddModalOpen(false);
        setSelectedSupplier(undefined);
    };

    const handleEdit = (supplier: Supplier) => {
        setSelectedSupplier(supplier);
        setIsAddModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setSupplierToDelete(id);
        setIsConfirmModalOpen(true);
    };

    const confirmDelete = () => {
        if(supplierToDelete) {
            setSuppliers(prev => prev.filter(s => s.id !== supplierToDelete));
        }
        setIsConfirmModalOpen(false);
        setSupplierToDelete(null);
    }
    
    return (
        <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-text-primary">Suppliers</h1>
                <button onClick={() => { setSelectedSupplier(undefined); setIsAddModalOpen(true); }} className="px-5 py-2.5 bg-primary font-semibold rounded-lg hover:opacity-90">Add Supplier</button>
            </div>
            
             <div className="bg-surface rounded-xl shadow-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b border-border-color">
                        <tr>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Name</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Contact Person</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Email</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Phone</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {suppliers.map(supplier => (
                            <tr key={supplier.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                <td className="p-4 font-medium text-text-primary">{supplier.name}</td>
                                <td className="p-4 text-text-secondary">{supplier.contactPerson}</td>
                                <td className="p-4 text-text-secondary">{supplier.email}</td>
                                <td className="p-4 text-text-secondary">{supplier.phone}</td>
                                <td className="p-4 text-center">
                                     <div className="flex items-center justify-center gap-4">
                                        <button onClick={() => handleEdit(supplier)} className="text-primary hover:opacity-80"><EditIcon /></button>
                                        <button onClick={() => handleDelete(supplier.id)} className="text-danger hover:opacity-80"><DeleteIcon /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {suppliers.length === 0 && (
                            <tr><td colSpan={5} className="text-center p-10 text-text-secondary">No suppliers found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddSupplierModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
                onSave={handleSaveSupplier}
                supplier={selectedSupplier}
                title={selectedSupplier ? 'Edit Supplier' : 'Add New Supplier'}
            />

            <ConfirmationModal 
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Supplier"
                message="Are you sure you want to delete this supplier? This action cannot be undone."
            />
        </div>
    );
};

export default Suppliers;
