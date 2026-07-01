import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getCustomerGrowth } from "../../services/customerService";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function CustomerGrowthChart() {
  const [data, setData] = useState([]);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getCustomerGrowth({
          dataset,
          state,
          category,
          dateRange,
        });
        setData(result);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();
  }, [dataset, state, category, dateRange]);

  return (
    <div className="h-[380px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient
              id="customerGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#334155" />

          <XAxis
            dataKey="month"
            stroke="#94A3B8"
            interval={2}
          />

          <YAxis stroke="#94A3B8" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="customers"
            stroke="#3B82F6"
            fill="url(#customerGradient)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}