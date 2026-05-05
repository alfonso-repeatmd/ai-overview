import { useState } from 'react';
import { Plus, Pencil, Trash2, Package, AlertTriangle } from 'lucide-react';
import {
  useProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
} from '../../application/services/productService';
import { useCategories } from '../../application/services/categoryService';
import type { Product } from '../../domain/entities';
import type { CreateProductDto, UpdateProductDto } from '../../infrastructure/api/productApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import Badge from '../components/Badge';

function ProductForm({
  initial,
  onSubmit,
  onCancel,
  isLoading,
  isEdit,
}: {
  initial?: Partial<Product>;
  onSubmit: (data: CreateProductDto | UpdateProductDto) => void;
  onCancel: () => void;
  isLoading: boolean;
  isEdit?: boolean;
}) {
  const { data: categories } = useCategories();
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    description: initial?.description ?? '',
    sku: initial?.sku ?? '',
    price: initial?.price ?? 0,
    stock: initial?.stock ?? 0,
    minStock: initial?.minStock ?? 0,
    categoryId: initial?.categoryId ?? (categories?.[0]?.id ?? 0),
  });

  const set = (field: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (isEdit) {
          const { stock: _stock, ...rest } = form;
          onSubmit({ ...rest, categoryId: Number(rest.categoryId), price: Number(rest.price), minStock: Number(rest.minStock) });
        } else {
          onSubmit({ ...form, categoryId: Number(form.categoryId), price: Number(form.price), stock: Number(form.stock), minStock: Number(form.minStock) });
        }
      }}
      className="space-y-3"
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
          <input required value={form.name} onChange={(e) => set('name', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Nombre del producto" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">SKU *</label>
          <input required value={form.sku} onChange={(e) => set('sku', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="SKU-001" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Categoría *</label>
          <select required value={form.categoryId} onChange={(e) => set('categoryId', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            {categories?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Precio *</label>
          <input required type="number" min="0" step="0.01" value={form.price}
            onChange={(e) => set('price', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        {!isEdit && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock inicial</label>
            <input type="number" min="0" value={form.stock}
              onChange={(e) => set('stock', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Stock mínimo</label>
          <input type="number" min="0" value={form.minStock}
            onChange={(e) => set('minStock', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
          <textarea value={form.description} onChange={(e) => set('description', e.target.value)}
            rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            placeholder="Descripción opcional" />
        </div>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Cancelar
        </button>
        <button type="submit" disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
          {isLoading ? 'Guardando...' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}

export default function ProductsPage() {
  const { data: products, isLoading, isError } = useProducts();
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const deleteMutation = useDeleteProduct();

  const [showCreate, setShowCreate] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteProduct, setDeleteProduct] = useState<Product | null>(null);

  if (isLoading) return <div className="p-6"><LoadingSpinner /></div>;
  if (isError) return <div className="p-6"><ErrorMessage /></div>;

  return (
    <div>
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Productos</h2>
            <p className="text-sm text-gray-500 mt-0.5">{products?.length ?? 0} productos registrados</p>
          </div>
          <button onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus size={16} />
            Nuevo Producto
          </button>
        </div>
      </div>

      <div className="p-6">
        {products?.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Package size={48} className="mx-auto mb-3 opacity-30" />
            <p>No hay productos registrados.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-left">
                  <th className="px-4 py-3 font-medium text-gray-600">Nombre</th>
                  <th className="px-4 py-3 font-medium text-gray-600">SKU</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Categoría</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Precio</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Stock</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Estado</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products?.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.description}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-600 font-mono">{p.sku}</td>
                    <td className="px-4 py-3 text-gray-600">{p.categoryName}</td>
                    <td className="px-4 py-3 text-gray-900 font-medium">
                      ${p.price.toFixed(2)}
                    </td>
                    <td className="px-4 py-3">
                      <span className={p.isLowStock ? 'text-red-600 font-semibold' : 'text-gray-900'}>
                        {p.stock}
                      </span>
                      <span className="text-gray-400 text-xs"> / mín {p.minStock}</span>
                    </td>
                    <td className="px-4 py-3">
                      {p.isLowStock ? (
                        <Badge variant="red">
                          <AlertTriangle size={11} className="mr-1" />
                          Stock bajo
                        </Badge>
                      ) : (
                        <Badge variant="green">OK</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => setEditProduct(p)}
                          className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => setDeleteProduct(p)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Nuevo Producto">
        <ProductForm
          onSubmit={(data) =>
            createMutation.mutate(data as CreateProductDto, { onSuccess: () => setShowCreate(false) })
          }
          onCancel={() => setShowCreate(false)}
          isLoading={createMutation.isPending}
        />
      </Modal>

      <Modal isOpen={!!editProduct} onClose={() => setEditProduct(null)} title="Editar Producto">
        {editProduct && (
          <ProductForm
            initial={editProduct}
            isEdit
            onSubmit={(data) =>
              updateMutation.mutate(
                { id: editProduct.id, dto: data as UpdateProductDto },
                { onSuccess: () => setEditProduct(null) }
              )
            }
            onCancel={() => setEditProduct(null)}
            isLoading={updateMutation.isPending}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteProduct}
        onClose={() => setDeleteProduct(null)}
        onConfirm={() =>
          deleteMutation.mutate(deleteProduct!.id, { onSuccess: () => setDeleteProduct(null) })
        }
        title="Eliminar Producto"
        message={`¿Estás seguro de que deseas eliminar "${deleteProduct?.name}"? Esta acción no se puede deshacer.`}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
