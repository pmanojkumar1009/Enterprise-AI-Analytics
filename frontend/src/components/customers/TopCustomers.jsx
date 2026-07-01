import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getTopCustomers } from "../../services/customerService";

export default function TopCustomers({ theme }) {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dataset, state, category, dateRange } = useFilters();

  const isLight = theme === "light";

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getTopCustomers({
          dataset,
          state,
          category,
          dateRange,
        });
        setCustomers(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [dataset, state, category, dateRange]);

  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`h-16 rounded-lg animate-pulse ${isLight ? 'bg-slate-100' : 'bg-slate-800/50'}`} />
        ))}
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <div className="text-4xl mb-3">👥</div>
        <p className="font-medium">No customers found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto rounded-xl border ${isLight ? 'border-slate-200 bg-white' : 'border-slate-700/50'}`}>
      <table className="w-full">
        <thead>
          <tr className={`border-b ${isLight ? 'bg-slate-100/80 border-slate-200' : 'bg-slate-800/50 border-slate-700'}`}>
            <th className={`text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Customer
            </th>
            <th className={`text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              City
            </th>
            <th className={`text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              State
            </th>
            <th className={`text-right py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Orders
            </th>
            <th className={`text-right py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Total Spent
            </th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, index) => (
            <tr
              key={customer.customer_unique_id}
              className={`border-b transition-colors duration-200 ${
                isLight 
                  ? 'border-slate-100 hover:bg-slate-50 text-slate-700' 
                  : 'border-slate-700/50 hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <td className="py-4 px-4">
                <span className="font-mono text-sm">
                  {customer.customer_unique_id.slice(0, 8)}...
                </span>
              </td>
              <td className="py-4 px-4 capitalize">
                <span className={isLight ? 'text-slate-700 font-medium' : 'text-slate-200'}>
                  {customer.customer_city}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className={isLight ? 'text-slate-700 font-medium' : 'text-slate-200'}>
                  {customer.customer_state}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className={`font-medium ${isLight ? 'text-slate-800 font-bold' : 'text-slate-200'}`}>
                  {customer.total_orders}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className={`font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                  ${customer.total_spent.toLocaleString()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}