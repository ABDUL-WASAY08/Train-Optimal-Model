
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ExternalLink,
  Mail,
  Search,
  User2,
  Users,
  Code2,
  ArrowUpRight,
  X,
} from "lucide-react";
import { useClientStore } from "./useClientStore";

const initialsOf = (name, username) => {
  const parts = String(name || username || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!parts.length) return "DV";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const getPortfolioPath = (developer) => {
  if (developer?.username) {
    return `/user/portfolio/${encodeURIComponent(developer.username)}`;
  }
  return "";
};

function DeveloperCard({ developer }) {
  const portfolioPath = getPortfolioPath(developer);
  const skills = Array.isArray(developer?.skills)
    ? developer.skills.filter(Boolean)
    : [];

  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/60">
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-blue-100 bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:border-orange-200 group-hover:bg-orange-50 group-hover:text-orange-600">
          {developer?.avatarUrl ? (
            <img
              src={developer.avatarUrl}
              alt={developer.name || "Developer"}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm font-black">
              {initialsOf(developer?.name, developer?.username)}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-blue-700">
            {developer?.name || developer?.username || "Unnamed developer"}
          </h3>

          <p className="mt-1 flex items-center gap-1.5 truncate text-[11px] text-slate-500">
            <Mail size={12} className="shrink-0 text-orange-500" />
            <span className="truncate">
              {developer?.email || "No email"}
            </span>
          </p>
        </div>

        <Code2
          size={17}
          className="shrink-0 text-slate-300 transition-colors group-hover:text-blue-500"
        />
      </div>

      <p className="mt-3 min-h-[54px] line-clamp-3 text-xs leading-relaxed text-slate-500">
        {developer?.bio || "This developer has not added a bio yet."}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {skills.length ? (
          <>
            {skills.slice(0, 4).map((skill, index) => (
              <span
                key={skill}
                className={`rounded-md border px-2 py-1 text-[10px] font-semibold transition-colors duration-200 ${
                  index % 2 === 0
                    ? "border-blue-100 bg-blue-50 text-blue-700 group-hover:border-blue-200"
                    : "border-orange-100 bg-orange-50 text-orange-700 group-hover:border-orange-200"
                }`}
              >
                {skill}
              </span>
            ))}

            {skills.length > 4 && (
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-500">
                +{skills.length - 4}
              </span>
            )}
          </>
        ) : (
          <span className="text-[10px] font-medium text-slate-400">
            No skills listed
          </span>
        )}
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        {portfolioPath ? (
          <Link
            to={portfolioPath}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 transition-all duration-200 hover:gap-2.5 hover:text-orange-600"
          >
            <ExternalLink size={13} />
            Public portfolio
            <ArrowUpRight
              size={13}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <ExternalLink size={13} />
            Portfolio not available
          </span>
        )}
      </div>
    </article>
  );
}

function DeveloperMarket() {
  const {
    developers,
    developersLoading,
    developersError,
    fetchDevelopers,
  } = useClientStore();

  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchDevelopers();
  }, [fetchDevelopers]);

  const filteredDevelopers = useMemo(() => {
    const search = query.trim().toLowerCase();

    return [...developers]
      .filter((developer) => {
        if (!search) return true;

        const haystack = [
          developer?.name,
          developer?.username,
          developer?.bio,
          ...(Array.isArray(developer?.skills) ? developer.skills : []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return haystack.includes(search);
      })
      .sort((a, b) =>
        String(a?.name || a?.username || "").localeCompare(
          String(b?.name || b?.username || "")
        )
      );
  }, [developers, query]);

  return (
    <div className="mx-5  space-y-5 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
            <Users size={13} />
            Developer Market
          </div>

          <h1 className="mt-2 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
            Find your developer
          </h1>

          <p className="mt-1 text-xs text-slate-500">
            Discover developers and explore their skills and portfolios.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-lg border border-orange-100 bg-orange-50 px-3 py-2">
          <Users size={15} className="text-orange-500" />
          <span className="text-xs font-bold text-slate-700">
            {developersLoading ? "Loading..." : `${filteredDevelopers.length} Developers`}
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, skills, or bio..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-9 text-xs font-medium text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-orange-500"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <p className="text-[11px] text-slate-400">
          Showing{" "}
          <span className="font-bold text-blue-600">
            {filteredDevelopers.length}
          </span>{" "}
          matching profiles
        </p>
      </div>

      {/* Loading */}
      {developersLoading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-slate-200 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-2/3 rounded bg-slate-200" />
                  <div className="h-3 w-1/2 rounded bg-slate-100" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="mt-4 flex gap-2">
                <div className="h-5 w-14 rounded bg-slate-100" />
                <div className="h-5 w-16 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {!developersLoading && developersError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-bold text-rose-700">
            {developersError}
          </p>
          <button
            onClick={fetchDevelopers}
            className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:bg-blue-700 active:scale-95"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!developersLoading &&
        !developersError &&
        !filteredDevelopers.length && (
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <User2 size={23} />
            </div>

            <p className="mt-3 text-sm font-bold text-slate-800">
              {query ? "No matching developers" : "No developers found"}
            </p>

            <p className="mx-auto mt-1 max-w-sm text-xs text-slate-500">
              {query
                ? `No developer matches "${query.trim()}". Try another name, skill, or keyword.`
                : "Developers will appear here once they create a profile."}
            </p>

            {query && (
              <button
                onClick={() => setQuery("")}
                className="mt-3 text-xs font-bold text-blue-600 transition-colors hover:text-orange-600"
              >
                Clear search
              </button>
            )}
          </div>
        )}

      {/* Developer cards */}
      {!developersLoading &&
        !developersError &&
        filteredDevelopers.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDevelopers.map((developer) => (
              <DeveloperCard
                key={developer?._id || developer?.username || developer?.email}
                developer={developer}
              />
            ))}
          </div>
        )}
    </div>
  );
}

export default DeveloperMarket;
