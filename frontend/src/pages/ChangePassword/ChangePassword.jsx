import { useState } from "react";
import { changePassword } from "../../services/profileService";

export default function ChangePassword() {

  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);

  async function handleSubmit() {

    if (
      form.new_password !== form.confirm_password
    ) {
      alert("New passwords do not match.");
      return;
    }

    if (form.new_password.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    try {

      setLoading(true);

      const result = await changePassword({
        current_password: form.current_password,
        new_password: form.new_password,
      });

      alert(result.message);

      if (result.success) {
        setForm({
          current_password: "",
          new_password: "",
          confirm_password: "",
        });
      }

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Unable to change password."
      );

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold">
          Change Password
        </h1>

        <p className="text-slate-400 mt-2">
          Update your account password securely.
        </p>

      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 max-w-2xl">

        <div className="space-y-6">

          <div>

            <label className="text-slate-400">
              Current Password
            </label>

            <input
              type="password"
              value={form.current_password}
              onChange={(e)=>
                setForm({
                  ...form,
                  current_password:e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />

          </div>

          <div>

            <label className="text-slate-400">
              New Password
            </label>

            <input
              type="password"
              value={form.new_password}
              onChange={(e)=>
                setForm({
                  ...form,
                  new_password:e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />

          </div>

          <div>

            <label className="text-slate-400">
              Confirm Password
            </label>

            <input
              type="password"
              value={form.confirm_password}
              onChange={(e)=>
                setForm({
                  ...form,
                  confirm_password:e.target.value,
                })
              }
              className="w-full mt-2 bg-slate-800 rounded-xl p-3"
            />

          </div>

          <div className="flex justify-end">

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold"
            >
              {loading
                ? "Updating..."
                : "🔒 Change Password"}
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}