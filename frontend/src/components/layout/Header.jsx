import { useState, useRef, useEffect } from "react";
import {
  Bell,
  Search,
  User,
  Settings,
  KeyRound,
  LogOut,
  Moon,
  Sun,
  UserCheck,
  FileText,
  Database,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

export default function Header() {
  const navigate = useNavigate();

  const { theme, toggleTheme } = useTheme();

  const user = JSON.parse(localStorage.getItem("user"));

  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <header className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-8">
      {/* LEFT */}

      <div>
        <h1 className="text-2xl font-bold text-white">
          Enterprise AI Analytics
        </h1>

        <p className="text-sm text-slate-400">Executive Management Portal</p>
      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-5">
        {/* SEARCH */}

        <button
          onClick={() => window.dispatchEvent(new Event("open-global-search"))}
          className="relative w-72 h-11 rounded-xl bg-slate-800 hover:bg-slate-800/80 border border-slate-700 hover:border-slate-650 pl-11 pr-4 text-left text-slate-400 transition flex items-center"
        >
          <Search
            size={18}
            className="absolute left-4 top-3 text-slate-400 pointer-events-none"
          />
          <span className="text-sm">Search ledger... <kbd className="ml-2 px-1.5 py-0.5 bg-slate-900 border border-slate-750 rounded text-xs text-slate-500 font-sans">Ctrl+K</kbd></span>
        </button>


        {/* THEME */}

        <button
          onClick={toggleTheme}
          className="w-11 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>





        {/* PROFILE */}

        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-3 hover:bg-slate-800 rounded-xl px-3 py-2 transition"
          >
            <div className="text-right">
              <p className="font-semibold">
                {user?.first_name} {user?.last_name}
              </p>

              <p className="text-xs text-slate-400">{user?.role}</p>
            </div>

            <div className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center font-bold">
              {user?.first_name?.charAt(0).toUpperCase()}
            </div>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-3 w-72 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden z-50">
              <div className="p-5 border-b border-slate-800">
                <h3 className="font-bold">
                  {user?.first_name} {user?.last_name}
                </h3>

                <p className="text-sm text-slate-400">{user?.role}</p>
              </div>

              <button
                onClick={() => {
                  navigate("/profile");
                  setProfileOpen(false);
                }}
                className="flex items-center gap-3 w-full px-5 py-4 hover:bg-slate-800 transition"
              >
                <User size={18} />
                My Profile
              </button>

              <button
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/settings");
                }}
                className="flex items-center gap-3 w-full px-5 py-4 hover:bg-slate-800 transition"
              >
                <Settings size={18} />
                Account Settings
              </button>
              <button
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/change-password");
                }}
                className="flex items-center gap-3 w-full px-5 py-4 hover:bg-slate-800 transition"
              >
                <KeyRound size={18} />
                Change Password
              </button>
              <button
                onClick={() => {
                  setProfileOpen(false);
                  logout();
                }}
                className="flex items-center gap-3 w-full px-5 py-4 hover:bg-red-600 transition text-red-400 hover:text-white"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
