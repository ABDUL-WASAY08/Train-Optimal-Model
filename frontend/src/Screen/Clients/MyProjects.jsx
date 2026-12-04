import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  CalendarClock,
  FolderKanban,
  Wallet,
} from "lucide-react";
import { useClientStore } from "./useClientStore";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "open", label: "Open" },
  { key: "in_progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
];

const STATUS_META = {
  pending: {
    label: "Open",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  in_progress: {
    label: "In Progress",
    className: "border-indigo-200 bg-indigo-50 text-indigo-700",
  },
  completed: {
    label: "Completed",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
};

const getStatus = (project) =>
  STATUS_META[project?.status] || STATUS_META.pending;

function MyProjects() {
  const { projects, projectsLoading, projectsError, fetchMyProjects } =
    useClientStore();
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    fetchMyProjects();
  }, [fetchMyProjects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    if (activeFilter === "open") {
      return projects.filter((project) => (project?.status || "pending") === "pending");
    }
    return projects.filter((project) => project?.status === activeFilter);
  }, [projects, activeFilter]);

  const countFor = (filterKey) => {
    if (filterKey === "all") return projects.length;
    if (filterKey === "open") {
      return projects.filter((project) => (project?.status || "pending") === "pending")
        .length;
    }
    return projects.filter((project) => project?.status === filterKey).length;
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          <FolderKanban size={12} />
          My Projects
        </div>
        <h1 className="mt-3 text-2xl font-black text-slate-900">
          Your posted projects
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Track every project you have published and filter them by status.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? "border-indigo-500 bg-indigo-600 text-white shadow-sm shadow-indigo-500/30"
                  : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
              }`}
            >
              {filter.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}
              >
                {countFor(filter.key)}
              </span>
            </button>
          );
        })}
      </div>

      {projectsLoading && (
        <div className="grid gap-5 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="h-3 w-1/3 rounded bg-slate-200" />
              <div className="mt-3 h-4 w-2/3 rounded bg-slate-200" />
              <div className="mt-3 space-y-2">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="mt-5 h-9 w-36 rounded-xl bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {!projectsLoading && projectsError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-bold text-rose-700">{projectsError}</p>
          <button
            type="button"
            onClick={fetchMyProjects}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            Try again
          </button>
        </div>
      )}

      {!projectsLoading && !projectsError && !filteredProjects.length && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <FolderKanban size={28} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-700">
            {projects.length ? "No projects match this filter" : "No projects yet"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {projects.length
              ? "Try selecting a different status filter."
              : "Create your first project to see it listed here."}
          </p>
        </div>
      )}

      {!projectsLoading && !projectsError && filteredProjects.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {filteredProjects.map((project) => {
            const status = getStatus(project);
            return (
              <article
                key={project?._id || project?.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    {project?.title || "Untitled project"}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${status.className}`}
                  >
                    {status.label}
                  </span>
                </div>

                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-500">
                  {project?.description || "No description provided."}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                    <Wallet size={14} className="text-indigo-500" />
                    ${Number(project?.budget || 0).toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <CalendarClock size={13} className="text-slate-400" />
                    {project?.expectedDeliveryDays
                      ? `${project.expectedDeliveryDays} days`
                      : "Flexible"}
                  </span>
                </div>

                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => toast.info("Project details coming soon")}
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-indigo-700"
                  >
                    Open project details
                    <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyProjects;
