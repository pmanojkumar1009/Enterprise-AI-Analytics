import { useEffect, useState } from "react";
import { getAllUsers } from "../../services/adminService";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchUsers() {
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-white">
          User Management
        </h1>

        <p className="text-slate-400 mt-2">
          Manage all approved users in the organization.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800">

            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Role</th>
              <th className="p-4 text-left">Department</th>
              <th className="p-4 text-left">Company</th>
              <th className="p-4 text-left">Status</th>
            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td
                  colSpan="6"
                  className="text-center p-8"
                >
                  Loading...
                </td>
              </tr>

            ) : users.length === 0 ? (

              <tr>
                <td
                  colSpan="6"
                  className="text-center p-8 text-slate-400"
                >
                  No users found.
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
                    {user.role}
                  </td>

                  <td className="p-4">
                    {user.department || "-"}
                  </td>

                  <td className="p-4">
                    {user.company_name || "-"}
                  </td>

                  <td className="p-4">

                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                      {user.status}
                    </span>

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