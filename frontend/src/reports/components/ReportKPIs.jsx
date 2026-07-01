import { DollarSign, Package, Users, CreditCard, TrendingUp } from "lucide-react";
import { formatCompact } from "../../utils/format";

export default function ReportKPIs({ kpis }) {
  if (!kpis) {
    return (
      <div className="grid grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 bg-slate-100 rounded-2xl animate-pulse border border-slate-200" />
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Gross Revenue",
      value: formatCompact(kpis.revenue, true),
      description: "Aggregated sales revenue",
      icon: DollarSign,
      iconBg: "bg-blue-50 text-blue-600 border-blue-200",
      accent: "from-blue-600 to-indigo-600",
    },
    {
      title: "Total Orders",
      value: formatCompact(kpis.orders, false),
      description: "Processed transactions log",
      icon: Package,
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200",
      accent: "from-emerald-600 to-teal-600",
    },
    {
      title: "Active Cohort",
      value: formatCompact(kpis.customers, false),
      description: "Unique purchasing accounts",
      icon: Users,
      iconBg: "bg-indigo-50 text-indigo-600 border-indigo-200",
      accent: "from-indigo-600 to-purple-600",
    },
    {
      title: "Average Ticket Value",
      value: formatCompact(kpis.average_payment, true),
      description: "Average customer spend",
      icon: CreditCard,
      iconBg: "bg-amber-50 text-amber-600 border-amber-200",
      accent: "from-amber-600 to-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-all duration-200"
          >
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.accent}`} />
            
            <div className="flex justify-between items-center mb-3 mt-1">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${card.iconBg}`}>
                <Icon size={16} />
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
                {card.value}
              </h2>
              <p className="text-slate-400 text-[10px] font-semibold mt-2 leading-none font-sans">
                {card.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}