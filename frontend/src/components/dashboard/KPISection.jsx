import { useEffect, useState } from "react";
import { getDashboardKPIs } from "../../services/dashboardService";
import KpiCard from "../ui/KpiCard";
import SkeletonCard from "../ui/SkeletonCard";
import { useFilters } from "../../context/FilterContext";
import { formatCompact } from "../../utils/format";

export default function KPISection() {
  const [kpis, setKpis] = useState(null);
  const { dataset, state, category, dateRange } = useFilters();
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadKPIs() {
      try {
        const data = await getDashboardKPIs({
          dataset,
          state,
          category,
          dateRange,
        });
        setKpis(data);
      } catch (error) {
        console.error(error);
        setError("Unable to load dashboard data.");
      }
    }

    loadKPIs();
  }, [dataset, state, category, dateRange]);
  // Error UI
  if (error) {
    return (
      <div className="bg-red-500/10 border border-red-500 rounded-xl p-6 text-red-400">
        ⚠ {error}
      </div>
    );
  }

  // Loading Skeleton
  if (!kpis) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  // Actual KPI Cards
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <KpiCard
        title="Revenue"
        value={formatCompact(kpis.revenue, true)}
        icon="💰"
        change="+12.6%"
        subtitle="Live from PostgreSQL"
      />

      <KpiCard
        title="Orders"
        value={formatCompact(kpis.orders, false)}
        icon="📦"
        change="+8.1%"
        subtitle="Live from PostgreSQL"
      />

      <KpiCard
        title="Customers"
        value={formatCompact(kpis.customers, false)}
        icon="👥"
        change="+6.3%"
        subtitle="Live from PostgreSQL"
      />

      <KpiCard
        title="Average Payment"
        value={formatCompact(kpis.average_payment, true)}
        icon="💳"
        change="+3.4%"
        subtitle="Live from PostgreSQL"
      />
    </div>
  );
}
