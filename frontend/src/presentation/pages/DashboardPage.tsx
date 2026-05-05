import { Package, Tag, AlertTriangle, ArrowLeftRight } from 'lucide-react';
import { useDashboard } from '../../application/services/stockMovementService';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Badge from '../components/Badge';

export default function DashboardPage() {
  const { data, isLoading, isError } = useDashboard();

  if (isLoading) return <div className="p-6"><LoadingSpinner /></div>;
  if (isError) return <div className="p-6"><ErrorMessage message="No se pudo cargar el dashboard. Asegúrate de que el servidor esté corriendo." /></div>;

  return (
    <div>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-500 mt-0.5">Resumen del inventario</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Productos"
            value={data?.totalProducts ?? 0}
            icon={<Package size={22} />}
            colorClass="text-indigo-600"
          />
          <StatCard
            title="Categorías"
            value={data?.totalCategories ?? 0}
            icon={<Tag size={22} />}
            colorClass="text-blue-600"
          />
          <StatCard
            title="Stock Bajo"
            value={data?.lowStockProducts ?? 0}
            icon={<AlertTriangle size={22} />}
            colorClass={data?.lowStockProducts ? 'text-red-600' : 'text-green-600'}
            subtitle="Productos bajo mínimo"
          />
          <StatCard
            title="Movimientos Hoy"
            value={data?.totalMovementsToday ?? 0}
            icon={<ArrowLeftRight size={22} />}
            colorClass="text-purple-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Low Stock */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <AlertTriangle size={16} className="text-red-500" />
                Productos con Stock Bajo
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {data?.lowStockItems.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">
                  ✅ Todos los productos tienen stock suficiente
                </p>
              ) : (
                data?.lowStockItems.map((p) => (
                  <div key={p.id} className="px-5 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-500">{p.sku} · {p.categoryName}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="red">{p.stock} uds</Badge>
                      <p className="text-xs text-gray-400 mt-1">Mín: {p.minStock}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Movements */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                <ArrowLeftRight size={16} className="text-indigo-500" />
                Movimientos Recientes
              </h3>
            </div>
            <div className="divide-y divide-gray-50">
              {data?.recentMovements.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-8">Sin movimientos registrados</p>
              ) : (
                data?.recentMovements.map((m) => (
                  <div key={m.id} className="px-5 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{m.productName}</p>
                      <p className="text-xs text-gray-500">{m.reason || 'Sin motivo'}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={m.type === 1 ? 'green' : 'red'}>
                        {m.type === 1 ? '+' : '-'}{m.quantity}
                      </Badge>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(m.createdAt).toLocaleDateString('es-MX')}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
