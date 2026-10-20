import React, { useState, useEffect } from 'react';
import { Plus, CheckCircle, Trash2, DollarSign, ArrowUpRight, ArrowDownLeft, Edit } from 'lucide-react';
import { FinancialService } from '../services/financialService';
import type { FinancialAccount } from '../services/financialService';
import { formatCurrency } from '../utils/formatters';

export const Financeiro = () => {
  const [accounts, setAccounts] = useState<FinancialAccount[]>([]);
  const [tab, setTab] = useState<'receivable' | 'payable'>('receivable');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<FinancialAccount | null>(null);
  
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [customerName, setCustomerName] = useState('');

  const loadAccounts = async () => {
    const data = await FinancialService.getAll();
    setAccounts(data);
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleOpenCreateModal = () => {
    setEditingAccount(null);
    setDescription('');
    setAmount('');
    setDueDate('');
    setCustomerName('');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (account: FinancialAccount) => {
    setEditingAccount(account);
    setDescription(account.description);
    setAmount(account.amount.toString());
    setDueDate(account.dueDate);
    setCustomerName(account.customerName || '');
    setTab(account.type);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !dueDate) return;

    if (editingAccount) {
      // Editar conta existente
      await FinancialService.update(editingAccount.id, {
        type: tab,
        description,
        amount: Number(amount),
        dueDate,
        customerName: tab === 'receivable' ? customerName : undefined
      });
    } else {
      // Criar nova conta
      await FinancialService.create({
        type: tab,
        description,
        amount: Number(amount),
        dueDate,
        status: 'pending',
        customerName: tab === 'receivable' ? customerName : undefined
      });
    }

    setIsModalOpen(false);
    setEditingAccount(null);
    loadAccounts();
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'paid' ? 'pending' : 'paid';
    await FinancialService.updateStatus(id, newStatus);
    loadAccounts();
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja apagar este registo financeiro?')) {
      await FinancialService.delete(id);
      loadAccounts();
    }
  };

  const filteredAccounts = accounts.filter(a => a.type === tab);
  const totalPending = filteredAccounts.filter(a => a.status === 'pending').reduce((sum, a) => sum + a.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Contas a Receber e Pagar</h2>
          <p className="text-sm text-gray-500">Gestão de fluxo de caixa e compromissos financeiros</p>
        </div>
        <button 
          onClick={handleOpenCreateModal}
          className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          Nova Conta
        </button>
      </div>

      {/* Abas de Navegação */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setTab('receivable')}
          className={`py-3 px-6 font-semibold text-sm flex items-center gap-2 border-b-2 transition-colors ${tab === 'receivable' ? 'border-brand-600 text-brand-600 bg-brand-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <ArrowDownLeft className="w-4 h-4" /> Contas a Receber
        </button>
        <button
          onClick={() => setTab('payable')}
          className={`py-3 px-6 font-semibold text-sm flex items-center gap-2 border-b-2 transition-colors ${tab === 'payable' ? 'border-red-600 text-red-600 bg-red-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
        >
          <ArrowUpRight className="w-4 h-4" /> Contas a Pagar (Despesas)
        </button>
      </div>

      {/* Indicador de Total Pendente */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
        <div>
          <span className="text-xs text-gray-500 uppercase font-semibold">Total Pendente nesta categoria</span>
          <h3 className={`text-xl font-bold ${tab === 'receivable' ? 'text-brand-600' : 'text-red-600'}`}>{formatCurrency(totalPending)}</h3>
        </div>
        <DollarSign className={`w-8 h-8 ${tab === 'receivable' ? 'text-brand-200' : 'text-red-200'}`} />
      </div>

      {filteredAccounts.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 text-center text-gray-500">
          Nenhum registo encontrado nesta categoria.
        </div>
      ) : (
        <>
          {/* 1. TABELA PARA COMPUTADOR (Desktop) */}
          <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="p-4 font-semibold text-gray-600">Descrição / Fornecedor</th>
                  {tab === 'receivable' && <th className="p-4 font-semibold text-gray-600">Cliente</th>}
                  <th className="p-4 font-semibold text-gray-600">Data de Vencimento</th>
                  <th className="p-4 font-semibold text-gray-600">Valor</th>
                  <th className="p-4 font-semibold text-gray-600">Estado</th>
                  <th className="p-4 font-semibold text-gray-600 text-center">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredAccounts.map((acc) => (
                  <tr key={acc.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-gray-800">{acc.description}</td>
                    {tab === 'receivable' && <td className="p-4 text-gray-600">{acc.customerName || 'Consumidor Final'}</td>}
                    <td className="p-4 text-gray-600">{new Date(acc.dueDate).toLocaleDateString('pt-BR')}</td>
                    <td className="p-4 font-bold text-gray-800">{formatCurrency(acc.amount)}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${acc.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {acc.status === 'paid' ? 'Pago / Recebido' : 'Pendente'}
                      </span>
                    </td>
                    <td className="p-4 flex justify-center gap-2">
                      <button 
                        onClick={() => handleToggleStatus(acc.id, acc.status)}
                        className={`p-2 rounded-lg transition-colors ${acc.status === 'paid' ? 'text-amber-600 hover:bg-amber-50' : 'text-green-600 hover:bg-green-50'}`}
                        title={acc.status === 'paid' ? 'Marcar como Pendente' : 'Marcar como Pago'}
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenEditModal(acc)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar registo"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(acc.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Apagar registo"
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
            {filteredAccounts.map((acc) => (
              <div key={acc.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-800 text-base">{acc.description}</h3>
                    {tab === 'receivable' && (
                      <span className="text-xs text-gray-500 block">Cliente: <strong className="text-gray-700">{acc.customerName || 'Consumidor Final'}</strong></span>
                    )}
                  </div>
                  <span className="font-bold text-gray-900 text-base">{formatCurrency(acc.amount)}</span>
                </div>

                <div className="flex justify-between items-center text-xs text-gray-500 border-t border-gray-100 pt-2">
                  <span>Vencimento: <strong className="text-gray-700">{new Date(acc.dueDate).toLocaleDateString('pt-BR')}</strong></span>
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${acc.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {acc.status === 'paid' ? 'Pago / Recebido' : 'Pendente'}
                  </span>
                </div>

                <div className="flex justify-end gap-2 border-t border-gray-100 pt-2">
                  <button 
                    onClick={() => handleToggleStatus(acc.id, acc.status)}
                    className={`p-2 rounded-lg transition-colors ${acc.status === 'paid' ? 'text-amber-600 bg-amber-50 hover:bg-amber-100' : 'text-green-600 bg-green-50 hover:bg-green-100'}`}
                    title={acc.status === 'paid' ? 'Marcar como Pendente' : 'Marcar como Pago'}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleOpenEditModal(acc)}
                    className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    title="Editar registo"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(acc.id)}
                    className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    title="Apagar registo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Modal para Adicionar ou Editar Conta */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 space-y-4">
            <h3 className="text-lg font-bold text-gray-800">
              {editingAccount ? 'Editar Registo Financeiro' : (tab === 'receivable' ? 'Nova Conta a Receber' : 'Nova Despesa / Conta a Pagar')}
            </h3>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Descrição</label>
                <input 
                  type="text" 
                  required
                  placeholder={tab === 'receivable' ? 'Ex: Venda fiada, Banho' : 'Ex: Compra de ração, Aluguer'}
                  className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {tab === 'receivable' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Nome do Cliente (Opcional)</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Ana Clara"
                    className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Valor (R$)</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    required
                    placeholder="0,00"
                    className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Data de Vencimento</label>
                  <input 
                    type="date" 
                    required
                    className="w-full p-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-medium shadow-sm"
                >
                  {editingAccount ? 'Guardar Alterações' : 'Guardar Conta'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};