import { useEffect, useState } from "react";
import { getOrderStatusAnalysis } from "../../services/salesPerformanceService";
import { useFilters } from "../../context/FilterContext";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

export default function OrderStatusAnalysis() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getOrderStatusAnalysis({
          state,
          category,
          dateRange,
        });
        setData(result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [state, category, dateRange]);

  if (loading) {
    return (
      <div className="h-[380px] flex items-center justify-center">
        <div className="w-full h-full bg-slate-800/30 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="h-[380px] flex flex-col items-center justify-center text-slate-400">
        <div className="text-4xl mb-3">📊</div>
        <p className="font-medium">No order status data available</p>
      </div>
    );
  }

  return (
    <div className="h-[380px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="order_count"
            nameKey="OrderStatus"
            cx="50%"
            cy="50%"
            outerRadius={120}
            fill="#6366F1"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#E2E8F0',
            }}
            formatter={(value, name) => [value, 'Orders']}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => (
              <span style={{ color: '#E2E8F0', fontSize: '13px' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
