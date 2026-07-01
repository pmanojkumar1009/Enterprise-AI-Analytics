import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getCustomerKPIs } from "../../services/customerService";
import { formatCompact } from "../../utils/format";

export default function CustomerKPIs() {
  const [data, setData] = useState({});
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      const result = await getCustomerKPIs({
        dataset,
        state,
        category,
        dateRange,
      });
      setData(result);
    }
    loadData();
  }, [dataset, state, category, dateRange]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Total Customers</p>

        <h2 className="text-4xl font-bold mt-3">
          {formatCompact(data.total_customers || 0, false)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Total Orders</p>

        <h2 className="text-4xl font-bold mt-3">
          {formatCompact(data.total_orders || 0, false)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Avg Spend</p>

        <h2 className="text-4xl font-bold mt-3">
          {formatCompact(data.avg_customer_spend || 0, true)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Total Revenue</p>

        <h2 className="text-4xl font-bold mt-3">
          {formatCompact(data.total_revenue || 0, true)}
        </h2>
      </div>
    </div>
  );
}
