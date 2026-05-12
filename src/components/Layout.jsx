import React from 'react';
import { LayoutDashboard, Users, Package, History, LogOut } from 'lucide-react';

const Layout = ({ children, activePage, setActivePage, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'inventory', label: 'Inventory', icon: <Package size={20} /> },
    { id: 'customers', label: 'Customers', icon: <Users size={20} /> },
    { id: 'logs', label: 'Prediction Logs', icon: <History size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900">
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        {/* Brand */}
        <div className="p-6 font-bold text-xl border-b border-slate-800 tracking-tight">
          Smart Reorder
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                activePage === item.id ? 'bg-blue-600' : 'hover:bg-slate-800'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        {/* Footer: logout */}
        <div className="border-t border-slate-800 p-4">
          <button
            id="sidebar-logout-btn"
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-slate-300 hover:bg-red-600/20 hover:text-red-300 transition-colors text-sm"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-8">{children}</main>
    </div>
  );
};

export default Layout;