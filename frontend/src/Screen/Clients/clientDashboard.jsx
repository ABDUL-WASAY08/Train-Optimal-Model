
import { useEffect } from "react";
import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock3,
  CreditCard,
  FolderKanban,
  Globe,
  Mail,
  Plus,
  RefreshCw,
  Sparkles,
  User2,
  Wallet,
} from "lucide-react";

import { useAuthStore } from "../../zustand/useAuthStore";
import { useClientStore } from "./useClientStore";
import DummyBadge from "../../Components/DummyBadge";

const ACTIVE_PROJECTS = [
  {
    title: "AI Chatbot Integration",
    client: "Nimbus Labs",
    progress: 68,
    budget: "$8,500",
    due: "12 days left",
  },
  {
    title: "Landing Page Redesign",
    client: "Pixel Forge",
    progress: 42,
    budget: "$3,200",
    due: "20 days left",
  },
  {
    title: "Mobile App MVP",
    client: "Orbit Health",
    progress: 85,
    budget: "$12,000",
    due: "5 days left",
  },
];

const PAYMENT_META = {
  Paid: {
    className: "border-emerald-100 bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  Pending: {
    className: "border-orange-100 bg-orange-50 text-orange-700",
    dot: "bg-orange-400",
  },
  Overdue: {
    className: "border-rose-100 bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
  },
};

const PAYMENTS = [
  {
    invoice: "INV-2041",
    project: "AI Chatbot Integration",
    amount: "$4,250",
    date: "Dec 02, 2026",
    status: "Paid",
  },
  {
    invoice: "INV-2042",
    project: "Landing Page Redesign",
    amount: "$1,600",
    date: "Dec 08, 2026",
    status: "Pending",
  },
  {
    invoice: "INV-2043",
    project: "Mobile App MVP",
    amount: "$6,000",
    date: "Nov 28, 2026",
    status: "Overdue",
  },
  {
    invoice: "INV-2044",
    project: "API Rate Limiting",
    amount: "$900",
    date: "Dec 15, 2026",
    status: "Pending",
  },
];

const QUICK_ACTIONS = [
  {
    label: "Post a Project",
    target: "Create Project",
    icon: Plus,
    color:
      "border-blue-100 bg-blue-50/70 text-blue-600 hover:border-blue-200 hover:bg-blue-50",
  },
  {
    label: "Model Marketplace",
    target: "Model Marketplace",
    icon: Sparkles,
    color:
      "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600",
  },
  {
    label: "Browse Developers",
    target: "Developer Market",
    icon: User2,
    color:
      "border-blue-100 bg-blue-50/70 text-blue-600 hover:border-blue-200 hover:bg-blue-50",
  },
  {
    label: "Company Profile",
    target: "Accounts",
    icon: Globe,
    color:
      "border-emerald-100 bg-emerald-50/60 text-emerald-700 hover:border-emerald-200 hover:bg-emerald-50",
  },
];

const STAT_COLORS = {
  blue: {
    icon: "bg-blue-50 text-blue-600",
    border: "hover:border-blue-200",
    line: "bg-blue-500",
    value: "group-hover:text-blue-600",
  },
  orange: {
    icon: "bg-orange-50 text-orange-500",
    border: "hover:border-orange-200",
    line: "bg-orange-400",
    value: "group-hover:text-orange-600",
  },
  violet: {
    icon: "bg-violet-50 text-violet-600",
    border: "hover:border-violet-200",
    line: "bg-violet-500",
    value: "group-hover:text-violet-600",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-600",
    border: "hover:border-emerald-200",
    line: "bg-emerald-500",
    value: "group-hover:text-emerald-600",
  },
  rose: {
    icon: "bg-rose-50 text-rose-500",
    border: "hover:border-rose-200",
    line: "bg-rose-400",
    value: "group-hover:text-rose-600",
  },
};

function getProgressColor(progress) {
  if (progress <= 30) {
    return {
      bar: "bg-orange-400",
      text: "text-orange-600",
    };
  }

  if (progress <= 80) {
    return {
      bar: "bg-blue-500",
      text: "text-blue-600",
    };
  }

  return {
    bar: "bg-emerald-500",
    text: "text-emerald-600",
  };
}

