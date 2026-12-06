
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Filter,
  Mail,
  MapPin,
  RefreshCw,
  Search,
  UserRound,
  Users,
} from "lucide-react";
import { useAdminStore } from "./useAdminStore";
import UserData from "./userData";

const ROLE_META = {
  client: {
    label: "Client",
    className: "border-orange-200 bg-orange-50 text-orange-600",
    icon: Building2,
  },
  developer: {
    label: "Developer",
    className: "border-blue-200 bg-blue-50 text-blue-600",
    icon: UserRound,
  },
};

const FILTERS = [
  { key: "all", label: "All" },
  { key: "client", label: "Clients" },
  { key: "developer", label: "Developers" },
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
];

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const getRole = (user) => String(user?.role || "").toLowerCase();

const getStatus = (user) =>
  String(user?.status || "approved").toLowerCase();

function UserSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-32 rounded bg-slate-200" />
          <div className="h-2.5 w-24 rounded bg-slate-100" />
        </div>
      </div>
      <div className="mt-4 h-2.5 w-full rounded bg-slate-100" />
      <div className="mt-2 h-2.5 w-2/3 rounded bg-slate-100" />
    </div>
  );
}

function AllUser() {
  const {
    users,
    usersLoading,
    usersError,
    fetchUsers,
    fetchUserById,
    clearSelectedUser,
  } = useAdminStore();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const counts = useMemo(
    () => ({
      all: users.length,
      client: users.filter((user) => getRole(user) === "client").length,
      developer: users.filter((user) => getRole(user) === "developer").length,
      pending: users.filter((user) => getStatus(user) === "pending").length,
      approved: users.filter((user) => getStatus(user) === "approved").length,
    }),
    [users],
  );

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesFilter =
        filter === "all" ||
        getRole(user) === filter ||
        getStatus(user) === filter;

      if (!matchesFilter) return false;
      if (!query) return true;

      return [user.name, user.username, user.email, user.companyName]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query));
    });
  }, [users, filter, search]);

  const handleSelectUser = (user) => {
    setSelectedId(user._id);
    fetchUserById(user._id);
  };

  const handleBack = () => {
    setSelectedId(null);
    clearSelectedUser();
  };

  if (selectedId) {
    return <UserData userId={selectedId} onBack={handleBack} />;
  }

  const stats = [
    {
      label: "Total Users",
      value: counts.all,
      icon: Users,
      iconClass: "bg-blue-50 text-blue-600",
    },
    {
      label: "Clients",
      value: counts.client,
      icon: Building2,
      iconClass: "bg-orange-50 text-orange-500",
    },
    {
      label: "Developers",
      value: counts.developer,
      icon: UserRound,
      iconClass: "bg-indigo-50 text-indigo-600",
    },
  ];

  return (
    <div className="mx-5 space-y-5 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            All Users
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            Manage and explore clients and developers on your platform.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={usersLoading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md hover:shadow-blue-100/50 active:translate-y-0 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw
            size={14}
            className={`transition-transform duration-500 ${
              usersLoading ? "animate-spin" : "group-hover:rotate-180"
            }`}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60 sm:p-4"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 ease-out group-hover:rotate-6 group-hover:scale-110 ${stat.iconClass}`}
              >
                <Icon size={17} />
              </div>

              <div className="min-w-0">
                <p className="text-lg font-bold leading-none text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                  {stat.value}
                </p>

                <p className="mt-1 truncate text-[10px] font-medium text-slate-500 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            <Filter size={13} />
            Filter by role or status
          </span>

          {FILTERS.map((item) => {
            const isActive = filter === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-semibold transition-all duration-300 ease-out active:scale-95 ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-200"
                    : "border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-sm"
                }`}
              >
                {item.label}

                <span
                  className={`rounded-md px-1.5 py-0.5 text-[9px] transition-colors duration-300 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {counts[item.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors duration-300"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search users..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50/50 py-2.5 pl-9 pr-3 text-xs text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
          />
        </div>
      </div>

      {/* Loading */}
      {usersLoading && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <UserSkeleton key={index} />
          ))}
        </div>
      )}

      {/* Error */}
      {!usersLoading && usersError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-6 text-center">
          <p className="text-sm font-semibold text-rose-700">{usersError}</p>

          <button
            type="button"
            onClick={fetchUsers}
            className="mt-3 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-700 hover:shadow-md active:translate-y-0 active:scale-95"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!usersLoading && !usersError && filteredUsers.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 hover:scale-110 hover:rotate-6">
            <Users size={21} />
          </div>

          <h3 className="mt-3 text-sm font-bold text-slate-800">
            No users found
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Try changing the filter or search term.
          </p>
        </div>
      )}

      {/* User Cards */}
      {!usersLoading && !usersError && filteredUsers.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-700">
              User Directory
              <span className="ml-2 font-medium text-slate-400">
                {filteredUsers.length} results
              </span>
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredUsers.map((user) => {
              const meta = ROLE_META[getRole(user)] || ROLE_META.developer;
              const RoleIcon = meta.icon;
              const isPending =
                String(user.status || "").toLowerCase() === "pending";

              const subtitle =
                getRole(user) === "client"
                  ? user.companyName || user.industry || "No company added"
                  : Array.isArray(user.skills) && user.skills.length
                    ? user.skills.slice(0, 3).join(", ")
                    : "No skills listed";

              return (
                <button
                  key={user._id}
                  type="button"
                  onClick={() => handleSelectUser(user)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-300 ease-out hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/60 active:scale-[0.99]"
                >
                  {/* User identity */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-50 text-blue-600 transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-blue-300 group-hover:ring-4 group-hover:ring-blue-50">
                        {user.avatarUrl ? (
                          <img
                            src={user.avatarUrl}
                            alt={user.name || "User"}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <RoleIcon size={18} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-slate-800 transition-colors duration-300 group-hover:text-blue-600">
                          {user.name || user.username || "Unnamed user"}
                        </h3>

                        <p className="truncate text-[11px] text-slate-400 transition-colors duration-300 group-hover:text-slate-500">
                          {user.username ? `@${user.username}` : "No username"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-semibold transition-all duration-300 group-hover:scale-105 ${meta.className}`}
                      >
                        <RoleIcon size={10} />
                        {meta.label}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-semibold ${
                          isPending
                            ? "border-amber-200 bg-amber-50 text-amber-700"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${
                            isPending ? "bg-amber-500" : "bg-emerald-500"
                          }`}
                        />
                        {isPending ? "Pending" : "Approved"}
                      </span>
                    </div>
                  </div>

                  {/* User details */}
                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                    <div className="flex min-w-0 items-center gap-2 text-[11px] text-slate-500">
                      <Mail
                        size={13}
                        className="shrink-0 text-slate-400 transition-colors duration-300 group-hover:text-blue-500"
                      />
                      <span className="truncate">
                        {user.email || "No email"}
                      </span>
                    </div>

                    <div className="flex min-w-0 items-center gap-2 text-[11px] text-slate-500">
                      <MapPin
                        size={13}
                        className="shrink-0 text-slate-400 transition-colors duration-300 group-hover:text-blue-500"
                      />
                      <span className="truncate">{subtitle}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[10px] text-slate-400 transition-colors duration-300 group-hover:text-slate-500">
                      Joined {formatDate(user.createdAt)}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600">
                      View details
                      <ArrowRight
                        size={12}
                        className="transition-transform duration-300 ease-out group-hover:translate-x-1.5"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default AllUser;
