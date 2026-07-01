import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getCustomersByState } from "../../services/customerService";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function CustomerStateChart() {
  const [data, setData] = useState([]);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getCustomersByState({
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
        <BarChart data={data}>
          <CartesianGrid stroke="#334155" />

          <XAxis
            dataKey="customer_state"
            stroke="#94A3B8"
          />

          <YAxis stroke="#94A3B8" />

          <Tooltip />

          <Bar
            dataKey="customers"
            fill="#2563EB"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}