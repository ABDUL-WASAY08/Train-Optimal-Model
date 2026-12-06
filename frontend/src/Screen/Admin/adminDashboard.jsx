import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  FolderKanban,
  Mail,
  RefreshCw,
  UserCheck,
  UserRound,
  UserX,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import DummyBadge from "../../Components/DummyBadge";
import { useAuthStore } from "../../zustand/useAuthStore";
import RejectUserDialog from "./RejectUserDialog";
import { useAdminStore } from "./useAdminStore";

const getRole = (user) => String(user?.role || "").toLowerCase();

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

function AdminDashboard({ onNavigate }) {
  const { user } = useAuthStore();
  const {
    users,
    usersLoading,
    usersError,
    fetchUsers,
    approveUser,
    rejectUser,
    actionUserId,
  } = useAdminStore();

  const [rejectTarget, setRejectTarget] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const counts = useMemo(() => {
    return users.reduce(
      (acc, item) => {
        const role = getRole(item);
        if (role === "client") acc.clients += 1;
        if (role === "developer") acc.developers += 1;
        return acc;
      },
      { clients: 0, developers: 0 },
    );
  }, [users]);

  const pendingUsers = useMemo(
    () =>
      users.filter(
        (item) => String(item.status || "").toLowerCase() === "pending",
      ),
    [users],
  );

  const scrollToApprovals = () => {
    document
      .getElementById("pending-approvals")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const quickActions = [
    {
      label: "Manage Users",
      description: "Browse and inspect accounts",
      icon: Users,
      onClick: () => onNavigate?.("Users"),
    },
    {
      label: "Review Approvals",
      description: "Approve newly created accounts",
      icon: UserCheck,
      onClick: scrollToApprovals,
    },
    {
      label: "View Projects",
      description: "Oversee work in progress",
      icon: FolderKanban,
      onClick: () => onNavigate?.("Projects"),
    },
    {
      label: "Pending Payments",
      description: "Track payouts and escrow",
      icon: CreditCard,
      onClick: () => onNavigate?.("Payments"),
    },
  ];

  const stats = [
    {
      label: "Total users",
      value: usersLoading ? "…" : users.length,
      icon: Users,
      accent: "border-indigo-100 bg-indigo-50 text-indigo-600",
      dummy: false,
    },
    {
      label: "Clients",
      value: usersLoading ? "…" : counts.clients,
      icon: Building2,
      accent: "border-orange-100 bg-orange-50 text-orange-600",
      dummy: false,
    },
    {
      label: "Developers",
      value: usersLoading ? "…" : counts.developers,
      icon: UserRound,
      accent: "border-blue-100 bg-blue-50 text-blue-600",
      dummy: false,
    },
    {
      label: "Projects in progress",
      value: 12,
      icon: FolderKanban,
      accent: "border-emerald-100 bg-emerald-50 text-emerald-600",
      dummy: true,
    },
    {
      label: "Pending payments",
      value: 5,
      icon: CreditCard,
      accent: "border-rose-100 bg-rose-50 text-rose-600",
      dummy: true,
    },
  ];

  const handleApprove = async (account) => {
    const result = await approveUser(account._id);
    if (result.success) {
      toast.success(
        `${account.name || account.username || "User"} approved successfully`,
      );
    } else {
      toast.error(result.error);
    }
  };

  const handleRejectConfirm = async (reason) => {
    if (!rejectTarget) return;

    const result = await rejectUser(rejectTarget._id, reason);
    if (result.success) {
      toast.success(
        `${rejectTarget.name || rejectTarget.username || "User"} rejected and data removed`,
      );
      setRejectTarget(null);
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="mx-10  space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Platform overview and quick insights.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
          <p className="text-xs font-bold text-slate-800">
            {user?.name || "Administrator"}
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
            <Mail size={12} />
            {user?.email || "No email"}
          </p>
        </div>
      </div>

      {/* Quick actions */}
      <section>
        <h2 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Quick actions
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className="group flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <action.icon size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-800 transition-colors group-hover:text-indigo-600">
                  {action.label}
                </p>
                <p className="truncate text-[10px] text-slate-500">
                  {action.description}
                </p>
              </div>
              <ArrowRight
                size={14}
                className="shrink-0 text-slate-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-indigo-500"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section>
        <h2 className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Overview
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border ${stat.accent}`}
                >
                  <stat.icon size={17} />
                </div>
                {stat.dummy && <DummyBadge />}
              </div>
              <p className="mt-3 text-2xl font-extrabold leading-none text-slate-900">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pending approvals */}
      <section
        id="pending-approvals"
        className="scroll-mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <UserCheck size={16} className="text-indigo-600" />
              <h2 className="text-sm font-bold text-slate-900">
                Pending user approvals
              </h2>
              {!usersLoading && (
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                  {pendingUsers.length}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              New accounts awaiting admin review. Approve to confirm access or
              reject to remove the account and its data.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchUsers}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[11px] font-bold text-slate-600 transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 active:scale-95"
          >
            <RefreshCw size={13} />
            Refresh
          </button>
        </div>

        {usersLoading && (
          <div className="space-y-3 p-5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex animate-pulse items-center gap-3"
              >
                <div className="h-9 w-9 rounded-full bg-slate-200" />
                <div className="h-3 w-40 rounded bg-slate-200" />
                <div className="ml-auto h-7 w-20 rounded bg-slate-100" />
              </div>
            ))}
          </div>
        )}

        {!usersLoading && usersError && (
          <div className="p-6 text-center">
            <p className="text-sm font-bold text-rose-700">{usersError}</p>
            <button
              type="button"
              onClick={fetchUsers}
              className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
            >
              <RefreshCw size={13} />
              Try again
            </button>
          </div>
        )}

        {!usersLoading && !usersError && pendingUsers.length === 0 && (
          <div className="flex flex-col items-center gap-2 px-5 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-sm font-bold text-slate-800">
              No pending approvals
            </p>
            <p className="text-xs text-slate-500">
              Every account has been approved for now.
            </p>
          </div>
        )}

        {!usersLoading && !usersError && pendingUsers.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-3">User name</th>
                  <th className="px-5 py-3">User role</th>
                  <th className="px-5 py-3">User email</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingUsers.map((account) => {
                  const meta =
                    ROLE_META[getRole(account)] || ROLE_META.developer;
                  const RoleIcon = meta.icon;

                  return (
                    <tr
                      key={account._id}
                      className="border-b border-slate-100 last:border-0 transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-indigo-50 text-indigo-600">
                            {account.avatarUrl ? (
                              <img
                                src={account.avatarUrl}
                                alt={account.name || "User"}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <RoleIcon size={15} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-800">
                              {account.name ||
                                account.username ||
                                "Unnamed user"}
                            </p>
                            {account.username && (
                              <p className="truncate text-[10px] text-slate-400">
                                @{account.username}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-bold ${meta.className}`}
                        >
                          <RoleIcon size={10} />
                          {meta.label}
                        </span>
                      </td>

                      <td className="px-5 py-3">
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <Mail size={12} className="shrink-0 text-slate-400" />
                          {account.email || "No email"}
                        </span>
                      </td>

                      <td className="px-5 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          Pending
                        </span>
                      </td>

                      <td className="px-5 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleApprove(account)}
                            disabled={actionUserId === account._id}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-[10px] font-bold text-white shadow-sm shadow-indigo-200 transition-all duration-300 hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <UserCheck size={12} />
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => setRejectTarget(account)}
                            disabled={actionUserId === account._id}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-[10px] font-bold text-rose-600 transition-all duration-300 hover:bg-rose-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <UserX size={12} />
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {rejectTarget && (
        <RejectUserDialog
          user={rejectTarget}
          onClose={() => setRejectTarget(null)}
          onConfirm={handleRejectConfirm}
          processing={actionUserId === rejectTarget._id}
        />
      )}
    </div>
  );
}

export default AdminDashboard;
