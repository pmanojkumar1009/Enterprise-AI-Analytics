import { Outlet, Link } from "react-router-dom";
import BrandPanel from "./BrandPanel";

export default function AuthLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">

      {/* Dashboard Background */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-md scale-110 opacity-20"
        style={{
          backgroundImage: "url('/dashboard-bg.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-950/80" />

      {/* Animated Glow */}
      <div className="absolute -top-40 -left-32 w-[450px] h-[450px] rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-purple-700/20 blur-[120px]" />

      <div className="relative z-10 flex min-h-screen">

        <BrandPanel />

        <div className="flex flex-col flex-1 justify-between items-center px-6 py-12 min-h-screen">
          <div className="flex-1 flex items-center justify-center w-full">
            <Outlet />
          </div>
          
          <footer className="flex flex-wrap gap-x-4 gap-y-2 justify-center items-center text-[11px] text-slate-500 font-sans mt-8 select-none">
            <span className="font-semibold text-slate-400">Enterprise AI Analytics</span>
            <span>•</span>
            <span>Version 2.0</span>
            <span>•</span>
            <span>© 2026 Enterprise AI Analytics</span>
            <span>•</span>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </footer>
        </div>

      </div>
    </div>
  );
}