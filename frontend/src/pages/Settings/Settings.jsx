import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "../../services/settingsService";

export default function Settings() {
  const [settings, setSettings] = useState({
    company_name: "",
    company_email: "",
    company_phone: "",
    company_website: "",
    timezone: "Asia/Kolkata",
    currency: "INR",
    language: "English",
    theme: "dark",
    email_notifications: true,
    maintenance_mode: false,
    session_timeout: 30,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  async function saveSettings() {
    try {
      setSaving(true);

      await updateSettings(settings);

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 3000);
    } catch (error) {
      console.error(error);
      alert("Unable to save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="text-center text-xl">Loading Settings...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold">System Settings</h1>

        <p className="text-slate-400 mt-2">
          Configure your Enterprise AI Analytics platform.
        </p>
      </div>

      {/* Success Message */}

      {saved && (
        <div className="bg-green-500/10 border border-green-500 rounded-xl p-5">
          <h3 className="font-semibold text-green-400">
            Settings Updated Successfully
          </h3>

          <p className="text-slate-400 text-sm">
            Your changes have been saved.
          </p>
        </div>
      )}

      {/* Company Information */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6">Company Information</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Company Name */}

          <div>
            <label className="text-slate-400">Company Name</label>

            <input
              value={settings.company_name}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_name: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />
          </div>

          {/* Company Email */}

          <div>
            <label className="text-slate-400">Company Email</label>

            <input
              value={settings.company_email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_email: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />
          </div>

          {/* Phone */}

          <div>
            <label className="text-slate-400">Company Phone</label>

            <input
              value={settings.company_phone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_phone: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />
          </div>

          {/* Website */}

          <div>
            <label className="text-slate-400">Company Website</label>

            <input
              value={settings.company_website}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  company_website: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />
          </div>
        </div>
      </div>

      {/* Regional Settings */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6">Regional Preferences</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="text-slate-400">Timezone</label>

            <select
              value={settings.timezone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  timezone: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            >
              <option>Asia/Kolkata</option>
              <option>UTC</option>
              <option>America/New_York</option>
              <option>Europe/London</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400">Currency</label>

            <select
              value={settings.currency}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  currency: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            >
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400">Language</label>

            <select
              value={settings.language}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  language: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>
      </div>

      {/* System Preferences */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6">System Preferences</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex items-center justify-between">
            <span>Email Notifications</span>

            <input
              type="checkbox"
              checked={settings.email_notifications}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  email_notifications: e.target.checked,
                })
              }
            />
          </div>

          <div className="flex items-center justify-between">
            <span>Maintenance Mode</span>

            <input
              type="checkbox"
              checked={settings.maintenance_mode}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  maintenance_mode: e.target.checked,
                })
              }
            />
          </div>

          <div>
            <label className="text-slate-400">Theme</label>

            <select
              value={settings.theme}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  theme: e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400">Session Timeout (Minutes)</label>

            <input
              type="number"
              value={settings.session_timeout}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  session_timeout: Number(e.target.value),
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />
          </div>
        </div>
      </div>

      {/* AI Integration Settings */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <span>🤖 AI Copilot Configuration</span>
        </h2>
        <div>
          <label className="text-slate-400">Gemini API Key</label>
          <input
            type="password"
            value={settings.gemini_api_key || ""}
            placeholder="Enter your Google Gemini API Key (e.g. AIzaSy...)"
            onChange={(e) =>
              setSettings({
                ...settings,
                gemini_api_key: e.target.value,
              })
            }
            className="w-full mt-2 bg-slate-800 rounded-xl p-3 border border-slate-700/50 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <p className="text-xs text-slate-550 mt-2">
            The Gemini API key is used by the AI Assistant to translate natural language queries into SQL and generate strategic insights in real-time.
          </p>
        </div>
      </div>

      {/* Save Button */}

      <div className="flex justify-end">
        <button
          onClick={saveSettings}
          disabled={saving}
          className="
            bg-blue-600
            hover:bg-blue-700
            disabled:opacity-50
            transition
            px-10
            py-3
            rounded-xl
            text-lg
            font-semibold
          "
        >
          {saving ? "Saving..." : "💾 Save Settings"}
        </button>
      </div>
    </div>
  );
}
