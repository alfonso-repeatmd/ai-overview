// Infrastructure layer: Product API repository

import api from './client';
import type { Product } from '../../domain/entities';

export interface CreateProductDto {
  name: string;
  description: string;
  sku: string;
  price: number;
  stock: number;
  minStock: number;
  categoryId: number;
}

export interface UpdateProductDto {
  name: string;
  description: string;
  sku: string;
  price: number;
  minStock: number;
  categoryId: number;
}

export const productApi = {
  getAll: (): Promise<Product[]> =>
    api.get<Product[]>('/products').then((r) => r.data),

  getById: (id: number): Promise<Product> =>
    api.get<Product>(`/products/${id}`).then((r) => r.data),

  create: (dto: CreateProductDto): Promise<Product> =>
    api.post<Product>('/products', dto).then((r) => r.data),

  update: (id: number, dto: UpdateProductDto): Promise<Product> =>
    api.put<Product>(`/products/${id}`, dto).then((r) => r.data),

  remove: (id: number): Promise<void> =>
    api.delete(`/products/${id}`).then(() => undefined),
};
