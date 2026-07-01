import { useEffect, useState } from "react";
import { getAIInsights } from "../../services/dashboardService";
import { Sparkles } from "lucide-react";
import { useFilters } from "../../context/FilterContext";

export default function AIInsights({ theme }) {
  const [insights, setInsights] = useState([]);
  const { dataset, state, category, dateRange } = useFilters();

  const isLight = theme === "light";

  useEffect(() => {
    async function loadInsights() {
      const data = await getAIInsights({
        dataset,
        state,
        category,
        dateRange,
      });
      setInsights(data);
    }

    loadInsights();
  }, [dataset, state, category, dateRange]);
  return (
    <div className="space-y-4">
      {insights.map((item, index) => (
        <div
          key={`insight-${index}`}
          className={`flex gap-3 items-start p-4 rounded-xl ${
            isLight
              ? "bg-slate-50 border border-slate-200/80"
              : "bg-slate-800"
          }`}
        >
          <Sparkles
            size={20}
            className={`${
              isLight ? "text-yellow-600" : "text-yellow-400"
            } mt-1`}
          />

          <p className={isLight ? "text-slate-800" : "text-slate-200"}>{item}</p>
        </div>
      ))}
    </div>
  );
}

