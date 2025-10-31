import React, { useState, useMemo, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { Product, SaleItem, Sale } from '../types';
import AddPaymentModal from './AddPaymentModal';
import ReceiptModal from './ReceiptModal';
import BarcodeScannerModal from './BarcodeScannerModal';
import BarcodeIcon from './icons/BarcodeIcon';

interface POSProps {
    products: Product[];
    addSale: (saleData: Omit<Sale, 'id' | 'date'>) => void;
    updateProductStock: (productId: string, quantitySold: number) => void;
}

const POS: React.FC<POSProps> = ({ products, addSale, updateProductStock }) => {
    const [cart, setCart] = useLocalStorage<SaleItem[]>('posCart', []);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
    const [isBarcodeModalOpen, setIsBarcodeModalOpen] = useState(false);
    const [lastSale, setLastSale] = useState<Sale | null>(null);
    const [searchInput, setSearchInput] = useState('');

    const subtotal = useMemo(() => {
        return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    }, [cart]);

    const filteredProducts = useMemo(() => {
        if (!searchInput) {
            return products.filter(p => p.stock > 0).slice(0, 20); // Show some products initially
        }
        return products.filter(p =>
            (p.name.toLowerCase().includes(searchInput.toLowerCase()) ||
             p.sku.toLowerCase().includes(searchInput.toLowerCase()) ||
             p.barcode.includes(searchInput)) &&
             p.stock > 0
        );
    }, [products, searchInput]);

    const addToCart = useCallback((product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.productId === product.id);
            const stockAvailable = product.stock - (existingItem?.quantity || 0);

            if (stockAvailable <= 0) {
                // Ideally show a toast notification
                console.warn(`No more ${product.name} in stock.`);
                return prevCart;
            }

            if (existingItem) {
                return prevCart.map(item =>
                    item.productId === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevCart, {
                    productId: product.id,
                    name: product.name,
                    quantity: 1,
                    price: product.sellingPrice,
                }];
            }
        });
    }, [setCart]);
    
    const handleBarcodeScan = useCallback((barcode: string) => {
        const product = products.find(p => p.barcode === barcode);
        if (product) {
            addToCart(product);
        } else {
            // Ideally show a toast notification
            alert('Product not found!');
        }
    }, [products, addToCart]);

    const updateQuantity = (productId: string, newQuantity: number) => {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }

        if (newQuantity > product.stock) {
            // Ideally show a toast notification
            setCart(cart.map(item =>
                item.productId === productId ? { ...item, quantity: product.stock } : item
            ));
            return;
        }

        setCart(cart.map(item =>
            item.productId === productId ? { ...item, quantity: newQuantity } : item
        ));
    };

    const removeFromCart = (productId: string) => {
        setCart(cart.filter(item => item.productId !== productId));
    };

    const handlePayment = (paymentMethod: 'Cash' | 'Card') => {
        const saleData = {
            items: cart,
            total: subtotal,
            paymentMethod: paymentMethod,
        };
        addSale(saleData);
        cart.forEach(item => {
            updateProductStock(item.productId, item.quantity);
        });

        const completedSale: Sale = {
            ...saleData,
            id: `sale-${Date.now()}`,
            date: new Date().toISOString(),
        };
        setLastSale(completedSale);
        
        setIsPaymentModalOpen(false);
        setCart([]);
        setSearchInput('');
        setIsReceiptModalOpen(true);
    };
    
    const closeReceipt = () => {
        setIsReceiptModalOpen(false);
        setLastSale(null);
    };

    return (
        <div className="flex h-full bg-background text-text-primary">
            {/* Main content - Product Grid */}
            <div className="flex-1 p-6 flex flex-col">
                <header className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Products</h1>
                    <div className="w-full max-w-sm">
                         <input
                            type="text"
                            placeholder="Search or scan barcode..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            className="w-full p-3 bg-surface rounded-lg text-text-primary border border-border-color focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </header>
                <div className="flex-grow overflow-y-auto pr-2">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                        {filteredProducts.map(product => (
                            <div key={product.id} onClick={() => addToCart(product)} className="bg-surface rounded-lg p-4 flex flex-col justify-between cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                                <div>
                                    <div className="w-full h-24 bg-background rounded-md mb-2"></div>
                                    <h3 className="font-semibold text-sm text-text-primary truncate">{product.name}</h3>
                                    <p className="text-xs text-text-secondary">Stock: {product.stock}</p>
                                </div>
                                <p className="font-bold text-lg mt-2 text-right text-primary">${product.sellingPrice.toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            
            {/* Right sidebar - Cart */}
            <div className="w-[420px] bg-surface p-6 flex flex-col shadow-2xl border-l border-border-color">
                <header className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Current Sale</h2>
                     <button 
                        onClick={() => setIsBarcodeModalOpen(true)}
                        className="p-2 bg-background rounded-lg hover:bg-border-color transition-colors"
                    >
                       <BarcodeIcon className="w-6 h-6" />
                    </button>
                </header>
                <div className="flex-grow overflow-y-auto -mr-2 pr-2">
                    {cart.length === 0 ? (
                        <div className="h-full flex items-center justify-center">
                            <p className="text-text-secondary text-center">Your cart is empty.</p>
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {cart.map(item => (
                                <li key={item.productId} className="flex items-center gap-4 bg-background p-3 rounded-lg">
                                    <div className="flex-grow">
                                        <p className="font-semibold text-sm">{item.name}</p>
                                        <p className="text-xs text-primary">${item.price.toFixed(2)}</p>
                                    </div>
                                    <input 
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value, 10))}
                                        className="w-16 bg-surface text-center rounded p-1 border border-border-color"
                                        min="1"
                                    />
                                    <p className="font-bold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>
                                    <button onClick={() => removeFromCart(item.productId)} className="text-danger hover:opacity-80 text-xl font-bold">
                                        &times;
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                
                {cart.length > 0 && (
                    <footer className="border-t border-border-color mt-4 pt-4">
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-md">
                                <span className="text-text-secondary">Subtotal</span>
                                <span className="font-semibold">${subtotal.toFixed(2)}</span>
                            </div>
                             <div className="flex justify-between text-md">
                                <span className="text-text-secondary">Tax (0%)</span>
                                <span>$0.00</span>
                            </div>
                        </div>
                        <div className="border-t border-border-color my-4"></div>
                        <div className="flex justify-between text-2xl font-bold text-secondary mb-4">
                            <span>Total</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                             <button 
                                onClick={() => setCart([])}
                                className="w-full p-4 font-semibold bg-danger/20 text-danger rounded-lg hover:bg-danger/30"
                            >
                                Clear
                            </button>
                            <button 
                                onClick={() => setIsPaymentModalOpen(true)}
                                className="w-full p-4 text-lg font-bold bg-primary rounded-lg hover:opacity-90"
                            >
                                Payment
                            </button>
                        </div>
                    </footer>
                )}
            </div>

            <AddPaymentModal 
                isOpen={isPaymentModalOpen}
                onClose={() => setIsPaymentModalOpen(false)}
                onPayment={handlePayment}
                total={subtotal}
            />

            {lastSale && (
                <ReceiptModal 
                    isOpen={isReceiptModalOpen}
                    onClose={closeReceipt}
                    sale={lastSale}
                />
            )}
            
            <BarcodeScannerModal
                isOpen={isBarcodeModalOpen}
                onClose={() => setIsBarcodeModalOpen(false)}
                onScan={handleBarcodeScan}
            />
        </div>
    );
};

export default POS;
