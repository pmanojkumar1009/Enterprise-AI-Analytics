import { motion } from "framer-motion";
import { 
  BarChart3, 
  BrainCircuit, 
  Database, 
  FileSpreadsheet, 
  ShieldCheck, 
  Sparkles,
  Search,
  Lock,
  LineChart
} from "lucide-react";

const features = [
  { text: "Executive Dashboards", icon: <BarChart3 size={18} /> },
  { text: "AI Business Copilot", icon: <BrainCircuit size={18} /> },
  { text: "Amazon Sales Analytics", icon: <Database size={18} /> },
  { text: "Interactive Reports", icon: <LineChart size={18} /> },
  { text: "PDF & Excel Export", icon: <FileSpreadsheet size={18} /> },
  { text: "Role-Based Access Control", icon: <ShieldCheck size={18} /> },
  { text: "Global Search", icon: <Search size={18} /> },
  { text: "Secure Authentication", icon: <Lock size={18} /> },
];

export default function BrandPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="hidden lg:flex flex-col justify-center w-1/2 px-20 relative overflow-hidden h-full min-h-screen border-r border-white/5"
    >
      {/* Dynamic Animated Gradient Mesh Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-purple-950/20 to-slate-950" />
      
      {/* Floating Graphic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        {/* Floating grid pattern */}
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }} />
        
        {/* Animated floating blobs */}
        <motion.div 
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blue-500/10 blur-[80px]"
        />
        <motion.div 
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-purple-500/10 blur-[100px]"
        />
      </div>

      <div className="relative z-10 space-y-8">
        {/* Logo and Brand Title Header */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Sparkles className="text-white animate-pulse" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight leading-none">
              Enterprise AI
            </h1>
            <p className="text-slate-400 text-xs font-semibold tracking-wider uppercase mt-1.5 font-mono">
              Analytics Platform
            </p>
          </div>
        </div>

        {/* Corporate Titles */}
        <div className="space-y-4">
          <h2 className="text-4xl font-extrabold text-white tracking-tight leading-tight">
            AI-Powered Business Intelligence Platform
          </h2>
          <p className="text-slate-400 text-[15px] leading-relaxed max-w-xl">
            Transform enterprise sales data into actionable business insights using interactive dashboards, AI-powered analytics, and executive reporting.
          </p>
        </div>

        {/* Features Matrix Grid */}
        <div className="grid grid-cols-2 gap-6 pt-4 max-w-xl">
          {features.map((feature) => (
            <div
              key={feature.text}
              className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors duration-200"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-center text-blue-400">
                {feature.icon}
              </div>
              <span className="text-[14px] font-medium">
                {feature.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}