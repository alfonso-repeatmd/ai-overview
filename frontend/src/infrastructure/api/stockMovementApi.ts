// Infrastructure layer: Stock Movement API repository

import api from './client';
import type { StockMovement, Dashboard, MovementType } from '../../domain/entities';

export interface CreateStockMovementDto {
  productId: number;
  type: MovementType;
  quantity: number;
  reason: string;
}

export const stockMovementApi = {
  getAll: (): Promise<StockMovement[]> =>
    api.get<StockMovement[]>('/stockmovements').then((r) => r.data),

  getByProduct: (productId: number): Promise<StockMovement[]> =>
    api.get<StockMovement[]>(`/stockmovements/product/${productId}`).then((r) => r.data),

  create: (dto: CreateStockMovementDto): Promise<StockMovement> =>
    api.post<StockMovement>('/stockmovements', dto).then((r) => r.data),
};

export const dashboardApi = {
  get: (): Promise<Dashboard> =>
    api.get<Dashboard>('/dashboard').then((r) => r.data),
};
