import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  MapPin,
  ShoppingBag,
  Wallet,
} from "lucide-react";
import api from "../../api/axios";

const formatBudget = (budget) => {
  const value = Number(budget);
  return Number.isFinite(value) ? `$${value.toLocaleString()}` : "Budget not set";
};

function MarketplaceCard({ project }) {
  const client = project?.clientId || {};
  const skills = Array.isArray(project?.requiredSkills)
    ? project.requiredSkills.filter(Boolean)
    : [];

  return (
    <Link
      to={`/dashboard/marketplace/${project?._id}`}
      state={{ activeItem: "MARKETPLACE" }}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">
          Open for bids
        </span>
        {client?.companyName && (
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[10px] font-bold uppercase tracking-wide text-slate-400">
            <Building2 size={11} className="shrink-0" />
            <span className="truncate">{client.companyName}</span>
          </span>
        )}
      </div>

      <h2 className="mt-3 text-sm font-extrabold text-slate-900 transition-colors group-hover:text-indigo-700">
        {project?.title || "Untitled project"}
      </h2>

      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-500">
        {project?.description || "No description provided."}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {skills.length ? (
          skills.slice(0, 5).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700"
            >
              {skill}
            </span>
          ))
        ) : (
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            No skills listed
          </span>
        )}
        {skills.length > 5 && (
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-500">
            +{skills.length - 5}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1.5 text-slate-900">
          <Wallet size={13} className="text-indigo-500" />
          {formatBudget(project?.budget)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarClock size={13} className="text-slate-400" />
          {project?.expectedDeliveryDays
            ? `${project.expectedDeliveryDays} days`
            : "Flexible"}
        </span>
        {client?.location && (
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={13} className="text-slate-400" />
            {client.location}
          </span>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
          View full proposal
        </span>
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}

function Marketplace() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    api
      .get("/projects/marketplace", { signal: controller.signal })
      .then((response) => {
        if (cancelled) return;
        setProjects(response.data?.data || []);
      })
      .catch((requestError) => {
        if (cancelled || requestError?.code === "ERR_CANCELED") return;
        setError(
          requestError?.response?.data?.message ||
            "Failed to load marketplace projects."
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const retry = () => {
    setLoading(true);
    setError("");
    api
      .get("/projects/marketplace")
      .then((response) => setProjects(response.data?.data || []))
      .catch((requestError) =>
        setError(
          requestError?.response?.data?.message ||
            "Failed to load marketplace projects."
        )
      )
      .finally(() => setLoading(false));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          <ShoppingBag size={12} />
          Marketplace
        </div>
        <h1 className="mt-3 text-2xl font-black text-slate-900">
          Open client projects
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Browse pending projects, review the requirements, and find work that
          matches your skills.
        </p>
      </div>

      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="h-5 w-24 rounded-full bg-slate-100" />
              <div className="mt-4 h-4 w-2/3 rounded bg-slate-200" />
              <div className="mt-3 space-y-2">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-5/6 rounded bg-slate-100" />
              </div>
              <div className="mt-4 flex gap-2">
                <div className="h-5 w-16 rounded-full bg-slate-100" />
                <div className="h-5 w-20 rounded-full bg-slate-100" />
              </div>
              <div className="mt-5 h-3 w-1/2 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-bold text-rose-700">{error}</p>
          <button
            type="button"
            onClick={retry}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            Try again
          </button>
        </div>
      )}

      {!loading && !error && !projects.length && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <ShoppingBag size={28} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-700">
            No open projects right now
          </p>
          <p className="mt-1 text-xs text-slate-500">
            New client projects will appear here as soon as they are published.
          </p>
        </div>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <MarketplaceCard key={project?._id || project?.title} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Marketplace;
