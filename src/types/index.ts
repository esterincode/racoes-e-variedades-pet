export type AnimalType = 'CACHORRO' | 'GATO' | 'PASSARO' | 'PEIXE' | 'ROEDOR' | 'OUTROS' | 'MULTIPLOS';
export type UnitMeasure = 'UN' | 'PCT' | 'KG' | 'G' | 'L' | 'ML' | 'SACO';
export type PaymentMethod = 'DINHEIRO' | 'PIX' | 'DEBITO' | 'CREDITO' | 'TRANSFERENCIA' | 'OUTROS';

export interface Product {
  id: string;
  code: string;
  barcode?: string;
  name: string;
  description?: string;
  categoryId: string;
  brandId?: string;
  animalType: AnimalType;
  supplierId?: string;
  unit: UnitMeasure;
  weight?: number;
  costPrice: number;
  salePrice: number;
  stock: number;
  minStock: number;
  maxStock?: number;
  location?: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  document?: string;
  totalSpent: number;
  active: boolean;
  createdAt: string;
}

export type MovementType = 'IN' | 'OUT' | 'ADJUST';
export type MovementOrigin = 'SALE' | 'PURCHASE' | 'MANUAL' | 'RETURN';

export interface StockMovement {
  id: string;
  productId: string;
  type: MovementType;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason?: string;
  origin: MovementOrigin;
  referenceId?: string;
  createdAt: string;
}

export interface SaleItem {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
  unitCost: number;
  subtotal: number;
}

export interface SalePayment {
  method: PaymentMethod;
  amount: number;
}

export interface Sale {
  id: string;
  saleNumber: number;
  date: string;
  customerId?: string;
  items: SaleItem[];
  subtotal: number;
  discount: number;
  total: number;
  payments: SalePayment[];
  amountReceived?: number;
  change?: number;
  status: 'COMPLETED' | 'CANCELLED';
  cancelReason?: string;
}

export type FinanceStatus = 'PENDING' | 'PAID' | 'CANCELLED';

export interface FinanceTransaction {
  id: string;
  type: 'REVENUE' | 'EXPENSE';
  description: string;
  categoryId: string;
  amount: number;
  dueDate: string;
  paymentDate?: string;
  paymentMethod?: PaymentMethod;
  status: FinanceStatus;
  referenceId?: string;
  createdAt: string;
}

export interface StoreSettings {
  id: string;
  storeName: string;
  phone: string;
  email: string;
  document: string;
  allowNegativeStock: boolean;
}