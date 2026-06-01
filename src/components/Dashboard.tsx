import RevenueChart from './RevenueChart';
import ProductPerformanceChart from './ProductPerformanceChart';
import KPICards from './KPICards';
import ProductTable from './ProductTable';
import { Calendar } from 'lucide-react';

// Sample data - replace with actual data from Excel
const revenueData = [
  { month: 'Ene', revenue: 45000, expenses: 28000, profit: 17000 },
  { month: 'Feb', revenue: 52000, expenses: 31000, profit: 21000 },
  { month: 'Mar', revenue: 48000, expenses: 29000, profit: 19000 },
  { month: 'Abr', revenue: 61000, expenses: 35000, profit: 26000 },
  { month: 'May', revenue: 55000, expenses: 32000, profit: 23000 },
  { month: 'Jun', revenue: 67000, expenses: 38000, profit: 29000 },
];

const productPerformanceData = [
  { name: 'Camiseta Básica', sales: 1250, revenue: 37500, growth: 25 },
  { name: 'Jeans Slim', sales: 890, revenue: 44500, growth: 18 },
  { name: 'Zapatillas Sport', sales: 720, revenue: 50400, growth: 32 },
  { name: 'Chaqueta de Cuero', sales: 340, revenue: 47600, growth: -5 },
  { name: 'Vestido Summer', sales: 560, revenue: 33600, growth: 12 },
  { name: 'Sudadera Hoodie', sales: 680, revenue: 27200, growth: 8 },
];

const kpiMetrics = [
  { title: 'Ingresos Totales', value: '$328,000', change: 12.5, icon: 'revenue' as const },
  { title: 'Ventas Totales', value: '4,440', change: 8.2, icon: 'sales' as const },
  { title: 'Clientes Nuevos', value: '1,247', change: 15.3, icon: 'customers' as const },
  { title: 'Productos', value: '156', change: -2.1, icon: 'products' as const },
];

const productList = [
  { id: 1, name: 'Camiseta Básica', category: 'Ropa', sales: 1250, revenue: 37500, stock: 145, status: 'best-seller' as const },
  { id: 2, name: 'Jeans Slim', category: 'Pantalones', sales: 890, revenue: 44500, stock: 78, status: 'normal' as const },
  { id: 3, name: 'Zapatillas Sport', category: 'Calzado', sales: 720, revenue: 50400, stock: 52, status: 'best-seller' as const },
  { id: 4, name: 'Chaqueta de Cuero', category: 'Abrigos', sales: 340, revenue: 47600, stock: 12, status: 'low-stock' as const },
  { id: 5, name: 'Vestido Summer', category: 'Vestidos', sales: 560, revenue: 33600, stock: 89, status: 'normal' as const },
  { id: 6, name: 'Sudadera Hoodie', category: 'Ropa', sales: 680, revenue: 27200, stock: 156, status: 'normal' as const },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Panel de Ventas</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Resumen de rendimiento de tu tienda</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-300">Ene - Jun 2026</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="mb-8">
          <KPICards metrics={kpiMetrics} />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <RevenueChart data={revenueData} />
          <ProductPerformanceChart data={productPerformanceData} />
        </div>

        {/* Product Table */}
        <ProductTable products={productList} />
      </main>
    </div>
  );
}
