import { useEffect, useState } from "react";
import { getRevenueKPIs } from "../../services/revenueService";
import { useFilters } from "../../context/FilterContext";
import { formatCompact } from "../../utils/format";

export default function RevenueKPIs() {
  const { dataset, state, category, dateRange } = useFilters();

  const [kpis, setKpis] = useState(null);

  useEffect(() => {
    async function loadKPIs() {
      const data = await getRevenueKPIs({
        dataset,
        state,
        category,
        dateRange,
      });
      setKpis(data);
    }

    loadKPIs();
  }, [dataset, state, category, dateRange]);
  if (!kpis) return null;

  return (
    <div className="grid grid-cols-4 gap-6">
      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Revenue</p>
        <h2 className="text-3xl font-bold">
          {formatCompact(kpis.total_revenue, true)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Orders</p>
        <h2 className="text-3xl font-bold">
          {formatCompact(kpis.total_orders, false)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Customers</p>
        <h2 className="text-3xl font-bold">
          {formatCompact(kpis.total_customers, false)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Average Order</p>
        <h2 className="text-3xl font-bold">
          {formatCompact(kpis.avg_order_value, true)}
        </h2>
      </div>
    </div>
  );
}
