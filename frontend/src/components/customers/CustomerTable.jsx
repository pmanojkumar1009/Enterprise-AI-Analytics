import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getRecentCustomerTransactions } from "../../services/customerService";

export default function CustomerTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const result = await getRecentCustomerTransactions({
          dataset,
          state,
          category,
          dateRange,
        });
        setOrders(result);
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
          <div key={i} className="h-16 bg-slate-800/50 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <div className="text-4xl mb-3">📊</div>
        <p className="font-medium">No transactions found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700/50">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700">
            <th className="text-left py-4 px-4 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Order
            </th>
            <th className="text-left py-4 px-4 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              City
            </th>
            <th className="text-left py-4 px-4 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              State
            </th>
            <th className="text-right py-4 px-4 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Payment
            </th>
            <th className="text-right py-4 px-4 text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Date
            </th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order, index) => (
            <tr
              key={order.order_id}
              className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors duration-200"
            >
              <td className="py-4 px-4">
                <span className="font-mono text-sm text-slate-300">
                  {order.order_id.slice(0, 8)}...
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-slate-200 capitalize">
                  {order.customer_city}
                </span>
              </td>
              <td className="py-4 px-4">
                <span className="text-slate-200">
                  {order.customer_state}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="font-semibold text-emerald-400">
                  ${Number(order.payment_value).toFixed(2)}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="text-slate-400 text-sm">
                  {new Date(order.order_purchase_timestamp).toLocaleDateString()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
