import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

interface ProductPerformance {
  name: string;
  sales: number;
  revenue: number;
  growth: number;
}

interface ProductPerformanceChartProps {
  data: ProductPerformance[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <p className="font-semibold text-gray-900 dark:text-white mb-2">{label}</p>
        <p className="text-sm text-emerald-600">Ventas: {payload[0].value}</p>
        <p className="text-sm text-blue-600">Ingresos: ${payload[0].payload.revenue.toLocaleString()}</p>
        <p className={`text-sm ${payload[0].payload.growth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
          Crecimiento: {payload[0].payload.growth >= 0 ? '+' : ''}{payload[0].payload.growth}%
        </p>
      </div>
    );
  }
  return null;
};

const getBarColor = (growth: number) => {
  if (growth >= 20) return '#10b981';
  if (growth >= 0) return '#34d399';
  if (growth >= -10) return '#fbbf24';
  return '#f43f5e';
};

export default function ProductPerformanceChart({ data }: ProductPerformanceChartProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Rendimiento de Productos</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Ventas por producto y tasa de crecimiento</p>
      </div>
      
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="name" 
              stroke="#9ca3af"
              fontSize={12}
              tickLine={false}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="#9ca3af"
              fontSize={12}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="sales" name="Ventas" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.growth)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
