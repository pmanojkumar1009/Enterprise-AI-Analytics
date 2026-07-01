import { useEffect, useState } from "react";
import { getSellerAnalysis } from "../../services/salesPerformanceService";
import { useFilters } from "../../context/FilterContext";

export default function SellerAnalysis() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const { state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getSellerAnalysis({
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
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-slate-800/50 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <div className="text-4xl mb-3">👤</div>
        <p className="font-medium">No seller data available</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700/50">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700 text-slate-400 text-sm">
            <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider">Seller ID</th>
            <th className="text-center py-4 px-4 text-xs font-semibold uppercase tracking-wider">Orders</th>
            <th className="text-center py-4 px-4 text-xs font-semibold uppercase tracking-wider">Customers</th>
            <th className="text-right py-4 px-4 text-xs font-semibold uppercase tracking-wider">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={`seller-${item.SellerID}-${index}`}
              className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors duration-200"
            >
              <td className="py-4 px-4 font-mono text-sm text-slate-300">
                {item.SellerID}
              </td>
              <td className="py-4 px-4 text-center text-slate-200">
                {Number(item.order_count).toLocaleString()}
              </td>
              <td className="py-4 px-4 text-center text-slate-200">
                {Number(item.customer_count).toLocaleString()}
              </td>
              <td className="py-4 px-4 text-right text-emerald-400 font-semibold">
                ${Number(item.total_revenue).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
