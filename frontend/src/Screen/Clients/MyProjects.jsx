
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock3,
  FolderKanban,
  RefreshCw,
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
    className: "bg-orange-50 text-orange-600 border-orange-100",
    dot: "bg-orange-500",
    icon: Clock3,
  },
  in_progress: {
    label: "In Progress",
    className: "bg-blue-50 text-blue-600 border-blue-100",
    dot: "bg-blue-500",
    icon: RefreshCw,
  },
  completed: {
    label: "Completed",
    className: "bg-emerald-50 text-emerald-600 border-emerald-100",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
};

const getStatus = (project) =>
  STATUS_META[project?.status] || STATUS_META.pending;

function ProjectSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex justify-between">
        <div className="h-4 w-28 rounded bg-slate-200" />
        <div className="h-5 w-16 rounded-full bg-slate-100" />
      </div>
      <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
      <div className="mt-3 h-3 w-full rounded bg-slate-100" />
      <div className="mt-2 h-3 w-4/5 rounded bg-slate-100" />
      <div className="mt-5 h-8 w-28 rounded-lg bg-slate-100" />
    </div>
  );
}

function MyProjects() {
  const {
    projects,
    projectsLoading,
    projectsError,
    fetchMyProjects,
  } = useClientStore();

  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    fetchMyProjects();
  }, [fetchMyProjects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;

    if (activeFilter === "open") {
      return projects.filter(
        (project) => (project?.status || "pending") === "pending"
      );
    }

    return projects.filter(
      (project) => project?.status === activeFilter
    );
  }, [projects, activeFilter]);

  const countFor = (key) => {
    if (key === "all") return projects.length;

    if (key === "open") {
      return projects.filter(
        (project) => (project?.status || "pending") === "pending"
      ).length;
    }

    return projects.filter(
      (project) => project?.status === key
    ).length;
  };

  return (
    <div className="mx-5 max-w-7xl space-y-5 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Projects
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            Manage and track all your posted projects.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start rounded-xl border border-blue-100 bg-blue-50/70 px-4 py-2.5 sm:self-auto">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <FolderKanban size={17} />
          </div>
          <div>
            <p className="text-lg font-bold leading-none text-slate-900">
              {projects.length}
            </p>
            <p className="mt-1 text-[10px] font-semibold text-slate-500">
              Total projects
            </p>
          </div>
        </div>
      </div>

      {/* Compact statistics */}
      <div className="grid grid-cols-3 gap-3">
        <div className="group flex items-center gap-3 rounded-xl border border-orange-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500 transition-transform duration-300 group-hover:scale-110">
            <Clock3 size={17} />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold text-slate-900">
              {countFor("open")}
            </p>
            <p className="truncate text-[10px] font-semibold text-slate-500">
              Open
            </p>
          </div>
        </div>

        <div className="group flex items-center gap-3 rounded-xl border border-blue-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-110">
            <RefreshCw size={16} />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold text-slate-900">
              {countFor("in_progress")}
            </p>
            <p className="truncate text-[10px] font-semibold text-slate-500">
              In Progress
            </p>
          </div>
        </div>

        <div className="group flex items-center gap-3 rounded-xl border border-emerald-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 transition-transform duration-300 group-hover:scale-110">
            <CheckCircle2 size={17} />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold text-slate-900">
              {countFor("completed")}
            </p>
            <p className="truncate text-[10px] font-semibold text-slate-500">
              Completed
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-bold text-slate-800">
            Posted projects
          </h2>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Showing {filteredProjects.length} projects
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key;

            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-bold transition-all duration-300 active:scale-95 ${
                  isActive
                    ? "border-blue-600 bg-blue-600 text-white shadow-sm shadow-blue-200"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {filter.label}
                <span
                  className={`rounded px-1.5 py-0.5 text-[9px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {countFor(filter.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Loading */}
      {projectsLoading && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProjectSkeleton key={index} />
          ))}
        </div>
      )}

      {/* Error */}
      {!projectsLoading && projectsError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-bold text-rose-700">
            {projectsError}
          </p>
          <button
            type="button"
            onClick={fetchMyProjects}
            className="mt-3 rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:bg-rose-700 active:scale-95"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!projectsLoading && !projectsError && !filteredProjects.length && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
            <FolderKanban size={23} />
          </div>

          <h3 className="mt-3 text-sm font-bold text-slate-800">
            {projects.length
              ? "No projects match this filter"
              : "No projects yet"}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {projects.length
              ? "Try selecting another status filter."
              : "Your posted projects will appear here."}
          </p>

          {projects.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-4 text-xs font-bold text-blue-600 transition-colors hover:text-orange-500"
            >
              Show all projects
            </button>
          )}
        </div>
      )}

      {/* Compact project cards */}
      {!projectsLoading &&
        !projectsError &&
        filteredProjects.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const status = getStatus(project);

              return (
                <article
                  key={project?._id || project?.title}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60"
                >
                  {/* Card top */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                        <FolderKanban size={15} />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400">
                        Project #{index + 1}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[9px] font-bold ${status.className}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </div>

                  {/* Title and description */}
                  <div className="mt-3">
                    <h2 className="line-clamp-1 text-sm font-bold text-slate-900 transition-colors duration-200 group-hover:text-blue-600">
                      {project?.title || "Untitled project"}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 min-h-[36px] text-[11px] leading-[18px] text-slate-500">
                      {project?.description || "No description provided."}
                    </p>
                  </div>

                  {/* Compact project information */}
                  <div className="mt-3 flex items-center gap-4 border-t border-slate-100 pt-3">
                    <div className="flex items-center gap-1.5">
                      <Wallet size={13} className="text-orange-500" />
                      <span className="text-xs font-bold text-slate-800">
                        ${Number(project?.budget || 0).toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <CalendarClock size={13} className="text-blue-500" />
                      <span className="text-[11px] font-medium text-slate-500">
                        {project?.expectedDeliveryDays
                          ? `${project.expectedDeliveryDays} days`
                          : "Flexible"}
                      </span>
                    </div>
                  </div>

                  {/* Card footer */}
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      Project overview
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        toast.info("Project details coming soon")
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-[10px] font-bold text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white active:scale-95"
                    >
                      View details
                      <ArrowRight
                        size={12}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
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
