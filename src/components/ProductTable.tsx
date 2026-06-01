import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  sales: number;
  revenue: number;
  stock: number;
  status: 'best-seller' | 'normal' | 'low-stock';
}

interface ProductTableProps {
  products: Product[];
}

export default function ProductTable({ products }: ProductTableProps) {
  const getStatusBadge = (status: Product['status']) => {
    switch (status) {
      case 'best-seller':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            <ArrowUpRight className="w-3 h-3" /> Más vendido
          </span>
        );
      case 'low-stock':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400">
            <ArrowDownRight className="w-3 h-3" /> Stock bajo
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
            Normal
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Rendimiento de Productos</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Lista completa de productos con métricas clave</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-900/50">
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Producto</th>
              <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Categoría</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Ventas</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Ingresos</th>
              <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Stock</th>
              <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600 dark:text-gray-400">Estado</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-900 dark:text-white">{product.name}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{product.category}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-medium text-gray-900 dark:text-white">{product.sales.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-medium text-gray-900 dark:text-white">${product.revenue.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`font-medium ${product.stock < 20 ? 'text-rose-600' : 'text-gray-900 dark:text-white'}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  {getStatusBadge(product.status)}
                </td>
                <td className="px-6 py-4">
                  <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <MoreHorizontal className="w-5 h-5 text-gray-400" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
