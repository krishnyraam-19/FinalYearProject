

"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Users, Search } from "lucide-react";

interface UserProfile {
  _id: string;
  fname: string;
  lname: string;
  email: string;
  phone: string | number;
  role: string;
  status?: string;
  createdAt?: string;
}

export default function AdminUserManagement() {

  const { data: session, status } = useSession();

  const [users, setUsers] = useState<UserProfile[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Common styling
  const inputClass =
    "rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400";

  const cardClass =
    "rounded-xl border border-white/10 bg-white/5 p-5";

  // Fetch all registered users and volunteers
  const fetchUsers = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/adminUsers", {
        cache: "no-store",
      });

      const data = await res.json();

      if (res.ok) {
        setUsers(data);
      } else {
        setMessage(data.message || "Failed to load users.");
      }

    } catch {
      setMessage("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  // Load users when the administrator opens the page
  useEffect(() => {
    if (status === "authenticated" &&
        session?.user?.role === "admin") {
      fetchUsers();
    }
  }, [status, session?.user?.role]);

  // Search and filter users
  const filteredUsers = users.filter((user) => {

    const keyword = search.toLowerCase().trim();

    const fullName =
      `${user.fname} ${user.lname}`.toLowerCase();

    const matchesSearch =
      fullName.includes(keyword) ||
      user.email.toLowerCase().includes(keyword) ||
      String(user.phone ?? "").includes(keyword);

    const matchesRole =
      roleFilter === "all" ||
      user.role === roleFilter;

    const matchesStatus =
      statusFilter === "all" ||
      (user.status || "active") === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  // Suspend or activate an account
  const updateStatus = async (user: UserProfile) => {

    const newStatus =
      user.status === "suspended" ? "active" : "suspended";

    const action =
      newStatus === "suspended" ? "suspend" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.fname}'s account?`
    );

    if (!confirmed) return;

    setUpdating(true);
    setMessage("");

    try {

      const res = await fetch(`/api/adminUsers/${user._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Account status updated successfully.");
        await fetchUsers();
      } else {
        setMessage(data.message || "Update failed.");
      }

    } catch {
      setMessage("Unable to update account.");
    } finally {
      setUpdating(false);
    }
  };

  // Clear search and filters
  const clearFilters = () => {
    setSearch("");
    setRoleFilter("all");
    setStatusFilter("all");
  };

  // Check session
  if (status === "loading") {
    return <p className="p-10 text-center">Loading...</p>;
  }

  // Restrict access to administrators
  if (session?.user?.role !== "admin") {
    return (
      <p className="p-10 text-center text-red-400">
        Access Denied. Administrators only.
      </p>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 flex items-center gap-3">

          <Users className="h-8 w-8 text-emerald-400" />

          <div>
            <h1 className="text-3xl font-black">
              User Management
            </h1>

            <p className="text-sm text-slate-400">
              Manage registered users and volunteers.
            </p>
          </div>

        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">

          <div className={cardClass}>
            <p className="text-sm text-slate-400">
              Total Accounts
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              {users.length}
            </h2>
          </div>

          <div className={cardClass}>
            <p className="text-sm text-slate-400">
              Users
            </p>
            <h2 className="mt-2 text-3xl font-bold text-blue-400">
              {users.filter(u => u.role === "user").length}
            </h2>
          </div>

          <div className={cardClass}>
            <p className="text-sm text-slate-400">
              Volunteers
            </p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-400">
              {users.filter(u => u.role === "volunteer").length}
            </h2>
          </div>

          <div className={cardClass}>
            <p className="text-sm text-slate-400">
              Suspended
            </p>
            <h2 className="mt-2 text-3xl font-bold text-red-400">
              {users.filter(u => u.status === "suspended").length}
            </h2>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">

          <div className="relative min-w-[220px] flex-1">

            <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email or phone"
              className={`${inputClass} w-full pl-10`}
            />

          </div>

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Roles</option>
            <option value="user">User</option>
            <option value="volunteer">Volunteer</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>

          <button
            onClick={clearFilters}
            className="cursor-pointer rounded-xl bg-slate-700 px-5 py-3 text-sm font-bold transition hover:bg-slate-600"
          >
            Clear
          </button>

        </div>

        {/* Message */}
        {message && (
          <p className="mb-5 rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
            {message}
          </p>
        )}

        <p className="mb-4 text-sm text-slate-400">
          Showing {filteredUsers.length} of {users.length} accounts
        </p>

        {/* User Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5">

          {loading ? (
            <p className="p-10 text-center text-slate-400">
              Loading users...
            </p>
          ) : filteredUsers.length === 0 ? (
            <p className="p-10 text-center text-slate-400">
              No accounts found.
            </p>
          ) : (

            <table className="w-full whitespace-nowrap text-left text-sm">

              <thead className="bg-slate-900 text-slate-400">

                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Registered Date</th>
                  <th className="p-4">Action</th>
                </tr>

              </thead>

              <tbody className="divide-y divide-white/10">

                {filteredUsers.map((user) => (

                  <tr
                    key={user._id}
                    className="transition hover:bg-white/5"
                  >

                    <td className="p-4 font-bold">
                      {user.fname} {user.lname}
                    </td>

                    <td className="p-4 text-slate-300">
                      {user.email}
                    </td>

                    <td className="p-4 text-slate-300">
                      {user.phone || "N/A"}
                    </td>

                    <td className="p-4 capitalize">
                      {user.role}
                    </td>

                    <td className="p-4">

                      <span className={
                        user.status === "suspended"
                          ? "font-bold text-red-400"
                          : "font-bold text-emerald-400"
                      }>
                        {user.status === "suspended"
                          ? "Suspended"
                          : "Active"}
                      </span>

                    </td>

                    <td className="p-4 text-slate-400">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-GB")
                        : "N/A"}
                    </td>

                    <td className="p-4">

                      <button
                        onClick={() => updateStatus(user)}
                        disabled={updating}
                        className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition disabled:opacity-50 ${
                          user.status === "suspended"
                            ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                            : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                        }`}
                      >
                        {user.status === "suspended"
                          ? "Activate"
                          : "Suspend"}
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </section>
  );
}
