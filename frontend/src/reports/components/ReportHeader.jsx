import { useFilters } from "../../context/FilterContext";
import { Calendar, Globe, Tag } from "lucide-react";

export default function ReportHeader() {
  const { state, category, dateRange } = useFilters();

  return (
    <div className="border-b border-slate-200 pb-6 mb-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Enterprise Business Report
          </h1>
          <p className="text-slate-505 mt-1.5 text-sm font-medium">
            AI-powered transactional intelligence & market performance analytics
          </p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-xl text-blue-700 text-xs font-bold font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
          ACTIVE INGEST STREAM
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-8 bg-slate-50 border border-slate-200/60 rounded-2xl p-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg text-blue-700">
            <Calendar size={16} />
          </div>
          <div>
            <p className="text-slate-400 font-semibold uppercase tracking-wider">Report Generated</p>
            <p className="text-slate-800 font-bold mt-0.5">{new Date().toLocaleString()}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg text-indigo-700">
            <Globe size={16} />
          </div>
          <div>
            <p className="text-slate-400 font-semibold uppercase tracking-wider">Geographic Scope</p>
            <p className="text-slate-800 font-bold mt-0.5">{state === "All" ? "All States (United States)" : state}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-100 rounded-lg text-emerald-700">
            <Tag size={16} />
          </div>
          <div>
            <p className="text-slate-400 font-semibold uppercase tracking-wider">Product Scope</p>
            <p className="text-slate-800 font-bold mt-0.5">{category === "All" ? "All Product Categories" : category}</p>
          </div>
        </div>
      </div>
    </div>
  );
}