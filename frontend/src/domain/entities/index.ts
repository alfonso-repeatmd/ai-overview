// Domain layer: core business entities and types

export interface Category {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  stock: number;
  minStock: number;
  categoryId: number;
  categoryName: string;
  isLowStock: boolean;
  createdAt: string;
  updatedAt: string;
}

export type MovementType = 1 | 2; // 1 = Entry, 2 = Exit

export interface StockMovement {
  id: number;
  productId: number;
  productName: string;
  productSKU: string;
  type: MovementType;
  typeName: string;
  quantity: number;
  reason: string;
  createdAt: string;
}

export interface Dashboard {
  totalProducts: number;
  totalCategories: number;
  lowStockProducts: number;
  totalMovementsToday: number;
  lowStockItems: Product[];
  recentMovements: StockMovement[];
}
