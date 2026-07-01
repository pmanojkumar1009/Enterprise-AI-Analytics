import { exportDashboardPDF } from "../../utils/exportPDF";
import { exportDashboardExcel } from "../../utils/exportExcel";
import { FileText, FileSpreadsheet } from "lucide-react";

export default function ExportButtons() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isViewer = user?.role === "Viewer";

  if (isViewer) {
    return null;
  }

  return (
    <div className="flex gap-3 justify-end">
      <button
        onClick={exportDashboardPDF}
        className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white px-4 py-2 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-500/50 flex items-center gap-2"
        aria-label="Export as PDF"
      >
        <FileText size={16} />
        Export PDF
      </button>
      <button
        onClick={exportDashboardExcel}
        className="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white px-4 py-2 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-green-500/20 focus:outline-none focus:ring-2 focus:ring-green-500/50 flex items-center gap-2"
        aria-label="Export as Excel"
      >
        <FileSpreadsheet size={16} />
        Export Excel
      </button>
    </div>
  );
}