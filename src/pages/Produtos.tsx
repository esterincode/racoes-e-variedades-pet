import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import type { Product } from '../types';
import { ProductService } from '../services/productService';
import { formatCurrency } from '../utils/formatters';
import { ProductModal } from '../components/ProductModal';

export const Produtos = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const loadProducts = async () => {
    const data = await ProductService.getAll();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSaveProduct = async (data: any) => {
    if (editingProduct) {
      // Se estiver a editar, atualiza na nuvem
      await ProductService.update(editingProduct.id, data);
    } else {
      // Se não, cria um novo produto
      await ProductService.create(data);
    }
    
    await loadProducts();
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja apagar este produto do stock?')) {
      await ProductService.delete(id);
      await loadProducts();
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.code.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Produtos em Stock</h2>
        <button 
          onClick={handleOpenCreateModal}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Novo Produto
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Pesquisar por nome ou código..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center text-gray-500">
          Nenhum produto encontrado. Adicione a primeira ração!
        </div>
      ) : (
        <>
          {/* 1. TABELA PARA COMPUTADOR (Desktop) */}
          <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold text-gray-600">Código</th>
                  <th className="p-4 font-semibold text-gray-600">Nome</th>
                  <th className="p-4 font-semibold text-gray-600">Animal</th>
                  <th className="p-4 font-semibold text-gray-600">Stock</th>
                  <th className="p-4 font-semibold text-gray-600">Preço Venda</th>
                  <th className="p-4 font-semibold text-gray-600 text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-gray-600">{product.code}</td>
                    <td className="p-4 font-medium text-gray-800">{product.name}</td>
                    <td className="p-4 text-gray-600">{product.animalType}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${product.stock <= product.minStock ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                        {product.stock} un
                      </span>
                    </td>
                    <td className="p-4 text-gray-800 font-medium">{formatCurrency(product.salePrice)}</td>
                    <td className="p-4 flex justify-center gap-2">
                      <button 
                        onClick={() => handleOpenEditModal(product)} 
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar Produto"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)} 
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Apagar Produto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 2. CARDS PARA TELEMÓVEL (Mobile - Sem cortes) */}
          <div className="md:hidden space-y-3">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold text-gray-400">Cód: {product.code}</span>
                    <h3 className="font-bold text-gray-800 text-base">{product.name}</h3>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${product.stock <= product.minStock ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {product.stock} un
                  </span>
                </div>

                <div className="flex justify-between items-center text-sm border-t border-gray-100 pt-2">
                  <div>
                    <span className="text-xs text-gray-500 block">Animal: <strong className="text-gray-700">{product.animalType}</strong></span>
                    <span className="text-xs text-gray-500 block mt-0.5">Preço: <strong className="text-brand-600 font-bold">{formatCurrency(product.salePrice)}</strong></span>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleOpenEditModal(product)} 
                      className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Editar Produto"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDelete(product.id)} 
                      className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      title="Apagar Produto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingProduct(null); }} 
        onSave={handleSaveProduct}
        productToEdit={editingProduct}
      />
    </div>
  );
};