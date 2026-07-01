import { useEffect, useState } from "react";
import {
  getProfile,
  updateProfile,
} from "../../services/profileService";

export default function Profile() {
  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    role_name: "",
    department: "",
    created_at: "",
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await getProfile();
        setUser(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadProfile();
  }, []);

  async function handleSave() {
    try {
      const result = await updateProfile(user);
      alert(result.message);
    } catch (error) {
      console.error(error);
      alert("Unable to update profile.");
    }
  }

  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          My Profile
        </h1>

        <p className="text-slate-400 mt-2">
          Manage your account information.
        </p>
      </div>

      {/* Card */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8">

        <div className="flex flex-col lg:flex-row gap-10">

          {/* Avatar */}
          <div className="flex justify-center">
            <div className="w-40 h-40 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-5xl font-bold text-white">
              {user.first_name
                ? user.first_name.charAt(0).toUpperCase()
                : "M"}
            </div>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">

            {/* First Name */}
            <div>
              <label className="text-slate-400">
                First Name
              </label>

              <input
                value={user.first_name}
                onChange={(e) =>
                  setUser({
                    ...user,
                    first_name: e.target.value,
                  })
                }
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-white"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="text-slate-400">
                Last Name
              </label>

              <input
                value={user.last_name}
                onChange={(e) =>
                  setUser({
                    ...user,
                    last_name: e.target.value,
                  })
                }
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-slate-400">
                Email
              </label>

              <input
                value={user.email}
                readOnly
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-slate-400"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-slate-400">
                Phone
              </label>

              <input
                value={user.phone_number || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    phone_number: e.target.value,
                  })
                }
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-white"
              />
            </div>

            {/* Role */}
            <div>
              <label className="text-slate-400">
                Role
              </label>

              <input
                value={user.role_name}
                readOnly
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-slate-400"
              />
            </div>

            {/* Department */}
            <div>
              <label className="text-slate-400">
                Department
              </label>

              <input
                value={user.department || ""}
                onChange={(e) =>
                  setUser({
                    ...user,
                    department: e.target.value,
                  })
                }
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-white"
              />
            </div>

            {/* Joined */}
            <div className="md:col-span-2">
              <label className="text-slate-400">
                Joined
              </label>

              <input
                value={
                  user.created_at
                    ? new Date(
                        user.created_at
                      ).toLocaleDateString()
                    : ""
                }
                readOnly
                className="w-full mt-2 bg-slate-800 rounded-xl p-3 text-slate-400"
              />
            </div>

          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-8">
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-xl font-semibold"
          >
            💾 Save Profile
          </button>
        </div>

      </div>
    </div>
  );
}