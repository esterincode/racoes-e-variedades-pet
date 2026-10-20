import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  DollarSign, 
  Settings, 
  Menu, 
  X 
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
      {/* 1. BARRA SUPERIOR MÓVEL (Aparece nativamente em ecrãs pequenos e oculta-se no desktop) */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm shrink-0">
        <div className="flex items-center gap-2">
          <img src="/ICONEPET.png" alt="Ícone" className="w-8 h-8 object-contain rounded-lg" />
          <span className="font-bold text-gray-800 text-sm truncate max-w-[200px]">{storeName}</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors"
          aria-label="Abrir Menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* 2. SIDEBAR FIXA (Apenas para Computador / Desktop - invisível em telemóveis) */}
      <aside className="hidden md:flex w-64 bg-white border-r border-gray-200 flex-col shrink-0 min-h-screen">
        <div className="p-5 border-b border-gray-100 flex items-center gap-3">
          <img src="/ICONEPET.png" alt="Logótipo" className="w-10 h-10 object-contain rounded-xl shadow-sm" />
          <div>
            <h1 className="font-bold text-gray-800 text-sm leading-tight">{storeName}</h1>
            <span className="text-xs text-amber-600 font-medium">Sistema Comercial</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive 
                    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100 text-xs text-center text-gray-400">
          Pet Rações e Variedades v1.0
        </div>
      </aside>

      {/* 3. GAVETA MÓVEL DESLIZANTE (Abre por cima no telemóvel ao clicar no hambúrguer) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Fundo escuro */}
          <div 
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
          />
          
          {/* Menu Lateral */}
          <div className="relative w-64 bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-300">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/ICONEPET.png" alt="Logótipo" className="w-8 h-8 object-contain rounded-lg" />
                <span className="font-bold text-gray-800 text-sm">{storeName}</span>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                      isActive 
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' 
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-gray-100 text-xs text-center text-gray-400">
              Pet Rações e Variedades v1.0
            </div>
          </div>
        </div>
      )}

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-1 p-4 md:p-8 overflow-x-hidden bg-gray-50">
        {children}
      </main>
    </div>
  );
};