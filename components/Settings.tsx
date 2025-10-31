import React, { useState, useRef } from 'react';
import { AppSettings, User, Product, Sale, Customer, Supplier } from '../types';

interface SettingsProps {
    settings: AppSettings;
    setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
    currentUser: User | null;
    users: User[];
    setUsers: React.Dispatch<React.SetStateAction<User[]>>;
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    setSales: React.Dispatch<React.SetStateAction<Sale[]>>;
    setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
    setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
    initialSettings: AppSettings;
    handleLogout: () => void;
}

const SettingsCard: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
    <div className={`bg-surface rounded-lg shadow-lg p-6 ${className}`}>
        <h2 className="text-xl font-bold text-text-primary mb-4 pb-4 border-b border-border-color">{title}</h2>
        {children}
    </div>
);

const InputField: React.FC<{ label: string } & React.InputHTMLAttributes<HTMLInputElement>> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">{label}</label>
        <input {...props} className="w-full p-2 bg-background border border-border-color rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary" />
    </div>
);

const CheckboxField: React.FC<{ label: string } & React.InputHTMLAttributes<HTMLInputElement>> = ({ label, ...props }) => (
    <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" {...props} className="h-4 w-4 rounded bg-background border-border-color text-primary focus:ring-primary" />
        <span className="font-medium text-text-primary">{label}</span>
    </label>
);

const ActionButton: React.FC<{ color?: 'primary' | 'danger' | 'secondary' } & React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ color = 'primary', ...props }) => {
    const colorClasses = {
        primary: 'bg-primary hover:opacity-90 text-white',
        danger: 'bg-danger hover:opacity-90 text-white',
        secondary: 'bg-border-color hover:bg-gray-500 text-text-primary',
    };
    return (
        <button {...props} className={`px-4 py-2 rounded-lg font-semibold transition-opacity ${colorClasses[color]} ${props.className}`} />
    );
};


