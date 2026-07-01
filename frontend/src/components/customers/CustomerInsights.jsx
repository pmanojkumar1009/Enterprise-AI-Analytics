import { useEffect, useState } from "react";
import { getCustomerKPIs } from "../../services/customerService";
import { useFilters } from "../../context/FilterContext";

export default function CustomerInsights() {
  const [kpi, setKpi] = useState({});
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadInsights() {
      try {
        const data = await getCustomerKPIs({
          dataset,
          state,
          category,
          dateRange,
        });
        setKpi(data);
      } catch (err) {
        console.error(err);
      }
    }
    loadInsights();
  }, [dataset, state, category, dateRange]);

  return (
    <div className="space-y-4">

      <div className="bg-blue-500/10 border border-blue-500 rounded-xl p-5">
        <h3 className="font-bold text-blue-400">
          📈 Customer Growth
        </h3>

        <p className="mt-2 text-slate-300">
          The platform currently has{" "}
          <span className="font-bold text-white">
            {Number(kpi.total_customers || 0).toLocaleString()}
          </span>{" "}
          unique customers.
        </p>
      </div>

      <div className="bg-green-500/10 border border-green-500 rounded-xl p-5">
        <h3 className="font-bold text-green-400">
          💰 Customer Spending
        </h3>

        <p className="mt-2 text-slate-300">
          Average customer spending is{" "}
          <span className="font-bold text-white">
            ${Number(kpi.avg_customer_spend || 0).toLocaleString()}
          </span>
          .
        </p>
      </div>

      <div className="bg-purple-500/10 border border-purple-500 rounded-xl p-5">
        <h3 className="font-bold text-purple-400">
          🚀 Business Insight
        </h3>

        <p className="mt-2 text-slate-300">
          Increasing repeat customers can significantly improve long-term
          revenue and customer lifetime value.
        </p>
      </div>

    </div>
  );
}