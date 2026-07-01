import { useEffect, useState } from "react";
import { useFilters } from "../../context/FilterContext";
import Filters from "../../components/dashboard/Filters";
import Panel from "../../components/ui/Panel";
import {
  getProductKPIs,
  getTopProducts,
  getProductRevenue,
  getBrandAnalytics,
  getCategoryAnalytics,
  getProductInsights,
} from "../../services/productService";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Package,
  FolderOpen,
  Bookmark,
  DollarSign,
  Percent,
  Sparkles,
  Loader2,
} from "lucide-react";

const COLORS = ["#3B82F6", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B", "#EF4444", "#6366F1"];

export default function Products() {
  const { state, category, dateRange } = useFilters();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [kpis, setKpis] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [revenueTrend, setRevenueTrend] = useState([]);
  const [brandData, setBrandData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    async function loadProductData() {
      setLoading(true);
      setError(null);
      try {
        const filters = { state, category, dateRange };
        const [kpiRes, topRes, trendRes, brandRes, catRes, insightRes] = await Promise.all([
          getProductKPIs(filters),
          getTopProducts(filters),
          getProductRevenue(filters),
          getBrandAnalytics(filters),
          getCategoryAnalytics(filters),
          getProductInsights(filters),
        ]);

        setKpis(kpiRes);
        setTopProducts(topRes);
        setRevenueTrend(trendRes);
        setBrandData(brandRes);
        setCategoryData(catRes);
        setInsights(insightRes);
      } catch (err) {
        console.error(err);
        setError("Failed to load product analytics. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadProductData();
  }, [state, category, dateRange]);

  if (error) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">Product Performance</h1>
            <p className="text-slate-400 mt-2">Deep dive into itemized sales performance.</p>
          </div>
          <Filters />
        </div>
        <div className="bg-red-950/20 border border-red-500/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center">
          <div className="text-red-400 text-5xl mb-4">⚠️</div>
          <h3 className="text-xl font-bold text-white mb-2">System Error</h3>
          <p className="text-red-300 max-w-md">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white">Product Performance</h1>
          <p className="text-slate-400 mt-2">Deep-dive inventory and brand performance metrics.</p>
        </div>
        <Filters />
      </div>

      {/* KPI Cards */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 h-28 animate-pulse" />
          ))}
        </div>
      ) : kpis ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-blue-500/5 hover:border-slate-600 transition duration-350 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Products</p>
                <h3 className="text-3xl font-extrabold text-white mt-2 group-hover:scale-105 transition-transform duration-300">
                  {kpis.total_products.toLocaleString()}
                </h3>
              </div>
              <div className="bg-blue-600/10 p-3 rounded-xl border border-blue-500/20 text-blue-400">
                <Package size={20} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350" />
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-purple-500/5 hover:border-slate-600 transition duration-350 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Categories</p>
                <h3 className="text-3xl font-extrabold text-white mt-2 group-hover:scale-105 transition-transform duration-300">
                  {kpis.total_categories.toLocaleString()}
                </h3>
              </div>
              <div className="bg-purple-600/10 p-3 rounded-xl border border-purple-500/20 text-purple-400">
                <FolderOpen size={20} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350" />
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-pink-500/5 hover:border-slate-600 transition duration-350 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Brands</p>
                <h3 className="text-3xl font-extrabold text-white mt-2 group-hover:scale-105 transition-transform duration-300">
                  {kpis.total_brands.toLocaleString()}
                </h3>
              </div>
              <div className="bg-pink-600/10 p-3 rounded-xl border border-pink-500/20 text-pink-400">
                <Bookmark size={20} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-600 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350" />
          </div>

          {/* Card 4 */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-emerald-500/5 hover:border-slate-600 transition duration-350 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Unit Price</p>
                <h3 className="text-3xl font-extrabold text-white mt-2 group-hover:scale-105 transition-transform duration-300">
                  ${kpis.avg_unit_price.toFixed(2)}
                </h3>
              </div>
              <div className="bg-emerald-600/10 p-3 rounded-xl border border-emerald-500/20 text-emerald-400">
                <DollarSign size={20} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-600 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350" />
          </div>

          {/* Card 5 */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800/80 border border-slate-700/50 rounded-2xl p-6 shadow-lg hover:shadow-amber-500/5 hover:border-slate-600 transition duration-350 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Discount</p>
                <h3 className="text-3xl font-extrabold text-white mt-2 group-hover:scale-105 transition-transform duration-300">
                  ${kpis.avg_discount.toFixed(2)}
                </h3>
              </div>
              <div className="bg-amber-600/10 p-3 rounded-xl border border-amber-500/20 text-amber-400">
                <Percent size={20} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-350" />
          </div>
        </div>
      ) : null}

      {/* Product AI Insights */}
      <Panel title="AI Product Strategy Insights">
        {loading ? (
          <div className="space-y-4 py-4">
            <div className="h-10 bg-slate-800/50 rounded-xl animate-pulse w-3/4" />
            <div className="h-10 bg-slate-800/50 rounded-xl animate-pulse w-5/6" />
          </div>
        ) : insights.length === 0 ? (
          <div className="py-6 text-center text-slate-400 flex flex-col items-center">
            <Sparkles className="text-slate-500 mb-2" size={28} />
            <p>No active strategy insights for selected filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((insight, idx) => (
              <div key={idx} className="bg-slate-850 border border-slate-700/40 rounded-xl p-5 hover:border-slate-600 transition-all duration-300">
                <div className="flex items-center gap-2 text-indigo-400 font-semibold mb-3">
                  <Sparkles size={16} />
                  <span>{insight.title}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{insight.value}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        )}
      </Panel>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Monthly Revenue Trend */}
        <div className="xl:col-span-2">
          <Panel title="Monthly Product Sales Revenue Trend">
            {loading ? (
              <div className="h-[350px] flex items-center justify-center">
                <Loader2 className="animate-spin text-blue-500" size={32} />
              </div>
            ) : revenueTrend.length === 0 ? (
              <div className="h-[350px] flex items-center justify-center text-slate-400">
                No revenue trends found.
              </div>
            ) : (
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.3} />
                    <XAxis dataKey="month" tick={{ fill: "#94A3B8" }} fontSize={12} axisLine={{ stroke: "#334155" }} />
                    <YAxis tick={{ fill: "#94A3B8" }} fontSize={12} axisLine={{ stroke: "#334155" }} tickFormatter={(val) => `$${val.toLocaleString()}`} />
                    <Tooltip contentStyle={{ backgroundColor: "#0F172A", border: "1px solid #334155", color: "#E2E8F0" }} formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]} />
                    <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </Panel>
        </div>

        {/* Category Breakdown Chart */}
        <div>
          <Panel title="Category Share by Revenue">
            {loading ? (
              <div className="h-[350px] flex items-center justify-center">
                <Loader2 className="animate-spin text-purple-500" size={32} />
              </div>
            ) : categoryData.length === 0 ? (
              <div className="h-[350px] flex items-center justify-center text-slate-400">
                No category breakdown available.
              </div>
            ) : (
              <div className="h-[350px] flex flex-col justify-between">
                <div className="h-[270px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData.slice(0, 5)}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={85}
                        paddingAngle={5}
                        dataKey="total_revenue"
                        nameKey="category"
                      >
                        {categoryData.slice(0, 5).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: "#0F172A", border: "1px solid #334155", color: "#E2E8F0" }} formatter={(value) => [`$${value.toLocaleString()}`, "Revenue"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-2 justify-center pb-2">
                  {categoryData.slice(0, 5).map((entry, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-300">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                      <span className="truncate max-w-[90px]">{entry.category}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Panel>
        </div>
      </div>

      {/* Brand Performance & Top Products Tables */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Brand Analytics */}
        <Panel title="Brand Performance (Top 10)">
          {loading ? (
            <div className="space-y-3 py-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-10 bg-slate-800/40 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : brandData.length === 0 ? (
            <div className="py-12 text-center text-slate-400">No brand data found.</div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-700/40">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-850 border-b border-slate-700/60 text-slate-400 text-xs font-semibold uppercase">
                    <th className="text-left py-3 px-4">Brand</th>
                    <th className="text-center py-3 px-4">Product Catalog</th>
                    <th className="text-center py-3 px-4">Orders</th>
                    <th className="text-right py-3 px-4">Total Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {brandData.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30 transition duration-200 text-slate-300 text-sm">
                      <td className="py-3 px-4 font-medium text-white">{item.brand}</td>
                      <td className="py-3 px-4 text-center">{item.product_count}</td>
                      <td className="py-3 px-4 text-center">{item.order_count.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-emerald-400 font-semibold">${item.total_revenue.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        {/* Top Products Detailed */}
        <Panel title="Top Selling Products (Top 10)">
          {loading ? (
            <div className="space-y-3 py-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-10 bg-slate-800/40 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : topProducts.length === 0 ? (
            <div className="py-12 text-center text-slate-400">No products found.</div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-700/40">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-850 border-b border-slate-700/60 text-slate-400 text-xs font-semibold uppercase">
                    <th className="text-left py-3 px-4">Product Name</th>
                    <th className="text-left py-3 px-4">Brand</th>
                    <th className="text-center py-3 px-4">Qty Sold</th>
                    <th className="text-right py-3 px-4">Total Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/30 transition duration-200 text-slate-300 text-sm">
                      <td className="py-3 px-4 font-medium text-white truncate max-w-[200px]" title={item.product_name}>
                        {item.product_name}
                      </td>
                      <td className="py-3 px-4 text-slate-400">{item.brand}</td>
                      <td className="py-3 px-4 text-center">{item.units_sold.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-emerald-400 font-semibold">${item.revenue.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}