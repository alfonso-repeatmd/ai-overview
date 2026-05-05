// Application layer: Category use cases implemented as React Query hooks

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryApi, type CreateCategoryDto, type UpdateCategoryDto } from '../../infrastructure/api/categoryApi';
import toast from 'react-hot-toast';

export const CATEGORIES_KEY = 'categories';

export function useCategories() {
  return useQuery({
    queryKey: [CATEGORIES_KEY],
    queryFn: categoryApi.getAll,
  });
}

export function useCategory(id: number) {
  return useQuery({
    queryKey: [CATEGORIES_KEY, id],
    queryFn: () => categoryApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateCategoryDto) => categoryApi.create(dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CATEGORIES_KEY] });
      toast.success('Categoría creada exitosamente');
    },
    onError: () => toast.error('Error al crear la categoría'),
  });
}

export function useUpdateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateCategoryDto }) =>
      categoryApi.update(id, dto),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CATEGORIES_KEY] });
      toast.success('Categoría actualizada exitosamente');
    },
    onError: () => toast.error('Error al actualizar la categoría'),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => categoryApi.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [CATEGORIES_KEY] });
      toast.success('Categoría eliminada exitosamente');
    },
    onError: () => toast.error('Error al eliminar la categoría'),
  });
}
