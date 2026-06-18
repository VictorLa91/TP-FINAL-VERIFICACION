import { Product } from './product.model';

export type SaleStatus = 'PENDIENTE' | 'PAGADA' | 'FINALIZADA' | 'CANCELADA';

export interface SaleItem {
  id?: number;
  product: Product;
  quantity: number;
  unitPrice?: number;
}

export interface Sale {
  id?: number;
  saleDate?: string;
  status: SaleStatus;
  items: SaleItem[];
  totalAmount: number;
}

/** Payload mínimo para POST /sales (el backend resuelve precio y totales). */
export interface SaleCreatePayload {
  items: Array<{
    product: { id: number };
    quantity: number;
  }>;
}
