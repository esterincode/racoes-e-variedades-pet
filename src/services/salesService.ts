import { supabase } from '../lib/supabase';
import type { Product } from '../types';

export interface CartItem {
  product: Product;
  quantity: number;
}

export const SalesService = {
  completeSale: async (cartItems: CartItem[], customerId: string | null, paymentMethod: string): Promise<boolean> => {
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.salePrice * item.quantity), 0);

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

    for (const item of cartItems) {
      await supabase.from('sale_items').insert([{
        sale_id: saleId,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.salePrice
      }]);

      const newStock = Math.max(0, item.product.stock - item.quantity);

      await supabase
        .from('products')
        .update({ stock: newStock })
        .eq('id', item.product.id);
    }

    return true;
  }
};