function ClientDashboard({ onNavigate }) {
  const { user } = useAuthStore();
  const { projects, projectsLoading, fetchMyProjects } = useClientStore();

  useEffect(() => {
    fetchMyProjects();
  }, [fetchMyProjects]);

  const goTo = (target) => {
    if (typeof onNavigate === "function") {
      onNavigate(target);
    }
  };

  const openProjects = projects.filter(
    (project) => (project?.status || "pending") === "pending"
  ).length;

  const stats = [
    {
      label: "Active Projects",
      value: "6",
      icon: FolderKanban,
      color: "blue",
      dummy: true,
      description: "Projects currently in motion",
    },
    {
      label: "Open Projects",
      value: projectsLoading ? "—" : openProjects,
      icon: Clock3,
      color: "orange",
      dummy: false,
      description: "Awaiting developer bids",
    },
    {
      label: "Pending Bids",
      value: "12",
      icon: Briefcase,
      color: "violet",
      dummy: true,
      description: "Bids ready for review",
    },
    {
      label: "Completed Projects",
      value: "18",
      icon: CheckCircle2,
      color: "emerald",
      dummy: true,
      description: "Delivered successfully",
    },
    {
      label: "Total Spent",
      value: "$24,500",
      icon: Wallet,
      color: "rose",
      dummy: true,
      description: "Across all projects",
    },
  ];

  return (
    <main className="min-h-screen w-full bg-slate-50 px-4 py-5 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1500px]">
        <header className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Workspace
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Welcome back,{" "}
              <span className="font-semibold text-slate-700">
                {user?.name || user?.username || "Client"}
              </span>
              . Here's your project overview.
            </p>

            <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
              <Mail size={13} />
              {user?.email || "No email"}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 sm:self-center">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold capitalize text-emerald-700">
              {user?.role || "Client"} Account
            </span>
          </div>
        </header>

        {/* COMPANY STRIP */}
        <section className="mb-5 flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-blue-100 bg-blue-50 text-blue-600">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user?.name || "User"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User2 size={22} />
              )}
            </div>

            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                <Sparkles size={11} />
                Company Workspace
              </span>

              <h2 className="mt-0.5 truncate text-base font-bold text-slate-800 transition-colors hover:text-blue-600">
                {user?.companyName || user?.name || "Your Company"}
              </h2>

              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                <Globe size={12} />
                <span className="truncate">
                  {user?.companyWebsite || "Website not added yet"}
                </span>
              </p>
            </div>
          </div>

          <span className="hidden rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium capitalize text-slate-500 sm:block">
            Client Account
          </span>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const colors = STAT_COLORS[stat.color];

            return (
              <article
                key={stat.label}
                style={{ animationDelay: `${index * 60}ms` }}
                className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${colors.border}`}
              >
                <div
                  className={`absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${colors.line}`}
                />

                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`rounded-lg p-2 transition-all duration-300 group-hover:scale-110 ${colors.icon}`}
                  >
                    <Icon size={18} />
                  </div>

                  {stat.dummy && <DummyBadge />}
                </div>

                <p className="text-xs font-medium text-slate-500 transition-colors group-hover:text-slate-700">
                  {stat.label}
                </p>

                <h2
                  className={`mt-1.5 text-2xl font-bold tracking-tight text-slate-800 transition-colors duration-300 ${colors.value}`}
                >
                  {stat.value}
                </h2>

                <p className="mt-1.5 text-[10px] text-slate-400">
                  {stat.description}
                </p>
              </article>
            );
          })}
        </section>

        {/* QUICK ACTIONS */}
        <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles size={16} className="text-blue-600" />

            <h2 className="text-sm font-bold text-slate-800">
              Quick Actions
            </h2>

            <span className="text-[11px] text-slate-400">
              Jump straight to a section
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;

              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => goTo(action.target)}
                  className={`group flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.98] ${action.color}`}
                >
                  <Icon
                    size={17}
                    className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                  />

                  <span className="truncate text-xs font-semibold transition-colors">
                    {action.label}
                  </span>

                  <ArrowRight
                    size={13}
                    className="ml-auto shrink-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* MAIN GRID */}
        <section className="mt-5 grid grid-cols-1 items-start gap-4 xl:grid-cols-2">

          {/* ACTIVE PROJECTS */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <FolderKanban size={17} className="text-blue-600" />

                  <h2 className="text-sm font-bold text-slate-800">
                    Active Projects
                  </h2>

                  <DummyBadge />
                </div>

                <p className="mt-1 text-[11px] text-slate-400">
                  Projects currently in progress
                </p>
              </div>

              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-600">
                {ACTIVE_PROJECTS.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {ACTIVE_PROJECTS.map((project) => {
                const progressColor = getProgressColor(project.progress);

                return (
                  <article
                    key={project.title}
                    className="group rounded-lg border border-slate-100 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/30 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600 transition-colors group-hover:bg-blue-100">
                          <FolderKanban size={16} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-xs font-bold text-slate-700 transition-colors group-hover:text-blue-600">
                            {project.title}
                          </h3>

                          <p className="mt-1 text-[10px] text-slate-400">
                            {project.client}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <DummyBadge />

                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-[9px] font-semibold text-blue-600">
                          <RefreshCw size={9} />
                          In Progress
                        </span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between text-[10px] font-semibold">
                        <span className="text-slate-400">Progress</span>

                        <span className={progressColor.text}>
                          {project.progress}%
                        </span>
                      </div>

                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${progressColor.bar}`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Wallet size={12} className="text-slate-400" />
                          <span className="text-[11px] font-bold text-slate-700">
                            {project.budget}
                          </span>
                        </div>

                        <div className="flex items-center gap-1">
                          <CalendarClock size={12} className="text-slate-400" />
                          <span className="text-[10px] text-slate-500">
                            {project.due}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => goTo("My Projects")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1.5 text-[10px] font-bold text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white active:scale-95"
                      >
                        View
                        <ArrowRight
                          size={11}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* PAYMENT STATUS */}
          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <CreditCard size={17} className="text-emerald-600" />

                  <h2 className="text-sm font-bold text-slate-800">
                    Payment Status
                  </h2>

                  <DummyBadge />
                </div>

                <p className="mt-1 text-[11px] text-slate-400">
                  Invoices and their current state
                </p>
              </div>

              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                {PAYMENTS.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {PAYMENTS.map((payment) => {
                const meta =
                  PAYMENT_META[payment.status] || PAYMENT_META.Pending;

                return (
                  <article
                    key={payment.invoice}
                    className="group rounded-lg border border-slate-100 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/30 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <div className="rounded-lg bg-slate-50 p-2 text-slate-500 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
                          <CreditCard size={16} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="truncate text-xs font-bold text-slate-700 transition-colors group-hover:text-blue-600">
                            {payment.project}
                          </h3>

                          <p className="mt-1 text-[10px] text-slate-400">
                            {payment.invoice} · {payment.date}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <DummyBadge />

                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-semibold ${meta.className}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${meta.dot}`}
                          />
                          {payment.status}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-[10px] font-medium text-slate-400">
                        Invoice amount
                      </span>

                      <span className="text-sm font-bold text-slate-800 transition-colors group-hover:text-blue-600">
                        {payment.amount}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ClientDashboard;
