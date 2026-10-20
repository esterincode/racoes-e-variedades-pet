import type { Product } from '../types';
import { supabase } from '../lib/supabase';

export const ProductService = {
  // Buscar todos os produtos do Supabase
  getAll: async (): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('Erro ao buscar produtos:', error);
      return [];
    }

    // Mapeia os dados do Supabase (snake_case) para o formato do nosso frontend (camelCase)
    return (data || []).map((item: any) => ({
      id: item.id,
      code: item.code,
      name: item.name,
      animalType: item.animal_type,
      unit: item.unit,
      costPrice: Number(item.cost_price),
      salePrice: Number(item.sale_price),
      stock: item.stock,
      minStock: item.min_stock,
      active: item.active
    }));
  },

  // Criar um novo produto no Supabase
  create: async (productData: Omit<Product, 'id'>): Promise<void> => {
    const { error } = await supabase.from('products').insert([{
      code: productData.code,
      name: productData.name,
      animal_type: productData.animalType,
      unit: productData.unit,
      cost_price: productData.costPrice,
      sale_price: productData.salePrice,
      stock: productData.stock,
      min_stock: productData.minStock,
      active: productData.active
    }]);

    if (error) {
      console.error('Erro ao criar produto:', error);
      alert('Erro ao guardar o produto na nuvem.');
    } else {
      // Dispara o evento para atualizar o Dashboard e outras abas instantaneamente
      window.dispatchEvent(new Event('storage'));
    }
  },

  // Atualizar um produto existente
  update: async (id: string, productData: Partial<Product>): Promise<void> => {
    const updatePayload: any = {};
    if (productData.code !== undefined) updatePayload.code = productData.code;
    if (productData.name !== undefined) updatePayload.name = productData.name;
    if (productData.animalType !== undefined) updatePayload.animal_type = productData.animalType;
    if (productData.unit !== undefined) updatePayload.unit = productData.unit;
    if (productData.costPrice !== undefined) updatePayload.cost_price = productData.costPrice;
    if (productData.salePrice !== undefined) updatePayload.sale_price = productData.salePrice;
    if (productData.stock !== undefined) updatePayload.stock = productData.stock;
    if (productData.minStock !== undefined) updatePayload.min_stock = productData.minStock;
    if (productData.active !== undefined) updatePayload.active = productData.active;

    const { error } = await supabase
      .from('products')
      .update(updatePayload)
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar produto:', error);
    } else {
      // Dispara o evento para atualizar o Dashboard instantaneamente
      window.dispatchEvent(new Event('storage'));
    }
  },

  // Apagar um produto
  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Erro ao apagar produto:', error);
    } else {
      // Dispara o evento para atualizar o Dashboard instantaneamente
      window.dispatchEvent(new Event('storage'));
    }
  }
};