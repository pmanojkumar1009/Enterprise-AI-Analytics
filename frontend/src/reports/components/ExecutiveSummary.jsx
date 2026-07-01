import { FileText } from "lucide-react";

export default function ExecutiveSummary() {
  return (
    <div className="border border-l-4 border-slate-200 border-l-blue-600 rounded-2xl p-6 bg-gradient-to-br from-slate-50 to-white shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 rounded-xl text-blue-700">
          <FileText size={20} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          Executive Summary
        </h2>
      </div>

      <p className="text-slate-650 leading-relaxed text-sm text-justify">
        This report provides an overview of business performance using the Amazon Global Orders dataset.
        It summarizes revenue, customer activity, payment trends, product category performance, regional sales, and recent
        orders to support data-driven business decisions. The insights generated in this report help stakeholders
        understand overall business growth and identify areas requiring strategic attention.
      </p>
    </div>
  );
}