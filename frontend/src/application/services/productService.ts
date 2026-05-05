// Application layer: Product use cases implemented as React Query hooks

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productApi, type CreateProductDto, type UpdateProductDto } from '../../infrastructure/api/productApi';
import toast from 'react-hot-toast';

export const PRODUCTS_KEY = 'products';

export function useProducts() {
  return useQuery({
    queryKey: [PRODUCTS_KEY],
    queryFn: productApi.getAll,
  });
}

export function useProduct(id: number) {
  return useQuery({
    queryKey: [PRODUCTS_KEY, id],
    queryFn: () => productApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateProductDto) => productApi.create(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [PRODUCTS_KEY] });
      toast.success('Producto creado exitosamente');
    },
    onError: (err: any) =>
      toast.error(err?.response?.data?.error ?? 'Error al crear el producto'),
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateProductDto }) =>
      productApi.update(id, dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [PRODUCTS_KEY] });
      toast.success('Producto actualizado exitosamente');
    },
    onError: (err: any) =>
      toast.error(err?.response?.data?.error ?? 'Error al actualizar el producto'),
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => productApi.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [PRODUCTS_KEY] });
      toast.success('Producto eliminado exitosamente');
    },
    onError: () => toast.error('Error al eliminar el producto'),
  });
}
