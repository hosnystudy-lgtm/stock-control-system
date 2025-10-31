import React from 'react';
import { Product, Sale } from '../types';

interface DashboardProps {
    products: Product[];
    sales: Sale[];
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-surface p-6 rounded-xl shadow-lg flex items-center">
        <div className="p-4 bg-background rounded-lg mr-4">
            {icon}
        </div>
        <div>
            <p className="text-text-secondary text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ products, sales }) => {
    const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
    const lowStockProducts = products.filter(p => p.stock <= p.lowStockThreshold);
    const inventoryValue = products.reduce((acc, p) => acc + (p.purchasePrice * p.stock), 0);

    const recentSales = sales.slice(-5).reverse();

    return (
        <div className="p-6 md:p-8">
            <h1 className="text-3xl font-bold text-text-primary mb-8">Dashboard</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard 
                    title="Total Revenue" 
                    value={`$${totalRevenue.toFixed(2)}`}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>}
                />
                 <StatCard 
                    title="Sales Today" 
                    value={sales.filter(s => new Date(s.date).toDateString() === new Date().toDateString()).length}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>}
                />
                 <StatCard 
                    title="Low Stock Items" 
                    value={lowStockProducts.length}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
                />
                 <StatCard 
                    title="Inventory Value" 
                    value={`$${inventoryValue.toFixed(2)}`}
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="bg-surface p-6 rounded-xl shadow-lg lg:col-span-3">
                    <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Sales</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b border-border-color">
                                <tr>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider">Order ID</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider">Date</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider">Items</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentSales.map(sale => (
                                    <tr key={sale.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                        <td className="p-3 font-mono text-sm text-text-secondary">...{sale.id.slice(-8)}</td>
                                        <td className="p-3 text-text-primary">{new Date(sale.date).toLocaleString()}</td>
                                        <td className="p-3 text-text-primary">{sale.items.reduce((acc, item) => acc + item.quantity, 0)}</td>
                                        <td className="p-3 text-right font-semibold text-secondary">${sale.total.toFixed(2)}</td>
                                    </tr>
                                ))}
                                 {recentSales.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="text-center p-6 text-text-secondary">No recent sales.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                 <div className="bg-surface p-6 rounded-xl shadow-lg lg:col-span-2">
                    <h2 className="text-xl font-semibold text-text-primary mb-4">Low Stock Alerts</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="border-b border-border-color">
                                <tr>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider">Product</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-center">In Stock</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-center">Threshold</th>
                                </tr>
                            </thead>
                            <tbody>
                                {lowStockProducts.map(product => (
                                    <tr key={product.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                        <td className="p-3 font-medium text-text-primary">{product.name}</td>
                                        <td className="p-3 text-center font-bold text-danger">{product.stock}</td>
                                        <td className="p-3 text-center text-text-secondary">{product.lowStockThreshold}</td>
                                    </tr>
                                ))}
                                 {lowStockProducts.length === 0 && (
                                    <tr>
                                        <td colSpan={3} className="text-center p-6 text-text-secondary">No items with low stock.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
