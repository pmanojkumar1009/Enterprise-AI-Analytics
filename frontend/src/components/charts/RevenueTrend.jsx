import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getRevenueTrend } from "../../services/revenueService";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

export default function RevenueTrend({ height = 380 }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadChart() {
      setLoading(true);
      try {
        const result = await getRevenueTrend({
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

    loadChart();
  }, [dataset, state, category, dateRange]);

  if (loading) {
    return (
      <div style={{ height: `${height}px` }} className="w-full flex items-center justify-center">
        <div className="w-full h-full bg-slate-800/30 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div style={{ height: `${height}px` }} className="flex flex-col items-center justify-center text-slate-400">
        <div className="text-4xl mb-3">📈</div>
        <p className="font-medium">No revenue data available</p>
      </div>
    );
  }

  return (
    <div style={{ height: `${height}px` }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.5} />
          <XAxis 
            dataKey="month" 
            stroke="#94A3B8" 
            fontSize={11}
            tick={{ fill: '#94A3B8' }}
            axisLine={{ stroke: '#334155' }}
          />
          <YAxis
            stroke="#94A3B8"
            fontSize={11}
            tick={{ fill: '#94A3B8' }}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            axisLine={{ stroke: '#334155' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1E293B',
              border: '1px solid #334155',
              borderRadius: '12px',
              color: '#E2E8F0',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
            }}
            formatter={(value, name, props) => {
              if (name === "Revenue" && value !== null) {
                return [`$${value.toLocaleString()}`, 'Historical Revenue'];
              }
              if (name === "Forecast" && value !== null) {
                const row = props.payload;
                const lower = row.forecastLower ? `$${row.forecastLower.toLocaleString()}` : 'N/A';
                const upper = row.forecastUpper ? `$${row.forecastUpper.toLocaleString()}` : 'N/A';
                if (row.isForecast) {
                  return [
                    `$${value.toLocaleString()}`,
                    `AI Forecasted (95% CI: ${lower} - ${upper})`
                  ];
                }
                return null;
              }
              return null;
            }}
          />
          <Legend 
            verticalAlign="top" 
            height={36} 
            iconType="circle"
            wrapperStyle={{ fontSize: '12px', color: '#94A3B8' }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#6366F1"
            fill="url(#colorRevenue)"
            strokeWidth={2.5}
            dot={{ fill: '#6366F1', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5, stroke: '#6366F1', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="forecast"
            name="Forecast"
            stroke="#8B5CF6"
            fill="none"
            strokeWidth={2.5}
            strokeDasharray="6 4"
            dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5, stroke: '#8B5CF6', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="forecastUpper"
            name="Upper Limit"
            stroke="#A78BFA"
            fill="none"
            strokeWidth={1}
            strokeDasharray="3 3"
            dot={false}
            activeDot={false}
            legendType="none"
          />
          <Area
            type="monotone"
            dataKey="forecastLower"
            name="Lower Limit"
            stroke="#A78BFA"
            fill="none"
            strokeWidth={1}
            strokeDasharray="3 3"
            dot={false}
            activeDot={false}
            legendType="none"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

