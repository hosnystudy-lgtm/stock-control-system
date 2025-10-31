import React, { useMemo } from 'react';
import { Product, Sale } from '../types';

interface ReportsProps {
    sales: Sale[];
    products: Product[];
}

const ReportCard: React.FC<{ title: string; value: string | number; description: string }> = ({ title, value, description }) => (
    <div className="bg-surface p-6 rounded-xl shadow-lg">
        <p className="text-text-secondary text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-text-primary my-2">{value}</p>
        <p className="text-text-secondary text-xs">{description}</p>
    </div>
);

const downloadCSV = (csvContent: string, fileName: string) => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", fileName);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};


const Reports: React.FC<ReportsProps> = ({ sales, products }) => {

    const reportData = useMemo(() => {
        const totalRevenue = sales.reduce((acc, sale) => acc + sale.total, 0);
        const inventoryValue = products.reduce((acc, p) => acc + (p.purchasePrice * p.stock), 0);
        const lowStockItems = products.filter(p => p.stock <= p.lowStockThreshold);

        // Fix: Explicitly type the initial value for the reduce function to ensure correct type inference for productSales.
        const productSales = sales.flatMap(s => s.items)
            .reduce((acc, item) => {
                if (!acc[item.productId]) {
                    acc[item.productId] = { quantity: 0, revenue: 0 };
                }
                acc[item.productId].quantity += item.quantity;
                acc[item.productId].revenue += item.quantity * item.price;
                return acc;
            }, {} as Record<string, { quantity: number; revenue: number }>);

        // Fix: Explicitly cast the result of Object.entries to fix type inference issues. This resolves errors on lines 49 and 54.
        const bestSellers = (Object.entries(productSales) as [string, { quantity: number; revenue: number }][])
            .sort(([, a], [, b]) => b.quantity - a.quantity)
            .slice(0, 10)
            .map(([productId, data]) => {
                const product = products.find(p => p.id === productId);
                if (!product) return null;
                return { ...product, ...data };
            })
            .filter((p): p is Product & { quantity: number; revenue: number } => p !== null);
        
        // Fix: Explicitly type the initial value for the reduce function to ensure correct type inference for salesByDate.
        const salesByDate = sales.reduce((acc, sale) => {
            const date = new Date(sale.date).toLocaleDateString();
            if (!acc[date]) {
                acc[date] = { total: 0, count: 0 };
            }
            acc[date].total += sale.total;
            acc[date].count += 1;
            return acc;
        }, {} as Record<string, { total: number, count: number }>);

        return { totalRevenue, inventoryValue, lowStockItems, bestSellers, salesByDate };
    }, [sales, products]);
    
    const handleExportBestSellers = () => {
        let csvContent = "Product Name,SKU,Units Sold,Total Revenue\n";
        reportData.bestSellers.forEach(p => {
            csvContent += `"${p.name}","${p.sku}",${p.quantity},${p.revenue.toFixed(2)}\n`;
        });
        downloadCSV(csvContent, 'best-sellers.csv');
    };
    
    const handleExportLowStock = () => {
        let csvContent = "Product Name,SKU,In Stock,Threshold\n";
        reportData.lowStockItems.forEach(p => {
            csvContent += `"${p.name}","${p.sku}",${p.stock},${p.lowStockThreshold}\n`;
        });
        downloadCSV(csvContent, 'low-stock-items.csv');
    };
    
    const handleExportDailySales = () => {
        let csvContent = "Date,Orders,Total Revenue\n";
        // Fix: Explicitly cast the result of Object.entries to fix type inference issues. This resolves errors on line 91.
        (Object.entries(reportData.salesByDate) as [string, { count: number; total: number }][]).forEach(([date, data]) => {
            csvContent += `${date},${data.count},${data.total.toFixed(2)}\n`;
        });
        downloadCSV(csvContent, 'daily-sales-summary.csv');
    };


    return (
        <div className="p-6 md:p-8">
            <h1 className="text-3xl font-bold text-text-primary mb-8">Reports</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <ReportCard title="Total Revenue" value={`$${reportData.totalRevenue.toFixed(2)}`} description="Total revenue from all sales" />
                <ReportCard title="Total Sales" value={sales.length} description="Total number of completed transactions" />
                <ReportCard title="Inventory Value" value={`$${reportData.inventoryValue.toFixed(2)}`} description="Total purchase value of current stock" />
                <ReportCard title="Low Stock Items" value={reportData.lowStockItems.length} description="Products at or below their threshold" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="bg-surface p-6 rounded-xl shadow-lg">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-text-primary">Best-Selling Products</h2>
                        <button onClick={handleExportBestSellers} className="px-4 py-2 text-sm bg-background rounded-lg hover:bg-border-color">Export CSV</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                           <thead className="border-b border-border-color">
                                <tr>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider">Product</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-center">Units Sold</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-right">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportData.bestSellers.map(p => (
                                    <tr key={p.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                        <td className="p-3 font-medium text-text-primary">{p.name}</td>
                                        <td className="p-3 text-center text-text-primary">{p.quantity}</td>
                                        <td className="p-3 text-right font-semibold text-secondary">${p.revenue.toFixed(2)}</td>
                                    </tr>
                                ))}
                                {reportData.bestSellers.length === 0 && (
                                    <tr><td colSpan={3} className="text-center p-6 text-text-secondary">No sales data available.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-surface p-6 rounded-xl shadow-lg">
                     <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-text-primary">Low Stock Items</h2>
                        <button onClick={handleExportLowStock} className="px-4 py-2 text-sm bg-background rounded-lg hover:bg-border-color">Export CSV</button>
                    </div>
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
                                {reportData.lowStockItems.map(p => (
                                    <tr key={p.id} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                        <td className="p-3 font-medium text-text-primary">{p.name}</td>
                                        <td className="p-3 text-center font-bold text-danger">{p.stock}</td>
                                        <td className="p-3 text-center text-text-secondary">{p.lowStockThreshold}</td>
                                    </tr>
                                ))}
                                {reportData.lowStockItems.length === 0 && (
                                    <tr><td colSpan={4} className="text-center p-6 text-text-secondary">Inventory is healthy.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                 <div className="bg-surface p-6 rounded-xl shadow-lg xl:col-span-2">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-text-primary">Daily Sales Summary</h2>
                        <button onClick={handleExportDailySales} className="px-4 py-2 text-sm bg-background rounded-lg hover:bg-border-color">Export CSV</button>
                    </div>
                    <div className="overflow-x-auto max-h-96">
                        <table className="w-full text-left">
                             <thead className="border-b border-border-color">
                                <tr className="sticky top-0 bg-surface">
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider">Date</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-center">Orders</th>
                                    <th className="p-3 text-sm font-semibold text-text-secondary tracking-wider text-right">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Fix: Explicitly cast the result of Object.entries to fix type inference issues. This resolves errors on lines 187 and 188. */}
                                {(Object.entries(reportData.salesByDate) as [string, { count: number; total: number }][]).reverse().map(([date, data]) => (
                                    <tr key={date} className="border-b border-border-color last:border-b-0 hover:bg-background">
                                        <td className="p-3 font-medium text-text-primary">{date}</td>
                                        <td className="p-3 text-center text-text-primary">{data.count}</td>
                                        <td className="p-3 text-right font-semibold text-secondary">${data.total.toFixed(2)}</td>
                                    </tr>
                                ))}
                                {Object.keys(reportData.salesByDate).length === 0 && (
                                    <tr><td colSpan={3} className="text-center p-6 text-text-secondary">No sales data available.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;