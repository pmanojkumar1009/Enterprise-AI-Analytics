import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchPendingUsers() {
    try {
      const response = await api.get("/admin/pending-users");
      setUsers(response.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  async function approveUser(userId) {
    try {
      await api.put(`/admin/approve/${userId}`, {
        role_id: 3,
        department: "Analytics",
        company_name: "Enterprise AI",
      });

      fetchPendingUsers();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Pending User Requests
        </h1>

        <p className="text-slate-400 mt-2">
          Approve new users before they can access the platform.
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">

        <table className="w-full">

          <thead className="bg-slate-800">

            <tr>

              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Action</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-8"
                >
                  Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-8 text-slate-400"
                >
                  No pending users.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.user_id}
                  className="border-t border-slate-800"
                >
                  <td className="p-4">
                    {user.first_name} {user.last_name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">
                    {user.phone_number}
                  </td>

                  <td className="p-4">
                    <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
                      {user.status}
                    </span>
                  </td>

                  <td className="p-4 text-center">

                    <button
                      onClick={() =>
                        approveUser(user.user_id)
                      }
                      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition"
                    >
                      Approve
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}