import React from 'react';
import { User } from '../types';
import DashboardIcon from './icons/DashboardIcon';
import POSIcon from './icons/POSIcon';
import InventoryIcon from './icons/InventoryIcon';
import ReportsIcon from './icons/ReportsIcon';
import CustomersIcon from './icons/CustomersIcon';
import SuppliersIcon from './icons/SuppliersIcon';
import SettingsIcon from './icons/SettingsIcon';
import LogoutIcon from './icons/LogoutIcon';

interface SidebarProps {
  currentUser: User;
  currentView: string;
  setCurrentView: (view: string) => void;
  onLogout: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      isActive
        ? 'bg-primary text-white'
        : 'text-text-secondary hover:bg-border-color hover:text-text-primary'
    }`}
  >
    {icon}
    <span className="font-semibold">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentUser, currentView, setCurrentView, onLogout }) => {

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon />, role: ['admin', 'cashier'] },
    { id: 'pos', label: 'POS', icon: <POSIcon />, role: ['admin', 'cashier'] },
    { id: 'inventory', label: 'Inventory', icon: <InventoryIcon />, role: ['admin'] },
    { id: 'reports', label: 'Reports', icon: <ReportsIcon />, role: ['admin'] },
    { id: 'customers', label: 'Customers', icon: <CustomersIcon />, role: ['admin'] },
    { id: 'suppliers', label: 'Suppliers', icon: <SuppliersIcon />, role: ['admin'] },
  ];

  const visibleNavItems = navItems.filter(item => item.role.includes(currentUser.role));

  return (
    <aside className="w-64 bg-surface text-text-primary flex flex-col p-4">
      <div className="flex items-center space-x-2 p-2 mb-8">
         <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
        <h1 className="text-2xl font-bold">Makhzani</h1>
      </div>
      <nav className="flex-1 space-y-2">
        {visibleNavItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={currentView === item.id}
            onClick={() => setCurrentView(item.id)}
          />
        ))}
      </nav>
      <div className="mt-auto">
        {currentUser.role === 'admin' && (
             <NavItem
                icon={<SettingsIcon />}
                label="Settings"
                isActive={currentView === 'settings'}
                onClick={() => setCurrentView('settings')}
            />
        )}
        <div className="border-t border-border-color my-4"></div>
        <div className="flex items-center space-x-3 p-2">
             <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold">
                {currentUser.username.charAt(0).toUpperCase()}
            </div>
            <div>
                <p className="font-semibold text-text-primary">{currentUser.username}</p>
                <p className="text-xs text-text-secondary capitalize">{currentUser.role}</p>
            </div>
            <button onClick={onLogout} className="ml-auto text-text-secondary hover:text-danger p-2 rounded-md">
                <LogoutIcon />
            </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
