import { supabase } from '../lib/supabase';
import type { Product } from '../types';

export interface CartItem {
  product: Product;
  quantity: number;
}

export const SalesService = {
  // Registar uma venda, gravar os itens e dar baixa no stock automaticamente
  completeSale: async (cartItems: CartItem[], customerId: string | null, paymentMethod: string): Promise<boolean> => {
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.salePrice * item.quantity), 0);

    // 1. Inserir a venda principal
    const { data: saleData, error: saleError } = await supabase
      .from('sales')
      .insert([{
        customer_id: customerId || null,
        total_amount: totalAmount,
        payment_method: paymentMethod
      }])
      .select()
      .single();

    if (saleError || !saleData) {
      console.error('Erro ao registar venda:', saleError);
      alert('Erro ao finalizar a venda na nuvem.');
      return false;
    }

    const saleId = saleData.id;

    // 2. Inserir os itens da venda e atualizar o stock de cada produto
    for (const item of cartItems) {
      // Inserir item na tabela sale_items
      await supabase.from('sale_items').insert([{
        sale_id: saleId,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.salePrice
      }]);

      // Calcular o novo stock
      const newStock = Math.max(0, item.product.stock - item.quantity);

      // Atualizar o stock na tabela products
      await supabase
        .from('products')
        .update({ stock: newStock })
        .eq('id', item.product.id);
    }

    return true;
  }
};