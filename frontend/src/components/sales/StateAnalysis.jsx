import { useEffect, useState } from "react";
import { getStateAnalysis } from "../../services/salesPerformanceService";
import { useFilters } from "../../context/FilterContext";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function StateAnalysis() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getStateAnalysis({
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
        <div className="text-4xl mb-3">🗺️</div>
        <p className="font-medium">No state data available</p>
      </div>
    );
  }

  return (
    <div className="h-[380px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data.slice(0, 10)}>
          <CartesianGrid stroke="#334155" />
          <XAxis
            dataKey="State"
            stroke="#94A3B8"
            fontSize={12}
            tick={{ fill: '#94A3B8' }}
          />
          <YAxis
            stroke="#94A3B8"
            fontSize={12}
            tick={{ fill: '#94A3B8' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#E2E8F0',
            }}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
          />
          <Bar dataKey="total_revenue" fill="#10B981" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
