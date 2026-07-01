import { useFilters } from "../../context/FilterContext";
import Filters from "../../components/dashboard/Filters";
import Report from "../../reports/Report";

export default function Reports() {
  const { state, category, dateRange } = useFilters();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white">Business Reports</h1>
          <p className="text-slate-400 mt-2">
            Executive business intelligence and report compilation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Filters />
        </div>
      </div>

      {/* Page Preview Wrapper */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 flex flex-col items-center justify-center overflow-x-auto shadow-2xl relative">
        <div className="mb-6 text-slate-400 text-sm flex gap-4 bg-slate-950 px-4 py-2 rounded-full border border-slate-800/80">
          <span>📄 Document Format: A4 Page Layout</span>
          <span className="text-slate-600">|</span>
          <span>Scope: {state} / {category} / {dateRange}</span>
        </div>
        <div className="w-full max-w-[1200px] overflow-hidden rounded-2xl shadow-slate-950/60 shadow-2xl">
          <Report />
        </div>
      </div>
    </div>
  );
}