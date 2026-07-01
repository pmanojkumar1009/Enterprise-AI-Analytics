import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { loginUser } from "../../services/authService";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Copy, 
  Check, 
  X, 
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [copiedField, setCopiedField] = useState(""); // Track copy actions

  // Load Remembered Email on Mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setFormData((prev) => ({ ...prev, email: savedEmail }));
      setRememberMe(true);
    }
  }, []);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginUser(formData);

      if (response.success) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));
        
        if (rememberMe) {
          localStorage.setItem("rememberedEmail", formData.email);
        } else {
          localStorage.removeItem("rememberedEmail");
        }

        navigate("/dashboard");
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDirectLogin(email, password) {
    setLoading(true);
    setError("");
    setShowDemoModal(false);

    try {
      const response = await loginUser({ email, password });

      if (response.success) {
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.user));
        
        if (rememberMe) {
          localStorage.setItem("rememberedEmail", email);
        } else {
          localStorage.removeItem("rememberedEmail");
        }

        navigate("/dashboard");
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login.");
    } finally {
      setLoading(false);
    }
  }

  const triggerCopy = (text, fieldId) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldId);
    setTimeout(() => setCopiedField(""), 1500);
  };

  const demoAccounts = [
    {
      title: "ADMIN",
      role: "Administrator",
      email: "admin@enterpriseai.com",
      password: "admin123",
      permissions: ["Full Platform Access", "User Management", "Settings", "AI Assistant", "Reports", "Dashboard"],
      cardBg: "from-red-500/10 via-transparent to-transparent border-red-500/20"
    },
    {
      title: "ANALYST",
      role: "Business Analyst",
      email: "analyst@enterpriseai.com",
      password: "analyst123",
      permissions: ["Dashboard", "Revenue", "Customers", "Products", "Sales Performance", "Reports", "AI Assistant"],
      cardBg: "from-blue-500/10 via-transparent to-transparent border-blue-500/20"
    },
    {
      title: "VIEWER",
      role: "Executive Viewer",
      email: "viewer@enterpriseai.com",
      password: "viewer123",
      permissions: ["Dashboard", "Revenue", "Customers", "Products", "Reports"],
      cardBg: "from-emerald-500/10 via-transparent to-transparent border-emerald-500/20"
    }
  ];

  return (
    <>
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-8 relative overflow-hidden">
        
        {/* Decorative background glow */}
        <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-blue-600/20 blur-2xl" />

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Welcome Back
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Sign in to Enterprise AI Analytics Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {/* Email input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-500">
                <Mail size={18} />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                required
                className="w-full rounded-xl bg-slate-900/60 border border-white/10 pl-11 pr-4 py-3.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          {/* Password input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-500">
                <Lock size={18} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full rounded-xl bg-slate-900/60 border border-white/10 pl-11 pr-12 py-3.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-slate-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Error panel */}
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl bg-red-500/10 border border-red-500/30 p-3.5 text-red-400 text-xs flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              {error}
            </motion.div>
          )}

          {/* Options */}
          <div className="flex justify-between items-center text-xs">
            <label className="flex items-center gap-2.5 text-slate-300 cursor-pointer cursor-pointer">
              <input 
                type="checkbox" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded bg-slate-950 border-white/15 text-blue-600 focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer"
              />
              Remember Me
            </label>

            <Link
              to="/forgot-password"
              className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Buttons */}
          <div className="space-y-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-650 py-3.5 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={16} />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowDemoModal(true)}
              className="w-full rounded-xl bg-white/5 border border-white/10 py-3.5 text-slate-200 hover:bg-white/10 text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
            >
              🚀 Try Demo Console
          </button>
          </div>

          <p className="text-center text-slate-400 text-xs pt-4 border-t border-white/5">
            New to the platform?{" "}
            <Link to="/register" className="text-blue-450 hover:underline font-bold">
              Register Account
            </Link>
          </p>
        </form>

        {/* Footer Branding */}
        <footer className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500 font-mono">
          <span>Enterprise AI Portal</span>
          <span>Version 2.0</span>
        </footer>
      </div>

      {/* DEMO ACCOUNTS MODAL */}
      {showDemoModal && createPortal(
        <AnimatePresence>
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-4xl p-8 shadow-2xl flex flex-col justify-between"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {/* Modal Header */}
              <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-6">
                <div>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Sparkles className="text-blue-400" size={24} />
                    Demo Accounts
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">
                    Choose an analytical user profile to explore the enterprise analytics platform.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDemoModal(false)}
                  className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {demoAccounts.map((acc) => (
                  <div
                    key={acc.title}
                    className={`bg-gradient-to-b ${acc.cardBg} border rounded-xl p-6 flex flex-col justify-between space-y-6 shadow-lg`}
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-350">
                          {acc.title}
                        </span>
                      </div>
                      
                      <div>
                        <h4 className="font-extrabold text-white text-lg leading-none">{acc.role}</h4>
                      </div>

                      {/* Credentials Box (Stacked inputs to prevent squishing) */}
                      <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5 space-y-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Email Address</span>
                          <div className="flex justify-between items-center bg-slate-900/80 px-3 py-2 rounded-lg border border-white/5">
                            <span className="text-slate-305 font-mono text-[11px] select-all truncate mr-2" title={acc.email}>
                              {acc.email}
                            </span>
                            <button
                              type="button"
                              onClick={() => triggerCopy(acc.email, `${acc.title}-e`)}
                              className="text-slate-500 hover:text-white transition-colors shrink-0"
                            >
                              {copiedField === `${acc.title}-e` ? <Check className="text-emerald-500" size={14} /> : <Copy size={13} />}
                            </button>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Password</span>
                          <div className="flex justify-between items-center bg-slate-900/80 px-3 py-2 rounded-lg border border-white/5">
                            <span className="text-slate-305 font-mono text-[11px] select-all">
                              {acc.password}
                            </span>
                            <button
                              type="button"
                              onClick={() => triggerCopy(acc.password, `${acc.title}-p`)}
                              className="text-slate-500 hover:text-white transition-colors shrink-0"
                            >
                              {copiedField === `${acc.title}-p` ? <Check className="text-emerald-500" size={14} /> : <Copy size={13} />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Permissions checklist */}
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Access Scope</p>
                        <div className="space-y-1 max-h-[120px] overflow-y-auto pr-1">
                          {acc.permissions.map((p, i) => (
                            <div key={i} className="flex items-center gap-2 text-[11px] text-slate-400">
                              <Check className="text-emerald-500 shrink-0" size={12} />
                              <span className="truncate">{p}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Direct login trigger */}
                    <button
                      type="button"
                      onClick={() => handleDirectLogin(acc.email, acc.password)}
                      className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg py-3 text-xs font-semibold tracking-wider hover:border-white/20 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      Login as {acc.title}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
