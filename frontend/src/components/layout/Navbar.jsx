import { Menu, Bell, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-4">

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white hover:text-blue-400 transition"
        >
          <Menu size={24} />
        </button>

        <h1 className="text-xl font-bold text-white">
          Enterprise AI Analytics
        </h1>

      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        <button className="text-slate-300 hover:text-white transition">
          <Bell size={22} />
        </button>

        <div className="text-right">

          <p className="text-white font-semibold">
            {user?.first_name} {user?.last_name}
          </p>

          <p className="text-xs text-slate-400">    
            {user?.role || "User"}
          </p>

        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>

    </header>
  );
}