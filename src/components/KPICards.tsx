import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, Package } from 'lucide-react';

interface KPIMetric {
  title: string;
  value: string;
  change: number;
  icon: 'revenue' | 'sales' | 'customers' | 'products';
}

interface KPICardsProps {
  metrics: KPIMetric[];
}

const iconMap = {
  revenue: DollarSign,
  sales: ShoppingCart,
  customers: Users,
  products: Package
};

export default function KPICards({ metrics }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = iconMap[metric.icon];
        const isPositive = metric.change >= 0;
        
        return (
          <div 
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium ${
                isPositive 
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
                  : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'
              }`}>
                {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{metric.title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{metric.value}</p>
          </div>
        );
      })}
    </div>
  );
}
