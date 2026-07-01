import { NavLink } from "react-router-dom";

import {
  superAdminNavigation,
  adminNavigation,
  analystNavigation,
  viewerNavigation,
} from "../../utils/navigation";

export default function Sidebar({
  sidebarOpen,
}) {
  const user = JSON.parse(localStorage.getItem("user"));

  let navigation = viewerNavigation;

  switch (user?.role) {
    case "Super Admin":
      navigation = superAdminNavigation;
      break;

    case "Admin":
      navigation = adminNavigation;
      break;

    case "Analyst":
      navigation = analystNavigation;
      break;

    default:
      navigation = viewerNavigation;
  }

  return (
    <aside
      className={`${
        sidebarOpen ? "w-72" : "w-24"
      } bg-slate-900 border-r border-slate-800 text-white flex flex-col justify-between transition-all duration-300`}
    >
      <div>

        {/* Logo */}

        <div className="p-6 border-b border-slate-800 flex flex-col items-center">

          <div className="text-4xl mb-2">
            📊
          </div>

          {sidebarOpen && (
            <>
              <h1 className="text-xl font-bold text-center">
                Enterprise AI
              </h1>

              <p className="text-xs text-slate-400 mt-1 text-center">
                Analytics Platform
              </p>
            </>
          )}

        </div>

        {/* Navigation */}

        <nav className="p-4">

          {navigation.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center ${
                    sidebarOpen
                      ? "justify-start"
                      : "justify-center"
                  } gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "hover:bg-slate-800 text-slate-300"
                  }`
                }
              >
                <Icon size={22} />

                {sidebarOpen && (
                  <span className="font-medium">
                    {item.name}
                  </span>
                )}

              </NavLink>
            );

          })}

        </nav>

      </div>

      {/* Footer */}

      <div className="p-6 border-t border-slate-800 text-center">

        {sidebarOpen ? (
          <>
            <p className="text-sm text-slate-400">
              Enterprise AI Analytics
            </p>

            <p className="text-xs text-slate-500 mt-1">
              Version 2.0
            </p>
          </>
        ) : (
          <p className="text-xs text-slate-500">
            v2.0
          </p>
        )}

      </div>

    </aside>
  );
}