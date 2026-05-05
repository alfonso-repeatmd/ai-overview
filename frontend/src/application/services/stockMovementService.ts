// Application layer: Stock Movement use cases implemented as React Query hooks

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  stockMovementApi,
  dashboardApi,
  type CreateStockMovementDto,
} from '../../infrastructure/api/stockMovementApi';
import toast from 'react-hot-toast';
import { PRODUCTS_KEY } from './productService';

export const MOVEMENTS_KEY = 'stock-movements';
export const DASHBOARD_KEY = 'dashboard';

export function useStockMovements() {
  return useQuery({
    queryKey: [MOVEMENTS_KEY],
    queryFn: stockMovementApi.getAll,
  });
}

export function useStockMovementsByProduct(productId: number) {
  return useQuery({
    queryKey: [MOVEMENTS_KEY, productId],
    queryFn: () => stockMovementApi.getByProduct(productId),
    enabled: !!productId,
  });
}

export function useCreateStockMovement() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateStockMovementDto) => stockMovementApi.create(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [MOVEMENTS_KEY] });
      qc.invalidateQueries({ queryKey: [PRODUCTS_KEY] });
      qc.invalidateQueries({ queryKey: [DASHBOARD_KEY] });
      toast.success('Movimiento registrado exitosamente');
    },
    onError: (err: any) =>
      toast.error(err?.response?.data?.error ?? 'Error al registrar el movimiento'),
  });
}

export function useDashboard() {
  return useQuery({
    queryKey: [DASHBOARD_KEY],
    queryFn: dashboardApi.get,
  });
}
