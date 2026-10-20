import React, { useState, useEffect } from 'react';
import { Store, Save, CheckCircle } from 'lucide-react';
import type { StoreSettings } from '../types';

export const Configuracoes = () => {
  const [settings, setSettings] = useState<StoreSettings>({
    id: '1',
    storeName: 'Pet Rações e Variedades',
    phone: '',
    email: '',
    document: '',
    allowNegativeStock: false
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Lê diretamente do localStorage do navegador
    const savedData = localStorage.getItem('store_settings_custom');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setSettings(parsed);
      } catch (e) {
        console.error('Erro ao carregar configurações:', e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Guarda diretamente no localStorage do navegador para garantir persistência total
    localStorage.setItem('store_settings_custom', JSON.stringify(settings));
    
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Store className="w-8 h-8 text-brand-600" />
        <h2 className="text-2xl font-bold text-gray-800">Configurações da Loja</h2>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg flex items-center gap-2">
          <CheckCircle className="w-5 h-5" />
          Configurações guardadas com sucesso!
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Pet Shop</label>
          <input 
            type="text" 
            value={settings.storeName}
            onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp</label>
            <input 
              type="text" 
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail de Contato</label>
            <input 
              type="email" 
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500" 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">CNPJ / NIF</label>
          <input 
            type="text" 
            value={settings.document}
            onChange={(e) => setSettings({ ...settings, document: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500" 
          />
        </div>

        <div className="pt-4 border-t border-gray-100 flex justify-end">
          <button 
            type="submit" 
            className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm"
          >
            <Save className="w-5 h-5" />
            Salvar Alterações
          </button>
        </div>
      </form>
    </div>
  );
};