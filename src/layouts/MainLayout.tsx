import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, Dog, DollarSign } from 'lucide-react';

export const MainLayout = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/pdv', icon: ShoppingCart, label: 'PDV (Vendas)' },
    { path: '/produtos', icon: Package, label: 'Produtos' },
    { path: '/clientes', icon: Users, label: 'Clientes' },
    { path: '/financeiro', icon: DollarSign, label: 'Financeiro' }, // <--- Adicionado aqui!
    { path: '/configuracoes', icon: Settings, label: 'Configurações' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Menu Lateral */}
      <aside className="w-64 bg-brand-900 text-white flex flex-col">
<div className="p-4 flex items-center gap-3 bg-brand-800">
  {/* Substitua o ícone antigo por esta imagem */}
  <img src="/ICONEPET.png" alt="Pet Rações" className="w-10 h-10 rounded-full object-cover" />
  <div>
    <h1 className="text-sm font-bold text-white leading-tight">Pet Rações e</h1>
    <h1 className="text-sm font-bold text-white leading-tight">Variedades</h1>
  </div>
</div>
        <nav className="flex-1 py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                  isActive ? 'bg-brand-700 border-l-4 border-brand-500' : 'hover:bg-brand-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Área Principal */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm h-16 flex items-center px-8">
          <h2 className="text-xl font-semibold text-gray-800">
            {menuItems.find(item => item.path === location.pathname)?.label || 'PetShop'}
          </h2>
        </header>
        
        <div className="flex-1 overflow-auto p-8">
          {/* É aqui dentro que as páginas vão aparecer! */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};