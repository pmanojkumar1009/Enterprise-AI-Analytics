import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import { getTopCustomerCities } from "../../services/customerService";

export default function TopCustomerCities() {
  const [cities, setCities] = useState([]);
  const { dataset, state, category, dateRange } = useFilters();

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getTopCustomerCities({
          dataset,
          state,
          category,
          dateRange,
        });
        setCities(result);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();
  }, [dataset, state, category, dateRange]);

  const maxCustomers =
    cities.length > 0 ? cities[0].customers : 1;

  return (
    <div className="space-y-4">

      {cities.map((city, index) => (

        <div
          key={`city-${city.customer_city}-${index}`}
          className="bg-slate-800 rounded-xl p-4"
        >

          <div className="flex justify-between">

            <div>

              <p className="font-semibold capitalize">
                #{index + 1} {city.customer_city}
              </p>

              <p className="text-slate-400 text-sm">
                {city.customers.toLocaleString()} Customers
              </p>

            </div>

          </div>

          <div className="mt-3 h-2 rounded-full bg-slate-700">

            <div
              className="h-2 rounded-full bg-blue-500"
              style={{
                width: `${(city.customers / maxCustomers) * 100}%`,
              }}
            />

          </div>

        </div>

      ))}

    </div>
  );
}