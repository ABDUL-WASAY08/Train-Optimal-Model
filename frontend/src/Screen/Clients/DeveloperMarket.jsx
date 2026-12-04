import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Mail, Search, User2, Users } from "lucide-react";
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
  const skills = Array.isArray(developer?.skills) ? developer.skills.filter(Boolean) : [];

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
          {developer?.avatarUrl ? (
            <img
              src={developer.avatarUrl}
              alt={developer.name || "Developer"}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-sm font-black tracking-wide">
              {initialsOf(developer?.name, developer?.username)}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-extrabold text-slate-900">
            {developer?.name || developer?.username || "Unnamed developer"}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
            <Mail size={12} className="shrink-0" />
            <span className="truncate">{developer?.email || "No email"}</span>
          </p>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-slate-500">
        {developer?.bio || "This developer has not added a bio yet."}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {skills.length ? (
          skills.slice(0, 6).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-700"
            >
              {skill}
            </span>
          ))
        ) : (
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            No skills listed
          </span>
        )}
        {skills.length > 6 && (
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-500">
            +{skills.length - 6}
          </span>
        )}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        {portfolioPath ? (
          <Link
            to={portfolioPath}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 transition-colors hover:text-indigo-800"
          >
            <ExternalLink size={13} />
            Public portfolio
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <ExternalLink size={13} />
            Portfolio not available
          </span>
        )}
      </div>
    </article>
  );
}

function DeveloperMarket() {
  const { developers, developersLoading, developersError, fetchDevelopers } =
    useClientStore();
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
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          <Users size={12} />
          Developer Market
        </div>
        <h1 className="mt-3 text-2xl font-black text-slate-900">
          Find your developer
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Browse developers, review their skills and bio, then open their public
          portfolio.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search
          size={16}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, skill, or bio..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-xs font-medium text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 transition-colors hover:text-slate-600"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {developersLoading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-2xl bg-slate-200" />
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
                <div className="h-5 w-16 rounded-full bg-slate-100" />
                <div className="h-5 w-16 rounded-full bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!developersLoading && developersError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center">
          <p className="text-sm font-bold text-rose-700">{developersError}</p>
          <button
            onClick={fetchDevelopers}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            Try again
          </button>
        </div>
      )}

      {!developersLoading && !developersError && !filteredDevelopers.length && (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <User2 size={28} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm font-bold text-slate-700">
            {query ? "No matching developers" : "No developers found"}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {query
              ? `No developer matches "${query.trim()}". Try another name, skill, or keyword.`
              : "Developers will appear here once they create a profile."}
          </p>
        </div>
      )}

      {!developersLoading && !developersError && filteredDevelopers.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
