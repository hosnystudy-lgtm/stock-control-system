// Fix: Created the main App component, state management, and view routing.
import React, { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { Product, Sale, Customer, Supplier, User, UserRole, AppSettings } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import POS from './components/POS';
import Inventory from './components/Inventory';
import Reports from './components/Reports';
import Customers from './components/Customers';
import Suppliers from './components/Suppliers';
import Settings from './components/Settings';
import Login from './components/Login';
import TitleBar from './components/TitleBar';

// Initial User Data
const initialUsers: User[] = [
    { id: 'u1', username: 'admin', password: 'ka321ka654', role: 'admin' },
    { id: 'u2', username: 'cashier', password: 'ka321ka654', role: 'cashier' },
];

// Dummy Data
const initialProducts: Product[] = [
    { id: '1', name: 'Laptop Pro', sku: 'LP001', barcode: '1234567890123', category: 'Electronics', purchasePrice: 800, sellingPrice: 1200, stock: 50, lowStockThreshold: 10 },
    { id: '2', name: 'Wireless Mouse', sku: 'WM002', barcode: '2345678901234', category: 'Electronics', purchasePrice: 15, sellingPrice: 25, stock: 150, lowStockThreshold: 20 },
    { id: '3', name: 'Mechanical Keyboard', sku: 'MK003', barcode: '3456789012345', category: 'Electronics', purchasePrice: 60, sellingPrice: 100, stock: 75, lowStockThreshold: 15 },
    { id: '4', name: '4K Monitor', sku: '4KM004', barcode: '4567890123456', category: 'Electronics', purchasePrice: 250, sellingPrice: 400, stock: 40, lowStockThreshold: 5 },
    { id: '5', name: 'USB-C Hub', sku: 'UCH005', barcode: '5678901234567', category: 'Accessories', purchasePrice: 20, sellingPrice: 35, stock: 200, lowStockThreshold: 30 },
];

const initialSales: Sale[] = [
    { id: 'S1', date: new Date(Date.now() - 86400000).toISOString(), items: [{ productId: '1', name: 'Laptop Pro', quantity: 1, price: 1200 }], total: 1200, paymentMethod: 'Card' },
    { id: 'S2', date: new Date(Date.now() - 172800000).toISOString(), items: [{ productId: '2', name: 'Wireless Mouse', quantity: 2, price: 25 }, { productId: '3', name: 'Mechanical Keyboard', quantity: 1, price: 100 }], total: 150, paymentMethod: 'Cash' },
];

const initialCustomers: Customer[] = [
    { id: 'C1', name: 'Alice Johnson', email: 'alice@example.com', phone: '123-456-7890', address: '123 Main St' },
    { id: 'C2', name: 'Bob Smith', email: 'bob@example.com', phone: '098-765-4321', address: '456 Oak Ave' },
];

const initialSuppliers: Supplier[] = [
    { id: 'SUP1', name: 'Tech Distro Inc.', contactPerson: 'John Doe', email: 'sales@techdistro.com', phone: '111-222-3333', address: '789 Tech Park' },
];

const initialSettings: AppSettings = {
  companyName: 'Makhzani POS',
  companySlogan: 'Your Modern POS Solution',
  phone1: '555-0101',
  phone2: '555-0102',
  address: '123 Commerce St, Business City, 12345',
  contactPerson: 'Admin User',
  currency: 'US Dollar',
  currencySubunit: 'Cent',
  currencySymbol: '$',
  isTaxable: false,
  taxRate: 0,
  taxId: 'N/A',
  showCompanyInInvoice: true,
};


const App: React.FC = () => {
    const [currentUser, setCurrentUser] = useLocalStorage<User | null>('currentUser', null);
    const [currentView, setCurrentView] = useState('dashboard');
    const [products, setProducts] = useLocalStorage<Product[]>('products', initialProducts);
    const [sales, setSales] = useLocalStorage<Sale[]>('sales', initialSales);
    const [customers, setCustomers] = useLocalStorage<Customer[]>('customers', initialCustomers);
    const [suppliers, setSuppliers] = useLocalStorage<Supplier[]>('suppliers', initialSuppliers);
    const [users, setUsers] = useLocalStorage<User[]>('users', initialUsers);
    const [settings, setSettings] = useLocalStorage<AppSettings>('settings', initialSettings);


    const handleLogin = (user: User) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setCurrentView('dashboard');
    };

    const addSale = (saleData: Omit<Sale, 'id' | 'date'>) => {
        const newSale: Sale = {
            ...saleData,
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
        };
        setSales(prevSales => [...prevSales, newSale]);
    };

    const updateProductStock = (productId: string, quantitySold: number) => {
        setProducts(prevProducts =>
            prevProducts.map(p =>
                p.id === productId ? { ...p, stock: p.stock - quantitySold } : p
            )
        );
    };

    const renderView = (role: UserRole) => {
        const adminViews = ['inventory', 'reports', 'customers', 'suppliers', 'settings'];
        if (role === 'cashier' && adminViews.includes(currentView)) {
            // Fallback to dashboard if a cashier attempts to access an admin view
            setCurrentView('dashboard');
            return <Dashboard products={products} sales={sales} />;
        }
        
        switch (currentView) {
            case 'dashboard':
                return <Dashboard products={products} sales={sales} />;
            case 'pos':
                return <POS products={products} addSale={addSale} updateProductStock={updateProductStock} />;
            case 'inventory':
                return <Inventory products={products} setProducts={setProducts} />;
            case 'reports':
                return <Reports sales={sales} products={products} />;
            case 'customers':
                return <Customers customers={customers} setCustomers={setCustomers} />;
            case 'suppliers':
                return <Suppliers suppliers={suppliers} setSuppliers={setSuppliers} />;
            case 'settings':
                return <Settings 
                    settings={settings}
                    setSettings={setSettings}
                    currentUser={currentUser}
                    users={users}
                    setUsers={setUsers}
                    setProducts={setProducts}
                    setSales={setSales}
                    setCustomers={setCustomers}
                    setSuppliers={setSuppliers}
                    initialSettings={initialSettings}
                    handleLogout={handleLogout}
                />;
            default:
                return <Dashboard products={products} sales={sales} />;
        }
    };
    
    if (!currentUser) {
        return <Login onLogin={handleLogin} users={users} />;
    }

    return (
        <div className="flex flex-col h-screen bg-background">
            <TitleBar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar currentUser={currentUser} currentView={currentView} setCurrentView={setCurrentView} onLogout={handleLogout} />
                <main className="flex-1 overflow-y-auto">
                    {renderView(currentUser.role)}
                </main>
            </div>
        </div>
    );
};

export default App;
