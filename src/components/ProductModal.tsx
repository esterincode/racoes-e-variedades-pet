import React, { useState, useEffect } from 'react';
import type { Product } from '../types';
import { X } from 'lucide-react';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productData: any) => void;
  productToEdit?: Product | null; // <--- Recebe o produto a ser editado (opcional)
}

export const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    animalType: 'Cachorro',
    unit: 'Unidade',
    costPrice: '',
    salePrice: '',
    stock: '',
    minStock: '5',
    active: true
  });

  // Sempre que o modal abrir ou o produto a editar mudar, preenche os campos ou limpa
  useEffect(() => {
    if (productToEdit) {
      setFormData({
        code: productToEdit.code || '',
        name: productToEdit.name || '',
        animalType: productToEdit.animalType || 'Cachorro',
        unit: productToEdit.unit || 'Unidade',
        costPrice: productToEdit.costPrice ? productToEdit.costPrice.toString() : '',
        salePrice: productToEdit.salePrice ? productToEdit.salePrice.toString() : '',
        stock: productToEdit.stock !== undefined ? productToEdit.stock.toString() : '',
        minStock: productToEdit.minStock !== undefined ? productToEdit.minStock.toString() : '5',
        active: productToEdit.active ?? true
      });
    } else {
      setFormData({
        code: '',
        name: '',
        animalType: 'Cachorro',
        unit: 'Unidade',
        costPrice: '',
        salePrice: '',
        stock: '',
        minStock: '5',
        active: true
      });
    }
  }, [productToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      costPrice: Number(formData.costPrice) || 0,
      salePrice: Number(formData.salePrice) || 0,
      stock: Number(formData.stock) || 0,
      minStock: Number(formData.minStock) || 0
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-800">
            {productToEdit ? 'Editar Produto' : 'Novo Produto'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 overflow-y-auto space-y-4 flex-1">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Código do Produto</label>
            <input
              type="text"
              required
              className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Nome do Produto</label>
            <input
              type="text"
              required
              className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Tipo de Animal</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.animalType}
                onChange={(e) => setFormData({ ...formData, animalType: e.target.value })}
              >
                <option value="Cachorro">Cachorro</option>
                <option value="Gato">Gato</option>
                <option value="Outros">Outros / Geral</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Unidade</label>
              <select
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              >
                <option value="Unidade">Unidade</option>
                <option value="Kg">Kg</option>
                <option value="Pacote">Pacote</option>
                <option value="Litre">Litro</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Preço de Custo (R$)</label>
              <input
                type="number"
                step="0.01"
                required
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.costPrice}
                onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Preço de Venda (R$)</label>
              <input
                type="number"
                step="0.01"
                required
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.salePrice}
                onChange={(e) => setFormData({ ...formData, salePrice: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Stock Atual</label>
              <input
                type="number"
                required
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Stock Mínimo (Alerta)</label>
              <input
                type="number"
                required
                className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium shadow-sm"
            >
              {productToEdit ? 'Guardar Alterações' : 'Guardar Produto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};