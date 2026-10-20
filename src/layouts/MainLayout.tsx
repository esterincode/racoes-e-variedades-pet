import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  DollarSign, 
  Settings, 
  Menu, 
  X,
  Store
} from 'lucide-react';
import type { StoreSettings } from '../types';

interface MainLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [storeName, setStoreName] = useState('Pet Rações e Variedades');

  // Carrega o nome personalizado da loja guardado nas configurações
  useEffect(() => {
    const loadStoreName = () => {
      const savedData = localStorage.getItem('store_settings_custom');
      if (savedData) {
        try {
          const parsed: StoreSettings = JSON.parse(savedData);
          if (parsed.storeName) {
            setStoreName(parsed.storeName);
          }
        } catch (e) {
          console.error('Erro ao ler nome da loja:', e);
        }
      }
    };
    loadStoreName();
    // Atualiza caso mude nas configurações
    window.addEventListener('storage', loadStoreName);
    return () => window.removeEventListener('storage', loadStoreName);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pdv', label: 'PDV / Caixa', icon: ShoppingCart },
    { id: 'produtos', label: 'Produtos', icon: Package },
    { id: 'clientes', label: 'Clientes', icon: Users },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
    { id: 'configuracoes', label: 'Configurações', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Barra superior para Telemóveis (Mobile Header) */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2">
          <img src="/ICONEPET.png" alt="Ícone" className="w-8 h-8 object-contain rounded-lg" />
          <span className="font-bold text-gray-800 text-sm truncate max-w-[200px]">{storeName}</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-lg bg-brand-50 text-brand-700 hover:bg-brand-100 transition-colors"
          aria-label="Menu"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar (Menu Lateral) */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ease-in-out
        md:translate-x-0 md:static
        ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
      `}>
        {/* Logótipo e Nome no Desktop */}
        <div className="p-5 border-b border-gray-100 hidden md:flex items-center gap-3">
          <img src="/ICONEPET.png" alt="Logótipo" className="w-10 h-10 object-contain rounded-xl shadow-sm" />
          <div>
            <h1 className="font-bold text-gray-800 text-sm leading-tight">{storeName}</h1>
            <span className="text-xs text-brand-600 font-medium">Sistema Comercial</span>
          </div>
        </div>

        {/* Links do Menu */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto mt-2 md:mt-0">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false); // Fecha o menu no telemóvel ao clicar
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive 
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/20' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Rodapé da Sidebar */}
        <div className="p-4 border-t border-gray-100 text-xs text-center text-gray-400">
          Pet Rações e Variedades v1.0
        </div>
      </aside>

      {/* Overlay para escurecer o fundo quando o menu abre no telemóvel */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      {/* Conteúdo Principal da Página */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
};