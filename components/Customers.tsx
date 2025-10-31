import React, { useState } from 'react';
import { Customer } from '../types';
import AddCustomerModal from './AddCustomerModal';
import ConfirmationModal from './ConfirmationModal';
import EditIcon from './icons/EditIcon';
import DeleteIcon from './icons/DeleteIcon';

interface CustomersProps {
    customers: Customer[];
    setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
}

const Customers: React.FC<CustomersProps> = ({ customers, setCustomers }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>(undefined);
    const [customerToDelete, setCustomerToDelete] = useState<string | null>(null);

    const handleSaveCustomer = (customer: Omit<Customer, 'id'> | Customer) => {
        if ('id' in customer) {
            setCustomers(prev => prev.map(c => c.id === customer.id ? customer : c));
        } else {
            setCustomers(prev => [...prev, { ...customer, id: crypto.randomUUID() }]);
        }
        setIsAddModalOpen(false);
        setSelectedCustomer(undefined);
    };

    const handleEdit = (customer: Customer) => {
        setSelectedCustomer(customer);
        setIsAddModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setCustomerToDelete(id);
        setIsConfirmModalOpen(true);
    };

    const confirmDelete = () => {
        if(customerToDelete) {
            setCustomers(prev => prev.filter(c => c.id !== customerToDelete));
        }
        setIsConfirmModalOpen(false);
        setCustomerToDelete(null);
    }
    
    return (
        <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-text-primary">Customers</h1>
                <button onClick={() => { setSelectedCustomer(undefined); setIsAddModalOpen(true); }} className="px-5 py-2.5 bg-primary font-semibold rounded-lg hover:opacity-90">Add Customer</button>
            </div>
            
             <div className="bg-surface rounded-xl shadow-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b border-border-color">
                        <tr>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Name</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Email</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Phone</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Address</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(customer => (
                            <tr key={customer.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                <td className="p-4 font-medium text-text-primary">{customer.name}</td>
                                <td className="p-4 text-text-secondary">{customer.email}</td>
                                <td className="p-4 text-text-secondary">{customer.phone}</td>
                                <td className="p-4 text-text-secondary">{customer.address}</td>
                                <td className="p-4 text-center">
                                    <div className="flex items-center justify-center gap-4">
                                        <button onClick={() => handleEdit(customer)} className="text-primary hover:opacity-80"><EditIcon /></button>
                                        <button onClick={() => handleDelete(customer.id)} className="text-danger hover:opacity-80"><DeleteIcon /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {customers.length === 0 && (
                            <tr><td colSpan={5} className="text-center p-10 text-text-secondary">No customers found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddCustomerModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
                onSave={handleSaveCustomer}
                customer={selectedCustomer}
                title={selectedCustomer ? 'Edit Customer' : 'Add New Customer'}
            />

            <ConfirmationModal 
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Customer"
                message="Are you sure you want to delete this customer? This action cannot be undone."
            />
        </div>
    );
};

export default Customers;