const Settings: React.FC<SettingsProps> = (props) => {
    const [formData, setFormData] = useState<AppSettings>(props.settings);
    const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
    const restoreInputRef = useRef<HTMLInputElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : type === 'number' ? parseFloat(value) || 0 : value,
        }));
    };
    
    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPasswords(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSaveSettings = () => {
        props.setSettings(formData);
        alert('Settings saved successfully!');
    };
    
    const handlePasswordUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwords.new !== passwords.confirm) {
            alert('New passwords do not match.');
            return;
        }
        if (!props.currentUser) return;
        
        const user = props.users.find(u => u.id === props.currentUser?.id);
        if (user && user.password === passwords.current) {
            props.setUsers(props.users.map(u => u.id === user.id ? { ...u, password: passwords.new } : u));
            alert('Password changed successfully.');
            setPasswords({ current: '', new: '', confirm: '' });
        } else {
            alert('Incorrect current password.');
        }
    };
    
    const handleDataReset = () => {
        if(window.confirm('Warning: This action will permanently delete all data. Are you sure?')) {
            props.setProducts([]);
            props.setSales([]);
            props.setCustomers([]);
            props.setSuppliers([]);
            alert('All data has been reset.');
        }
    };

    const handleBackup = () => {
        const data = {
            products: JSON.parse(localStorage.getItem('products') || '[]'),
            sales: JSON.parse(localStorage.getItem('sales') || '[]'),
            customers: JSON.parse(localStorage.getItem('customers') || '[]'),
            suppliers: JSON.parse(localStorage.getItem('suppliers') || '[]'),
            settings: JSON.parse(localStorage.getItem('settings') || '{}'),
            users: JSON.parse(localStorage.getItem('users') || '[]'),
        };
        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
        const link = document.createElement("a");
        link.href = jsonString;
        link.download = `makhzani_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    };

    const handleRestoreClick = () => {
        restoreInputRef.current?.click();
    };

    const handleRestore = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if(!window.confirm('This will overwrite all current data. Are you sure you want to continue?')) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target?.result as string);
                    if(data.products) props.setProducts(data.products);
                    if(data.sales) props.setSales(data.sales);
                    if(data.customers) props.setCustomers(data.customers);
                    if(data.suppliers) props.setSuppliers(data.suppliers);
                    if(data.settings) props.setSettings(data.settings);
                    if(data.users) props.setUsers(data.users);
                    setFormData(data.settings || props.initialSettings);
                    alert("Backup restored successfully.");
                } catch (error) {
                    alert("Error parsing backup file.");
                }
            };
            reader.readAsText(file);
        }
    };
    
    const clearBrowserData = () => {
        if(window.confirm('Warning: This will clear all application data from your browser and log you out. Are you sure?')) {
            localStorage.clear();
            props.handleLogout();
        }
    }


    return (
        <div className="p-6 md:p-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">Settings</h1>
            <p className="text-text-secondary mb-8">Manage general application settings here.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                     <SettingsCard title="Company/Store Details">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label="Company Name" name="companyName" value={formData.companyName} onChange={handleChange} />
                            <InputField label="Company Slogan" name="companySlogan" value={formData.companySlogan} onChange={handleChange} />
                            <InputField label="Phone 1" name="phone1" value={formData.phone1} onChange={handleChange} />
                            <InputField label="Phone 2" name="phone2" value={formData.phone2} onChange={handleChange} />
                            <div className="md:col-span-2">
                                <InputField label="Address" name="address" value={formData.address} onChange={handleChange} />
                            </div>
                            <InputField label="Contact Person" name="contactPerson" value={formData.contactPerson} onChange={handleChange} />
                        </div>
                    </SettingsCard>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <SettingsCard title="Currency Settings">
                            <div className="space-y-4">
                                <InputField label="Currency" name="currency" value={formData.currency} onChange={handleChange} />
                                <InputField label="Currency Subunit" name="currencySubunit" value={formData.currencySubunit} onChange={handleChange} />
                                <InputField label="Currency Symbol" name="currencySymbol" value={formData.currencySymbol} onChange={handleChange} />
                            </div>
                        </SettingsCard>
                        <SettingsCard title="Tax & Invoice Settings">
                            <div className="space-y-6">
                                <CheckboxField label="Is Taxable" name="isTaxable" checked={formData.isTaxable} onChange={handleChange} />
                                {formData.isTaxable && (
                                    <>
                                        <InputField label="Tax Rate (%)" type="number" name="taxRate" value={formData.taxRate} onChange={handleChange} />
                                        <InputField label="Company Tax ID" name="taxId" value={formData.taxId} onChange={handleChange} />
                                    </>
                                )}
                                <CheckboxField label="Show Company in Invoices" name="showCompanyInInvoice" checked={formData.showCompanyInInvoice} onChange={handleChange} />
                            </div>
                        </SettingsCard>
                    </div>

                     <SettingsCard title="Change Password">
                        <form onSubmit={handlePasswordUpdate} className="space-y-4">
                            <InputField label="Current Password" name="current" type="password" value={passwords.current} onChange={handlePasswordChange} required />
                            <InputField label="New Password" name="new" type="password" value={passwords.new} onChange={handlePasswordChange} required />
                            <InputField label="Confirm Password" name="confirm" type="password" value={passwords.confirm} onChange={handlePasswordChange} required />
                            <div className="pt-4 flex justify-end">
                                <ActionButton type="submit">Update Password</ActionButton>
                            </div>
                        </form>
                    </SettingsCard>
                </div>
                
                <div className="lg:col-span-1">
                    <div className="sticky top-8 space-y-8">
                        <SettingsCard title="Actions">
                             <div className="flex flex-col gap-4">
                                <ActionButton onClick={handleSaveSettings} className="w-full">Save All Settings</ActionButton>
                                <ActionButton color="secondary" onClick={() => alert('Makhzani POS v1.0')} className="w-full">About</ActionButton>
                             </div>
                        </SettingsCard>
                        <SettingsCard title="Data Reset">
                             <p className="text-danger text-sm text-center mb-4">Warning: This will permanently delete all transaction data.</p>
                             <ActionButton color="danger" className="w-full" onClick={handleDataReset}>Reset All Data</ActionButton>
                        </SettingsCard>
                        <SettingsCard title="Advanced Tools">
                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <ActionButton color="secondary" onClick={handleBackup}>Create Backup</ActionButton>
                                <ActionButton color="secondary" onClick={handleRestoreClick}>Restore Backup</ActionButton>
                                <input type="file" ref={restoreInputRef} onChange={handleRestore} accept=".json" className="hidden" />

                                <ActionButton color="secondary" onClick={() => window.confirm('Are you sure?') && props.setCustomers([])}>Delete Customers</ActionButton>
                                <ActionButton color="secondary" onClick={() => window.confirm('Are you sure?') && props.setSales([])}>Delete Sales</ActionButton>
                                <ActionButton color="secondary" onClick={() => window.confirm('Are you sure?') && props.setProducts([])}>Delete Products</ActionButton>
                                <ActionButton color="secondary" onClick={() => window.confirm('Are you sure?') && props.setSettings(props.initialSettings)}>Reset Settings</ActionButton>
                            </div>
                            <ActionButton color="danger" className="w-full mt-4" onClick={clearBrowserData}>Clear Browser Data</ActionButton>
                        </SettingsCard>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
