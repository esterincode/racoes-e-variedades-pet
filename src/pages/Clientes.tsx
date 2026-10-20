import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Users, Phone, Mail } from 'lucide-react';
import type { Customer } from '../types';
import { CustomerService } from '../services/customerService';
import { formatCurrency } from '../utils/formatters';
import { CustomerModal } from '../components/CustomerModal';

export const Clientes = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const loadCustomers = async () => {
    const data = await CustomerService.getAll();
    setCustomers(data);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleSaveCustomer = async (data: any) => {
    if (editingCustomer) {
      await CustomerService.update(editingCustomer.id, data);
    } else {
      await CustomerService.create(data);
    }
    await loadCustomers();
    setIsModalOpen(false);
    setEditingCustomer(null);
  };

  const handleOpenCreateModal = () => {
    setEditingCustomer(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (customer: Customer) => {
    setEditingCustomer(customer);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja apagar este cliente?')) {
      await CustomerService.delete(id);
      await loadCustomers();
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Clientes (Dono dos Pets)</h2>
        <button 
          onClick={handleOpenCreateModal}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Novo Cliente
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Pesquisar por nome ou telefone..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Nome</th>
              <th className="p-4 font-semibold text-gray-600">Telefone / WhatsApp</th>
              <th className="p-4 font-semibold text-gray-600">E-mail</th>
              <th className="p-4 font-semibold text-gray-600">Total Gasto</th>
              <th className="p-4 font-semibold text-gray-600 text-center">Ações</th>
            </tr>
          </thead>
<tbody>
            {filteredCustomers.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  Nenhum cliente registado ainda. Clique em "Novo Cliente" para começar!
                </td>
              </tr>
            ) : (
              filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  {/* Coluna Nome */}
                  <td className="p-4 font-medium text-gray-800">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-brand-600 shrink-0" />
                      <span>{customer.name}</span>
                    </div>
                  </td>

                  {/* Coluna Telefone */}
                  <td className="p-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400 shrink-0" />
                      <span>{customer.phone}</span>
                    </div>
                  </td>

                  {/* Coluna E-mail */}
                  <td className="p-4 text-gray-600">
                    {customer.email ? (
                      <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4 text-gray-400 shrink-0" /> 
                        <span>{customer.email}</span>
                      </div>
                    ) : (
                      <span className="text-gray-400 italic">Não informado</span>
                    )}
                  </td>

                  {/* Coluna Total Gasto */}
                  <td className="p-4 font-medium text-brand-600">
                    {formatCurrency(customer.totalSpent)}
                  </td>

                  {/* Coluna Ações (Editar e Apagar) */}
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleOpenEditModal(customer)} 
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar Cliente"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(customer.id)} 
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Apagar Cliente"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <CustomerModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingCustomer(null); }} 
        onSave={handleSaveCustomer}
        customerToEdit={editingCustomer}
      />
    </div>
  );
};