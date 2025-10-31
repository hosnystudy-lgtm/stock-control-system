import React, { useState } from 'react';
import { Product } from '../types';
import AddProductModal from './AddProductModal';
import ConfirmationModal from './ConfirmationModal';
import EditIcon from './icons/EditIcon';
import DeleteIcon from './icons/DeleteIcon';

interface InventoryProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const Inventory: React.FC<InventoryProps> = ({ products, setProducts }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
    const [productToDelete, setProductToDelete] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleSaveProduct = (product: Omit<Product, 'id'> | Product) => {
        if ('id' in product) {
            setProducts(prev => prev.map(p => p.id === product.id ? product : p));
        } else {
            setProducts(prev => [...prev, { ...product, id: crypto.randomUUID() }]);
        }
        setIsAddModalOpen(false);
        setSelectedProduct(undefined);
    };

    const handleEdit = (product: Product) => {
        setSelectedProduct(product);
        setIsAddModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setProductToDelete(id);
        setIsConfirmModalOpen(true);
    };

    const confirmDelete = () => {
        if(productToDelete) {
            setProducts(prev => prev.filter(p => p.id !== productToDelete));
        }
        setIsConfirmModalOpen(false);
        setProductToDelete(null);
    }
    
    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode.includes(searchTerm)
    );

    return (
        <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-text-primary">Inventory</h1>
                <button onClick={() => { setSelectedProduct(undefined); setIsAddModalOpen(true); }} className="px-5 py-2.5 bg-primary font-semibold rounded-lg hover:opacity-90">Add Product</button>
            </div>
            
            <div className="mb-6">
                <input 
                    type="text" 
                    placeholder="Search by name, SKU, or barcode..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 bg-surface rounded-lg text-text-primary border border-border-color focus:outline-none focus:ring-2 focus:ring-primary"
                />
            </div>
            
            <div className="bg-surface rounded-xl shadow-lg overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="border-b border-border-color">
                        <tr>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Product</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">SKU</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider">Barcode</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider text-right">Price</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider text-right">Stock</th>
                            <th className="p-4 text-sm font-semibold text-text-secondary tracking-wider text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                <td className="p-4 font-medium text-text-primary">{product.name}</td>
                                <td className="p-4 text-text-secondary">{product.sku}</td>
                                <td className="p-4 text-text-secondary font-mono text-sm">{product.barcode}</td>
                                <td className="p-4 text-right text-text-primary">${product.sellingPrice.toFixed(2)}</td>
                                <td className={`p-4 text-right font-bold ${product.stock <= product.lowStockThreshold ? 'text-danger' : 'text-text-primary'}`}>{product.stock}</td>
                                <td className="p-4 text-center">
                                    <div className="flex items-center justify-center gap-4">
                                        <button onClick={() => handleEdit(product)} className="text-primary hover:opacity-80"><EditIcon /></button>
                                        <button onClick={() => handleDelete(product.id)} className="text-danger hover:opacity-80"><DeleteIcon /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {filteredProducts.length === 0 && (
                            <tr><td colSpan={6} className="text-center p-10 text-text-secondary">No products found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <AddProductModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
                onSave={handleSaveProduct}
                product={selectedProduct}
                title={selectedProduct ? 'Edit Product' : 'Add New Product'}
            />

            <ConfirmationModal 
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={confirmDelete}
                title="Delete Product"
                message="Are you sure you want to delete this product? This action cannot be undone."
            />
        </div>
    );
};

export default Inventory;
