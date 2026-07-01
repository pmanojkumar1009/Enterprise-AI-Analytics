import { useNavigate } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

export default function AccessRestricted() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] text-center p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl mt-8">
      <div className="w-16 h-16 bg-red-650/10 border border-red-500/30 rounded-2xl flex items-center justify-center text-red-500 mb-6 animate-pulse">
        <AlertTriangle size={32} />
      </div>
      <h1 className="text-3xl font-extrabold text-white mb-3">Access Restricted</h1>
      <p className="text-slate-400 text-sm max-w-md mb-8">
        This feature is available only for Analyst and Administrator roles.
      </p>
      <button
        onClick={() => navigate("/dashboard")}
        className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-8 py-3 rounded-xl transition duration-200 hover:shadow-lg hover:shadow-blue-500/10"
      >
        Return to Dashboard
      </button>
    </div>
  );
}
