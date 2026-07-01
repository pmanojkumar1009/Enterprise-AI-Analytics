import { useEffect, useState } from "react";
import { getSalesPerformanceInsights } from "../../services/salesPerformanceService";
import { useFilters } from "../../context/FilterContext";

export default function SalesPerformanceInsights() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const { state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getSalesPerformanceInsights({
          state,
          category,
          dateRange,
        });
        setInsights(result);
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
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-slate-800/50 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (insights.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <div className="text-4xl mb-3">💡</div>
        <p className="font-medium">No insights available</p>
      </div>
    );
  }

  const getIcon = (type) => {
    switch (type) {
      case 'revenue':
        return '💰';
      case 'order_value':
        return '📦';
      case 'state':
        return '🗺️';
      case 'brand':
        return '🏷️';
      case 'discount':
        return '🏷️';
      default:
        return '📊';
    }
  };

  return (
    <div className="space-y-4">
      {insights.map((insight, index) => (
        <div
          key={index}
          className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-slate-700 transition-colors"
        >
          <div className="flex items-start gap-4">
            <div className="text-3xl">{getIcon(insight.type)}</div>
            <div className="flex-1">
              <h3 className="text-slate-400 text-sm font-medium mb-1">
                {insight.title}
              </h3>
              <p className="text-2xl font-bold text-white mb-2">
                {insight.value}
              </p>
              <p className="text-slate-400 text-sm">
                {insight.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
