import { useState } from 'react';
import { Plus, ArrowUp, ArrowDown, ArrowLeftRight } from 'lucide-react';
import {
  useStockMovements,
  useCreateStockMovement,
} from '../../application/services/stockMovementService';
import { useProducts } from '../../application/services/productService';
import type { CreateStockMovementDto } from '../../infrastructure/api/stockMovementApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Modal from '../components/Modal';
import Badge from '../components/Badge';

function MovementForm({
  onSubmit,
  onCancel,
  isLoading,
}: {
  onSubmit: (data: CreateStockMovementDto) => void;
  onCancel: () => void;
  isLoading: boolean;
}) {
  const { data: products } = useProducts();
  const [form, setForm] = useState({
    productId: products?.[0]?.id ?? 0,
    type: 1 as 1 | 2,
    quantity: 1,
    reason: '',
  });
  const set = (field: string, value: string | number) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          ...form,
          productId: Number(form.productId),
          quantity: Number(form.quantity),
          type: Number(form.type) as 1 | 2,
        });
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Producto *</label>
        <select required value={form.productId} onChange={(e) => set('productId', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {products?.map((p) => (
            <option key={p.id} value={p.id}>{p.name} ({p.sku}) — Stock: {p.stock}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo *</label>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" onClick={() => set('type', 1)}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg border text-sm font-medium transition-colors ${form.type === 1 ? 'bg-green-50 border-green-500 text-green-700' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
            <ArrowUp size={16} /> Entrada
          </button>
          <button type="button" onClick={() => set('type', 2)}
            className={`flex items-center justify-center gap-2 py-2 rounded-lg border text-sm font-medium transition-colors ${form.type === 2 ? 'bg-red-50 border-red-500 text-red-700' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
            <ArrowDown size={16} /> Salida
          </button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad *</label>
        <input required type="number" min="1" value={form.quantity}
          onChange={(e) => set('quantity', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Motivo</label>
        <input value={form.reason} onChange={(e) => set('reason', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Ej: Compra a proveedor, venta, ajuste..." />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Cancelar
        </button>
        <button type="submit" disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
          {isLoading ? 'Registrando...' : 'Registrar'}
        </button>
      </div>
    </form>
  );
}

export default function MovementsPage() {
  const { data: movements, isLoading, isError } = useStockMovements();
  const createMutation = useCreateStockMovement();
  const [showCreate, setShowCreate] = useState(false);

  if (isLoading) return <div className="p-6"><LoadingSpinner /></div>;
  if (isError) return <div className="p-6"><ErrorMessage /></div>;

  return (
    <div>
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Movimientos de Stock</h2>
            <p className="text-sm text-gray-500 mt-0.5">{movements?.length ?? 0} movimientos registrados</p>
          </div>
          <button onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus size={16} />
            Registrar Movimiento
          </button>
        </div>
      </div>

      <div className="p-6">
        {movements?.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <ArrowLeftRight size={48} className="mx-auto mb-3 opacity-30" />
            <p>No hay movimientos registrados.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-left">
                  <th className="px-4 py-3 font-medium text-gray-600">#</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Producto</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Tipo</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Cantidad</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Motivo</th>
                  <th className="px-4 py-3 font-medium text-gray-600">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {movements?.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-gray-400">{m.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{m.productName}</p>
                      <p className="text-xs text-gray-400 font-mono">{m.productSKU}</p>
                    </td>
                    <td className="px-4 py-3">
                      {m.type === 1 ? (
                        <Badge variant="green">
                          <ArrowUp size={11} className="mr-1" /> Entrada
                        </Badge>
                      ) : (
                        <Badge variant="red">
                          <ArrowDown size={11} className="mr-1" /> Salida
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 font-semibold text-gray-900">{m.quantity}</td>
                    <td className="px-4 py-3 text-gray-500">{m.reason || '-'}</td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(m.createdAt).toLocaleString('es-MX', {
                        dateStyle: 'short',
                        timeStyle: 'short',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Registrar Movimiento">
        <MovementForm
          onSubmit={(data) =>
            createMutation.mutate(data, { onSuccess: () => setShowCreate(false) })
          }
          onCancel={() => setShowCreate(false)}
          isLoading={createMutation.isPending}
        />
      </Modal>
    </div>
  );
}
