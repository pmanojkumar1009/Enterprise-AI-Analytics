import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getTopProducts } from "../../services/revenueService";

export default function TopRevenueProducts() {
  const [products, setProducts] = useState([]);

  const { state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      const data = await getTopProducts({
        state,
        category,
        dateRange,
      });

      setProducts(data);
    }

    loadData();
  }, [state, category, dateRange]);

  const maxRevenue =
    products.length > 0 ? products[0].revenue : 1;

  return (
    <div className="space-y-5">

      {products.map((item, index) => (

        <div
          key={`product-${item.product_category_name}-${index}`}
          className="bg-slate-800 rounded-xl p-4"
        >

          <div className="flex justify-between">

            <div>

              <p className="font-semibold text-white">
                #{index + 1}{" "}
                {item.product_category_name.replaceAll("_", " ")}
              </p>

              <p className="text-slate-400 text-sm">
                {item.total_orders.toLocaleString()} Orders
              </p>

            </div>

            <div className="text-right">

              <p className="font-bold text-green-400">
                ₹{item.revenue.toLocaleString()}
              </p>

            </div>

          </div>

          <div className="mt-3 h-2 rounded-full bg-slate-700">

            <div
              className="h-2 rounded-full bg-indigo-500"
              style={{
                width: `${(item.revenue / maxRevenue) * 100}%`,
              }}
            />

          </div>

        </div>

      ))}

    </div>
  );
}