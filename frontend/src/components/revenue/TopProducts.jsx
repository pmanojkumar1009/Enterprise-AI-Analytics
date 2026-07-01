import { useEffect, useState } from "react";
import { getTopProducts } from "../../services/revenueService";
import { useFilters } from "../../context/FilterContext";

const categoryNames = {};

export default function TopProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getTopProducts({
          dataset,
          state,
          category,
          dateRange,
        });
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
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

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <div className="text-4xl mb-3">📦</div>
        <p className="font-medium">No products found</p>
        <p className="text-sm mt-1">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700/50">
      <table className="w-full">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700 text-slate-400 text-sm">
            <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider">Rank</th>
            <th className="text-left py-4 px-4 text-xs font-semibold uppercase tracking-wider">Category</th>
            <th className="text-center py-4 px-4 text-xs font-semibold uppercase tracking-wider">Orders</th>
            <th className="text-right py-4 px-4 text-xs font-semibold uppercase tracking-wider">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr
              key={`product-row-${item.product_category_name}-${index}`}
              className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors duration-200"
            >
              <td className="py-4 px-4 font-semibold">
                {index === 0
                  ? "🥇"
                  : index === 1
                  ? "🥈"
                  : index === 2
                  ? "🥉"
                  : `#${index + 1}`}
              </td>
              <td className="py-4 px-4 font-medium text-slate-200">
                {categoryNames[item.product_category_name] ||
                  item.product_category_name}
              </td>
              <td className="py-4 px-4 text-center text-slate-200">
                {Number(item.total_orders).toLocaleString()}
              </td>
              <td className="py-4 px-4 text-right text-emerald-400 font-semibold">
                ${Number(item.revenue).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

}