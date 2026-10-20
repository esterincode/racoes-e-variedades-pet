import React, { useState, useEffect } from 'react';
import type { Product, Customer } from '../types';
import { ProductService } from '../services/productService';
import { CustomerService } from '../services/customerService';
import { SalesService } from '../services/salesService';
import { formatCurrency } from '../utils/formatters';
import { ShoppingCart, Trash2, CheckCircle } from 'lucide-react';

export const PDV = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Dinheiro');

  useEffect(() => {
    const loadData = async () => {
      const productsData = await ProductService.getAll();
      setProducts(productsData);

      const customersData = await CustomerService.getAll();
      setCustomers(customersData);
    };
    loadData();
  }, []);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.code.includes(searchTerm)
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const totalCart = cart.reduce((sum, item) => sum + (item.product.salePrice * item.quantity), 0);

  const handleCompleteSale = async () => {
    if (cart.length === 0) return;

    const success = await SalesService.completeSale(
      cart, 
      selectedCustomer ? selectedCustomer : null, 
      paymentMethod
    );

    if (success) {
      alert('Venda finalizada com sucesso e stock atualizado na nuvem! 🐾');
      setCart([]);
      setSelectedCustomer('');
      const productsData = await ProductService.getAll();
      setProducts(productsData);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-7rem)]">
      {/* Lista de Produtos para Venda */}
      <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Frente de Caixa (PDV)</h2>
        <input
          type="text"
          placeholder="Pesquisar produto por nome ou código..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-brand-500 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex-1 overflow-y-auto grid grid-cols-2 md:grid-cols-3 gap-3 content-start">
          {filteredProducts.map(product => (
            <div 
              key={product.id}
              onClick={() => addToCart(product)}
              className="border border-gray-200 p-3 rounded-lg hover:border-brand-500 cursor-pointer transition-all flex flex-col justify-between bg-gray-50/50 hover:bg-brand-50/20"
            >
              <div>
                <span className="text-xs font-semibold text-gray-400">{product.code}</span>
                <h4 className="font-medium text-gray-800 text-sm line-clamp-2">{product.name}</h4>
              </div>
              <div className="mt-2 flex justify-between items-center">
                <span className="text-brand-600 font-bold">{formatCurrency(product.salePrice)}</span>
                <span className="text-xs text-gray-500">{product.stock} un</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carrinho de Compras e Finalização */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-brand-600" /> Carrinho Atual
          </h3>

          {/* Seleção de Cliente */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Cliente (Opcional)</label>
            <select
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="">Consumidor Final / Sem Registo</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} ({customer.phone})
                </option>
              ))}
            </select>
          </div>

          {/* Lista de itens no carrinho com botões + e - */}
          <div className="space-y-3 max-h-[30vh] overflow-y-auto">
            {cart.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">O carrinho está vazio.</p>
            ) : (
              cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div className="flex-1">
                    <h5 className="text-sm font-medium text-gray-800">{item.product.name}</h5>
                    <span className="text-xs text-gray-500">{formatCurrency(item.product.salePrice)} un</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                      <button
                        onClick={() => {
                          setCart(prev => prev.map(i => 
                            i.product.id === item.product.id 
                              ? { ...i, quantity: Math.max(1, i.quantity - 1) } 
                              : i
                          ));
                        }}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-200 transition-colors text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 text-sm font-semibold text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => {
                          setCart(prev => prev.map(i => 
                            i.product.id === item.product.id 
                              ? { ...i, quantity: i.quantity + 1 } 
                              : i
                          ));
                        }}
                        className="px-2 py-1 text-gray-600 hover:bg-gray-200 transition-colors text-xs font-bold"
                      >
                        +
                      </button>
                    </div>

                    <span className="font-bold text-gray-800 w-16 text-right">
                      {formatCurrency(item.product.salePrice * item.quantity)}
                    </span>

                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 mt-4">
          <div className="mb-4">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Método de Pagamento</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full p-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="Dinheiro">Dinheiro</option>
              <option value="Cartão de Crédito">Cartão de Crédito</option>
              <option value="Cartão de Débito">Cartão de Débito</option>
              <option value="Pix">Pix / Transferência</option>
            </select>
          </div>

          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-bold text-gray-800">Total:</span>
            <span className="text-2xl font-bold text-brand-600">{formatCurrency(totalCart)}</span>
          </div>
          
          <button 
            onClick={handleCompleteSale}
            disabled={cart.length === 0}
            className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 text-white py-3 rounded-lg font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" /> Finalizar Venda
          </button>
        </div>
      </div>
    </div>
  );
};