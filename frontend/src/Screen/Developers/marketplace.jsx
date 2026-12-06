
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  MapPin,
  ShoppingBag,
  Wallet,
  Search,
  X,
  FolderOpen,
} from "lucide-react";
import api from "../../api/axios";

// Format project budget
const formatBudget = (budget) => {
  if (budget === null || budget === undefined || budget === "") {
    return "Budget not set";
  }

  const value = Number(budget);

  return Number.isFinite(value)
    ? `$${value.toLocaleString()}`
    : "Budget not set";
};

// Safely convert values into searchable strings
const safeText = (value) => {
  return typeof value === "string" ? value.toLowerCase() : "";
};

// Individual project card
function MarketplaceCard({ project }) {
  const client = project?.clientId || {};

  const skills = Array.isArray(project?.requiredSkills)
    ? project.requiredSkills.filter(Boolean)
    : [];

  return (
    <Link
      to={`/dashboard/marketplace/${project?._id}`}
      state={{ activeItem: "MARKETPLACE" }}
      className="group flex min-h-[245px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-100/60"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-700">
          Open for bids
        </span>

        {client?.companyName && (
          <span className="flex min-w-0 items-center gap-1.5 truncate text-[10px] font-medium text-slate-400">
            <Building2 size={12} className="shrink-0 text-indigo-500" />
            <span className="truncate">{client.companyName}</span>
          </span>
        )}
      </div>

      {/* Title */}
      <h2 className="mt-4 line-clamp-1 text-sm font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
        {project?.title || "Untitled project"}
      </h2>

      {/* Description */}
      <p className="mt-1.5 line-clamp-2 min-h-[36px] text-[11px] leading-[18px] text-slate-500">
        {project?.description || "No description provided."}
      </p>

      {/* Skills */}
      <div className="mt-3 flex min-h-[24px] flex-wrap content-start gap-1.5">
        {skills.length > 0 ? (
          <>
            {skills.slice(0, 4).map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="rounded bg-indigo-50 px-2 py-1 text-[10px] font-semibold text-indigo-700 transition-colors group-hover:bg-indigo-100"
              >
                {skill}
              </span>
            ))}

            {skills.length > 4 && (
              <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-500">
                +{skills.length - 4}
              </span>
            )}
          </>
        ) : (
          <span className="text-[10px] text-slate-400">
            No skills listed
          </span>
        )}
      </div>

      {/* Project Details */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3">
        <span className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
          <Wallet size={13} className="text-indigo-500" />
          {formatBudget(project?.budget)}
        </span>

        <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
          <CalendarClock size={13} className="text-slate-400" />
          {project?.expectedDeliveryDays != null
            ? `${project.expectedDeliveryDays} days`
            : "Flexible"}
        </span>

        {client?.location && (
          <span className="flex min-w-0 items-center gap-1.5 text-[10px] text-slate-500">
            <MapPin size={13} className="shrink-0 text-slate-400" />
            <span className="truncate">{client.location}</span>
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-indigo-500">
          View project
        </span>

        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-400 transition-all duration-300 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

// Main Marketplace Page
function Marketplace() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Fetch marketplace projects
  const fetchProjects = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/projects/marketplace", {
        signal,
      });

      const data = response.data?.data;

      setProjects(Array.isArray(data) ? data : []);
    } catch (requestError) {
      if (
        requestError?.code === "ERR_CANCELED" ||
        requestError?.name === "CanceledError"
      ) {
        return;
      }

      setError(
        requestError?.response?.data?.message ||
          "Failed to load marketplace projects."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Initial API request
  useEffect(() => {
    const controller = new AbortController();

    fetchProjects(controller.signal);

    return () => controller.abort();
  }, [fetchProjects]);

  // Search and filter projects
  const filteredProjects = projects.filter((project) => {
    const query = search.toLowerCase().trim();

    if (!query) return true;

    const skills = Array.isArray(project?.requiredSkills)
      ? project.requiredSkills.map(safeText).join(" ")
      : "";

    const company = safeText(project?.clientId?.companyName);

    return (
      safeText(project?.title).includes(query) ||
      safeText(project?.description).includes(query) ||
      company.includes(query) ||
      skills.includes(query)
    );
  });

  return (
    <div className="mx-2 space-y-5 pb-8">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ShoppingBag size={17} className="text-indigo-600" />

            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Marketplace
            </h1>
          </div>

          <p className="mt-1 text-xs text-slate-500">
            Browse open client projects and find work that matches your skills.
          </p>
        </div>

        <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-semibold text-indigo-700">
          {projects.length} Available Projects
        </span>
      </div>

      {/* Search Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-lg">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects, companies or skills..."
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-xs text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-700"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <FolderOpen size={14} className="text-indigo-500" />
          Showing
          <span className="font-bold text-slate-800">
            {filteredProjects.length}
          </span>
          of
          <span className="font-bold text-slate-800">
            {projects.length}
          </span>
        </div>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="min-h-[245px] animate-pulse rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="h-5 w-24 rounded-md bg-slate-100" />
              <div className="mt-5 h-4 w-2/3 rounded bg-slate-200" />

              <div className="mt-3 space-y-2">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-4/5 rounded bg-slate-100" />
              </div>

              <div className="mt-5 flex gap-2">
                <div className="h-5 w-16 rounded bg-slate-100" />
                <div className="h-5 w-20 rounded bg-slate-100" />
              </div>

              <div className="mt-6 h-4 w-1/2 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center">
          <p className="text-sm font-semibold text-rose-700">{error}</p>

          <button
            type="button"
            onClick={() => fetchProjects()}
            className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProjects.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50">
            <ShoppingBag size={21} className="text-indigo-500" />
          </div>

          <h3 className="mt-4 text-sm font-bold text-slate-800">
            {search
              ? "No matching projects found"
              : "No open projects right now"}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {search
              ? "Try searching with a different project title or skill."
              : "New client projects will appear here when published."}
          </p>

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-4 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-800"
            >
              Clear Search
            </button>
          )}
        </div>
      )}

      {/* Projects Grid */}
      {!loading && !error && filteredProjects.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <MarketplaceCard
              key={project?._id || project?.title}
              project={project}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Marketplace;
