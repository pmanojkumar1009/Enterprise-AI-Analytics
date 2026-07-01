import { CalendarDays } from "lucide-react";

export default function WelcomeBanner() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Get logged in user
  const user = JSON.parse(localStorage.getItem("user"));

  const firstName = user?.first_name || "User";

  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">👋 Welcome Back, {firstName}</h1>
          <p className="mt-3 text-lg opacity-90">
            Here's today's business overview.
          </p>
        </div>

        <div className="text-right">
          <div className="flex items-center justify-end gap-2 text-lg">
            <CalendarDays size={22} />

            {today}
          </div>

          <p className="mt-2 text-sm opacity-80">
            Enterprise AI Analytics Dashboard
          </p>
        </div>
      </div>
    </div>
  );
}
