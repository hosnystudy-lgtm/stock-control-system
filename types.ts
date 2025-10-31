// Fix: Created interfaces for data models used throughout the application.
export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  purchasePrice: number;
  sellingPrice: number;
  stock: number;
  lowStockThreshold: number;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Sale {
  id: string;
  date: string;
  items: SaleItem[];
  total: number;
  paymentMethod: 'Cash' | 'Card';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Supplier {
    id: string;
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
    address: string;
}

export type UserRole = 'admin' | 'cashier';

export interface User {
    id: string;
    username: string;
    password: string;
    role: UserRole;
}

export interface AppSettings {
  companyName: string;
  companySlogan: string;
  phone1: string;
  phone2: string;
  address: string;
  contactPerson: string;
  currency: string;
  currencySubunit: string;
  currencySymbol: string;
  isTaxable: boolean;
  taxRate: number;
  taxId: string;
  showCompanyInInvoice: boolean;
}
