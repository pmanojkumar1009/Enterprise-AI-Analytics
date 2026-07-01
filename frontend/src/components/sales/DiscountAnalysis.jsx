import { useEffect, useState } from "react";
import { getDiscountAnalysis } from "../../services/salesPerformanceService";
import { useFilters } from "../../context/FilterContext";
import { formatCompact } from "../../utils/format";

export default function DiscountAnalysis() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const { state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getDiscountAnalysis({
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
      <div className="grid grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-slate-900 rounded-2xl p-6 h-32 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Total Discount</p>
        <h2 className="text-4xl font-bold mt-3">
          {formatCompact(data.total_discount || 0, true)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Avg Discount</p>
        <h2 className="text-4xl font-bold mt-3">
          ${Number(data.avg_discount || 0).toFixed(2)}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Discount %</p>
        <h2 className="text-4xl font-bold mt-3">
          {Number(data.discount_percentage || 0).toFixed(1)}%
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6">
        <p className="text-slate-400">Discounted Orders</p>
        <h2 className="text-4xl font-bold mt-3">
          {formatCompact(data.discounted_orders || 0, false)}
        </h2>
      </div>
    </div>
  );
}
