import { supabase } from '../lib/supabase';

export interface FinancialAccount {
  id: string;
  type: 'receivable' | 'payable';
  description: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'paid';
  customerName?: string;
}

export const FinancialService = {
  getAll: async (): Promise<FinancialAccount[]> => {
    const { data, error } = await supabase
      .from('financial_accounts')
      .select('*')
      .order('due_date', { ascending: true });

    if (error) {
      console.error('Erro ao buscar contas:', error);
      return [];
    }

    return (data || []).map((item: any) => ({
      id: item.id,
      type: item.type,
      description: item.description,
      amount: Number(item.amount),
      dueDate: item.due_date,
      status: item.status,
      customerName: item.customer_name
    }));
  },

  create: async (account: Omit<FinancialAccount, 'id'>): Promise<void> => {
    const { error } = await supabase.from('financial_accounts').insert([{
      type: account.type,
      description: account.description,
      amount: account.amount,
      due_date: account.dueDate,
      status: account.status || 'pending',
      customer_name: account.customerName || null
    }]);

    if (error) {
      console.error('Erro ao criar conta:', error);
      alert('Erro ao guardar no Supabase: ' + error.message);
    }
  },

  update: async (id: string, account: Partial<FinancialAccount>): Promise<void> => {
    const { error } = await supabase
      .from('financial_accounts')
      .update({
        type: account.type,
        description: account.description,
        amount: account.amount,
        due_date: account.dueDate,
        status: account.status,
        customer_name: account.customerName || null
      })
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar conta:', error);
      alert('Erro ao atualizar no Supabase: ' + error.message);
    }
  },

  updateStatus: async (id: string, status: 'pending' | 'paid'): Promise<void> => {
    const { error } = await supabase
      .from('financial_accounts')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar estado:', error);
    }
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('financial_accounts')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao apagar conta:', error);
    }
  }
};