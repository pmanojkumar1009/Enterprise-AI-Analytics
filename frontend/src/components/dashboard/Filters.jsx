import { useFilters } from "../../context/FilterContext";
import { useEffect, useState } from "react";
import { getStates, getCategories } from "../../services/dashboardService";
import { exportDashboardPDF } from "../../utils/exportPDF";
import { exportDashboardExcel } from "../../utils/exportExcel";
import {
  CalendarDays,
  MapPinned,
  Package,
  RefreshCcw,
  FileText,
  FileSpreadsheet,
} from "lucide-react";

export default function Filters() {
  const {
    selectedState,
    selectedCategory,
    selectedDateRange,
    setSelectedState,
    setSelectedCategory,
    setSelectedDateRange,
    applyFilters,
    resetFilters,
  } = useFilters();

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isViewer = user?.role === "Viewer";

  const [states, setStates] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadFilterOptions() {
      try {
        const [statesData, categoriesData] = await Promise.all([
          getStates(),
          getCategories(),
        ]);
        setStates(statesData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error loading filter data:", error);
      }
    }
    loadFilterOptions();
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800/90 border border-slate-700/50 rounded-2xl p-5 shadow-lg backdrop-blur-sm relative">
      <div className="flex flex-wrap items-center gap-4">
        {/* Time */}
        <div className="relative">
          <CalendarDays
            size={18}
            className="absolute left-3 top-3 text-slate-400 pointer-events-none"
          />
          <select
            value={selectedDateRange}
            onChange={(e) => setSelectedDateRange(e.target.value)}
            className="bg-slate-800/80 border border-slate-700/50 text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-slate-600 cursor-pointer appearance-none"
          >
            <option>All Time</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>Last Year</option>
          </select>
        </div>

        {/* State */}
        <div className="relative">
          <MapPinned
            size={18}
            className="absolute left-3 top-3 text-slate-400 pointer-events-none"
          />
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="bg-slate-800/80 border border-slate-700/50 text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-slate-600 cursor-pointer appearance-none"
          >
            <option value="All">All States</option>
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div className="relative">
          <Package size={18} className="absolute left-3 top-3 text-slate-400 pointer-events-none" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-800/80 border border-slate-700/50 text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 hover:border-slate-600 cursor-pointer appearance-none"
          >
            <option value="All">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Right Side */}
        <div className="ml-auto flex gap-3">
          <button
            onClick={applyFilters}
            className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 px-5 py-3 rounded-xl text-white font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <span className="flex items-center gap-2">
              <RefreshCcw size={16} />
              Apply
            </span>
          </button>

          <button
            onClick={resetFilters}
            className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 px-5 py-3 rounded-xl text-white transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-500/50"
          >
            Reset
          </button>

          {!isViewer && (
            <>
              <button
                onClick={exportDashboardPDF}
                className="bg-red-600 hover:bg-red-700 active:bg-red-800 px-5 py-3 rounded-xl text-white transition-all duration-200 hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-500/50"
                aria-label="Export as PDF"
              >
                <span className="flex items-center gap-2">
                  <FileText size={16} />
                  PDF
                </span>
              </button>

              <button
                onClick={exportDashboardExcel}
                className="bg-green-600 hover:bg-green-700 active:bg-green-800 px-5 py-3 rounded-xl text-white transition-all duration-200 hover:shadow-lg hover:shadow-green-500/20 focus:outline-none focus:ring-2 focus:ring-green-500/50"
                aria-label="Export as Excel"
              >
                <span className="flex items-center gap-2">
                  <FileSpreadsheet size={16} />
                  Excel
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


