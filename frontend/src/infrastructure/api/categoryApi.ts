// Infrastructure layer: Category API repository

import api from './client';
import type { Category } from '../../domain/entities';

export interface CreateCategoryDto {
  name: string;
  description: string;
}

export interface UpdateCategoryDto {
  name: string;
  description: string;
}

export const categoryApi = {
  getAll: (): Promise<Category[]> =>
    api.get<Category[]>('/categories').then((r) => r.data),

  getById: (id: number): Promise<Category> =>
    api.get<Category>(`/categories/${id}`).then((r) => r.data),

  create: (dto: CreateCategoryDto): Promise<Category> =>
    api.post<Category>('/categories', dto).then((r) => r.data),

  update: (id: number, dto: UpdateCategoryDto): Promise<Category> =>
    api.put<Category>(`/categories/${id}`, dto).then((r) => r.data),

  remove: (id: number): Promise<void> =>
    api.delete(`/categories/${id}`).then(() => undefined),
};
