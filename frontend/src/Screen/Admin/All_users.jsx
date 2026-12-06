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

function UserSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 w-32 rounded bg-slate-200" />
          <div className="h-3 w-44 rounded bg-slate-100" />
        </div>
      </div>
      <div className="mt-4 h-3 w-full rounded bg-slate-100" />
      <div className="mt-2 h-3 w-2/3 rounded bg-slate-100" />
    </div>
  );
}

function AllUsers() {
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
      client: users.filter((user) => user.role === "client").length,
      developer: users.filter((user) => user.role === "developer").length,
    }),
    [users]
  );

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesRole = filter === "all" || user.role === filter;
      if (!matchesRole) return false;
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

  return (
    <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            <Users size={14} />
            User directory
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            All Users
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Browse every client and developer on the platform.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          className="inline-flex cursor-pointer items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 active:scale-95 sm:self-auto"
        >
          <RefreshCw size={14} />
          Refresh
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          {
            label: "Total users",
            value: counts.all,
            icon: Users,
            className: "border-indigo-100 bg-indigo-50 text-indigo-600",
          },
          {
            label: "Clients",
            value: counts.client,
            icon: Building2,
            className: "border-orange-100 bg-orange-50 text-orange-600",
          },
          {
            label: "Developers",
            value: counts.developer,
            icon: UserRound,
            className: "border-blue-100 bg-blue-50 text-blue-600",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${stat.className}`}
            >
              <stat.icon size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold leading-none text-slate-900">
                {stat.value}
              </p>
              <p className="mt-1 truncate text-[10px] font-semibold text-slate-500">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <Filter size={12} />
            Filter
          </span>
          {FILTERS.map((item) => {
            const isActive = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-bold transition-all duration-300 active:scale-95 ${
                  isActive
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                {item.label}
                <span
                  className={`rounded px-1.5 py-0.5 text-[9px] ${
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

        <div className="relative w-full lg:w-72">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name, email, company..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-700 placeholder-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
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
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-bold text-rose-700">{usersError}</p>
          <button
            type="button"
            onClick={fetchUsers}
            className="mt-3 cursor-pointer rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {!usersLoading && !usersError && filteredUsers.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
            <Users size={23} />
          </div>
          <h3 className="mt-3 text-sm font-bold text-slate-800">
            No users found
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Try a different filter or search term.
          </p>
        </div>
      )}

      {/* Users grid */}
      {!usersLoading && !usersError && filteredUsers.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredUsers.map((user) => {
            const meta = ROLE_META[user.role] || ROLE_META.developer;
            const RoleIcon = meta.icon;
            const subtitle =
              user.role === "client"
                ? user.companyName || user.industry || "No company added"
                : Array.isArray(user.skills) && user.skills.length
                  ? user.skills.slice(0, 3).join(", ")
                  : "No skills listed";

            return (
              <button
                key={user._id}
                type="button"
                onClick={() => handleSelectUser(user)}
                className="group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-indigo-50 text-indigo-600">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl}
                          alt={user.name || "User"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <RoleIcon size={19} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
                        {user.name || user.username || "Unnamed user"}
                      </h3>
                      <p className="truncate text-[11px] text-slate-400">
                        {user.username ? `@${user.username}` : "No username"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-bold ${meta.className}`}
                  >
                    <RoleIcon size={10} />
                    {meta.label}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
                  <p className="flex items-center gap-1.5 truncate text-[11px] text-slate-500">
                    <Mail size={12} className="shrink-0 text-slate-400" />
                    {user.email || "No email"}
                  </p>
                  <p className="flex items-center gap-1.5 truncate text-[11px] text-slate-500">
                    <MapPin size={12} className="shrink-0 text-slate-400" />
                    {subtitle}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">
                    Joined {formatDate(user.createdAt)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
                    View
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AllUsers;
