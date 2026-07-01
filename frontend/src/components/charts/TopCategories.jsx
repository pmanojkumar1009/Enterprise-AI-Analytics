import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getRevenueByCategory } from "../../services/revenueService";
import { getTopCategories } from "../../services/productService";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const CATEGORY_LABELS = {};

export default function TopCategories() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getTopCategories({
          dataset,
          state,
          category,
          dateRange,
        });
        setData(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [dataset, state, category, dateRange]);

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
        <div className="text-4xl mb-3">📦</div>
        <p className="font-medium">No category data available</p>
      </div>
    );
  }

  return (
    <div className="h-[380px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            left: 40,
            right: 20,
            top: 10,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.5} />
          <XAxis 
            type="number" 
            stroke="#94A3B8"
            fontSize={12}
            tick={{ fill: '#94A3B8' }}
            axisLine={{ stroke: '#334155' }}
          />
          <YAxis
            type="category"
            dataKey="category"
            width={170}
            stroke="#94A3B8"
            fontSize={12}
            tick={{ fill: '#94A3B8' }}
            tickFormatter={(value) =>
              CATEGORY_LABELS[value] ||
              String(value)
                .replace(/_/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase())
            }
            axisLine={{ stroke: '#334155' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#E2E8F0',
            }}
            formatter={(value) => [value.toLocaleString(), 'Orders']}
          />
          <Bar 
            dataKey="total_orders" 
            fill="#6366F1" 
            radius={[0, 6, 6, 0]} 
            animationDuration={800}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
