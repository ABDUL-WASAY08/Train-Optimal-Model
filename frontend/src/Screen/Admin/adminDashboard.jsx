import {
  FileText,
  FolderKanban,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useAuthStore } from "../../zustand/useAuthStore";

function AdminDashboard() {
  const { user } = useAuthStore();

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="mb-2 inline-flex items-center gap-2 rounded-md border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[2px] text-indigo-600">
          <ShieldCheck size={12} />
          Admin
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Platform overview and quick insights.
        </p>
      </div>

      <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
            <ShieldCheck size={11} />
            Signed in with Google
          </div>
          <h2 className="mt-2 text-2xl font-extrabold">
            {user?.name || "Administrator"}
          </h2>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
            <Mail size={13} />
            {user?.email || "No email"}
          </p>
        </div>
        <span className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold uppercase text-rose-700">
          {user?.role || "admin"}
        </span>
      </section>

      <section className="grid gap-5 sm:grid-cols-3">
        {[
          { icon: Users, label: "Users", value: "—" },
          { icon: FolderKanban, label: "Projects", value: "—" },
          { icon: FileText, label: "Reports", value: "—" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <stat.icon size={18} className="text-indigo-600" />
            <p className="mt-4 text-2xl font-extrabold text-slate-900">
              {stat.value}
            </p>
            <p className="text-xs font-medium text-slate-500">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-extrabold">User management</h3>
          <p className="text-xs leading-relaxed text-slate-500">
            Review developer and client accounts and control workspace access.
          </p>
        </div>
        <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-extrabold">Platform oversight</h3>
          <p className="text-xs leading-relaxed text-slate-500">
            Monitor projects, complaints, and system health from one place.
          </p>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
