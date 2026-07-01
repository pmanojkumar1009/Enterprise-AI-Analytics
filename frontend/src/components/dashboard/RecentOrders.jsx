import { useEffect, useState } from "react";
import { getRecentOrders } from "../../services/dashboardService";
import { useFilters } from "../../context/FilterContext";

export default function RecentOrders({ theme }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dataset, state, category, dateRange } = useFilters();

  const isLight = theme === "light";

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      try {
        const data = await getRecentOrders({
          dataset,
          state,
          category,
          dateRange,
        });
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadOrders();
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

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <div className="text-4xl mb-3">📋</div>
        <p className="font-medium">No orders found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto rounded-xl border ${isLight ? 'border-slate-200 bg-white' : 'border-slate-700/50'}`}>
      <table className="w-full text-sm">
        <thead>
          <tr className={`border-b ${isLight ? 'bg-slate-100/80 border-slate-200' : 'bg-slate-800/50 border-slate-700'}`}>
            <th className={`text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Order ID
            </th>
            <th className={`text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Date
            </th>
            <th className={`text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Status
            </th>
            <th className={`text-right py-4 px-4 text-xs font-semibold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              Payment
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.order_id}
              className={`border-b transition-colors duration-200 ${
                isLight 
                  ? 'border-slate-100 hover:bg-slate-50 text-slate-700' 
                  : 'border-slate-700/50 hover:bg-slate-800/50 text-slate-300'
              }`}
            >
              <td className="py-4 px-4">
                <span className="font-mono text-sm">
                  {order.order_id.substring(0, 8)}...
                </span>
              </td>
              <td className="py-4 px-4">
                <span className={isLight ? 'text-slate-700 font-medium' : 'text-slate-200'}>
                  {new Date(order.order_purchase_timestamp).toLocaleDateString(
                    "en-GB",
                    {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </span>
              </td>
              <td className="py-4 px-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-200 ${
                    order.order_status === "delivered"
                      ? isLight ? "bg-emerald-100 text-emerald-800" : "bg-emerald-500/20 text-emerald-400"
                      : order.order_status === "shipped"
                      ? isLight ? "bg-blue-100 text-blue-800" : "bg-blue-500/20 text-blue-400"
                      : order.order_status === "processing"
                      ? isLight ? "bg-yellow-100 text-yellow-800" : "bg-yellow-500/20 text-yellow-400"
                      : isLight ? "bg-red-100 text-red-800" : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {order.order_status.charAt(0).toUpperCase() + order.order_status.slice(1)}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className={`font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                  ${order.payment}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

