import type { Customer } from '../types';
import { supabase } from '../lib/supabase';

export const CustomerService = {
  // Buscar todos os clientes do Supabase
  getAll: async (): Promise<Customer[]> => {
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Erro ao buscar clientes:', error);
      return [];
    }

    // Mapeia os dados da base de dados para o formato do frontend
    return (data || []).map((item: any) => ({
      id: item.id,
      name: item.name,
      phone: item.phone,
      email: item.email || '',
      document: item.document || '',
      totalSpent: Number(item.total_spent || 0),
      createdAt: item.created_at
    }));
  },

  // Criar um novo cliente no Supabase
  create: async (customerData: Omit<Customer, 'id' | 'totalSpent' | 'createdAt'>): Promise<void> => {
    const { error } = await supabase.from('customers').insert([{
      name: customerData.name,
      phone: customerData.phone,
      email: customerData.email || null,
      document: customerData.document || null,
      total_spent: 0,
      active: customerData.active ?? true
    }]);

    if (error) {
      console.error('Erro ao criar cliente:', error);
      alert('Erro ao guardar o cliente na nuvem.');
    }
  },

  // Apagar um cliente
  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('customers')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao apagar cliente:', error);
    }
  }
  
};

    // Atualizar um cliente existente
  update: async (id: string, customerData: Partial<Customer>): Promise<void> => {
    const { error } = await supabase
      .from('customers')
      .update({
        name: customerData.name,
        phone: customerData.phone,
        email: customerData.email || null,
        document: customerData.document || null
      })
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar cliente:', error);
    }
  };
