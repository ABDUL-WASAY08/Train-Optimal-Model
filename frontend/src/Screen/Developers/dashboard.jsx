
import { useEffect, useMemo } from "react";
import {
  Loader2,
  Check,
  Star,
  GitFork,
  FolderGit2,
  BrainCircuit,
  ExternalLink,
  Code2,
  GitBranch,
} from "lucide-react";

import SharePortfolio from "./SharePortfolio";
import { useAuthStore } from "../../zustand/useAuthStore";
import DummyBadge from "../../Components/DummyBadge";

const DUMMY_MODEL_REPOS = [
  { id: "mr-1", name: "fyp-thesis-analysis", language: "Python", accuracy: "94.2%" },
  { id: "mr-2", name: "tom-demand-forecaster", language: "Python", accuracy: "89.7%" },
  { id: "mr-3", name: "resume-screening-ml", language: "Jupyter Notebook", accuracy: "91.5%" },
  { id: "mr-4", name: "repo-health-scanner", language: "TypeScript", accuracy: "87.1%" },
];

const RING_COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
];

function Dashboard() {
  const {
    user,
    loading,
    commitStats,
    commitStatsLoading,
    commitStatsError,
    fetchCommitStats,
  } = useAuthStore();

  useEffect(() => {
    fetchCommitStats();
  }, [fetchCommitStats]);

  const repositories = user?.repositories || [];

  const selectedRepos =
    user?.Filteredrepositories?.length > 0
      ? user.Filteredrepositories
      : repositories;

  const totalStars = useMemo(
    () =>
      repositories.reduce(
        (sum, repo) => sum + (repo?.stargazers_count || 0),
        0
      ),
    [repositories]
  );

  const totalForks = useMemo(
    () =>
      repositories.reduce(
        (sum, repo) => sum + (repo?.forks_count || 0),
        0
      ),
    [repositories]
  );

  const languages = useMemo(() => {
    const list = user?.topLanguages?.slice(0, 5) || [];

    const total = list.reduce(
      (sum, item) => sum + (item.percentage || 0),
      0
    );

    const segments = list.map((item, index) => ({
      name: item.language,
      share: total > 0 ? (item.percentage / total) * 100 : 0,
      color: RING_COLORS[index % RING_COLORS.length],
    }));

    let cursor = 0;

    const stops = segments.map((segment) => {
      const from = cursor;
      cursor += segment.share;
      return `${segment.color} ${from}% ${cursor}%`;
    });

    return {
      segments,
      ring: segments.length
        ? `conic-gradient(${stops.join(", ")})`
        : "transparent",
    };
  }, [user?.topLanguages]);

  const checklist = useMemo(() => {
    if (!user) return [];

    return [
      { label: "Bio", done: Boolean(user.bio && user.bio !== "No bio available") },
      { label: "Skills", done: (user.skills?.length || 0) > 0 },
      { label: "Education", done: (user.education?.length || 0) > 0 },
      { label: "Selected repos", done: (user.Filteredrepositories?.length || 0) > 0 },
      { label: "Website", done: Boolean(user.websiteUrl) },
    ];
  }, [user]);

  const completed = checklist.filter((item) => item.done).length;
  const progress = checklist.length
    ? Math.round((completed / checklist.length) * 100)
    : 0;

  const lastCommitLabel = commitStats?.lastCommitAt
    ? new Date(commitStats.lastCommitAt).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })
    : "No recent commit";

  const streakLabel =
    typeof commitStats?.streakDays === "number"
      ? `${commitStats.streakDays}-day commit streak`
      : "Commit streak unavailable";

  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" />
        Loading dashboard...
      </div>
    );
  }

  const stats = [
    {
      label: "Total Stars",
      value: totalStars,
      icon: Star,
      color: "blue",
      description: "Across all repositories",
    },
    {
      label: "Repositories",
      value: repositories.length,
      icon: FolderGit2,
      color: "emerald",
      description: "GitHub repositories",
    },
    {
      label: "Commits This Month",
      value: commitStatsLoading
        ? "..."
        : commitStats?.commitsThisMonth ?? "—",
      icon: GitFork,
      color: "orange",
      description: "Monthly contribution",
    },
    {
      label: "AI Models",
      value: DUMMY_MODEL_REPOS.length,
      icon: BrainCircuit,
      color: "violet",
      description: "Repositories with models",
      dummy: true,
    },
  ];

  const statColors = {
    blue: {
      icon: "bg-blue-50 text-blue-600",
      border: "hover:border-blue-300",
      top: "group-hover:bg-blue-500",
    },
    emerald: {
      icon: "bg-emerald-50 text-emerald-600",
      border: "hover:border-emerald-300",
      top: "group-hover:bg-emerald-500",
    },
    orange: {
      icon: "bg-orange-50 text-orange-600",
      border: "hover:border-orange-300",
      top: "group-hover:bg-orange-500",
    },
    violet: {
      icon: "bg-violet-50 text-violet-600",
      border: "hover:border-violet-300",
      top: "group-hover:bg-violet-500",
    },
  };

  const gradientText =
    "bg-gradient-to-r from-blue-600 via-emerald-500 to-orange-500 bg-[length:200%_200%] bg-clip-text text-transparent transition-all duration-500 group-hover:from-orange-500 group-hover:via-blue-500 group-hover:to-emerald-500";

  return (
    <main className="min-h-screen w-full bg-slate-50 text-slate-800 px-4 sm:px-6 lg:px-8 xl:px-10">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

          <div className="min-w-0">

            <div className="mb-3 inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-[10px] font-extrabold tracking-[2px] text-blue-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              DEVELOPER
            </div>

            <h1 className="truncate text-xl font-extrabold text-slate-900 sm:text-2xl">
              Welcome back,
              {user.name || user.username}
            </h1>

            <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">

              {user.email && <span>{user.email}</span>}
              {user.username && <span>@{user.username}</span>}
            </div>

          </div>
          <div>
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer" onClick={() => console.log("Analyze Repository")}>

              Analyze Repository
            </button>
          </div>

        </header>

        {/* STATS */}

        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon;
            const colors = statColors[stat.color];

            return (
              <article
                key={stat.label}
                className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${colors.border}`}
              >

                <div
                  className={`absolute left-0 top-0 h-1 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${colors.top}`}
                />

                <div className="mb-6 flex items-center justify-between">

                  <div className={`rounded-lg p-2.5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 ${colors.icon}`}>
                    <Icon size={19} />
                  </div>

                  {stat.dummy && <DummyBadge />}

                </div>

                <p className="text-xs font-semibold text-slate-500">
                  {stat.label}
                </p>

                <h2 className={`mt-2 text-3xl font-extrabold tracking-tight ${gradientText}`}>
                  {stat.value}
                </h2>

                <p className="mt-2 text-[11px] text-slate-400">
                  {stat.description}
                </p>

              </article>
            );
          })}

        </section>

        {/* ACTIVITY */}

        <div
          className="mb-8 mt-6 flex flex-wrap items-center gap-2.5 text-xs text-slate-500"
          title={commitStatsError || commitStats?.reason || ""}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />

          <span className="font-medium text-slate-700">
            {commitStatsLoading ? "Checking activity..." : streakLabel}
          </span>

          <span className="text-slate-300">/</span>

          <span>
            Last commit: {commitStatsLoading ? "..." : lastCommitLabel}
          </span>
        </div>

        {/* MAIN GRID */}

        <section className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(320px,0.8fr)]">

          {/* LEFT: REPOSITORIES */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-5 flex items-center justify-between">

              <div>
                <div className="flex items-center gap-2">
                  <GitBranch size={19} className="text-blue-600" />

                  <h2 className="text-base font-bold text-slate-900">
                    Repositories
                  </h2>
                </div>

                <p className="mt-1.5 text-xs text-slate-400">
                  Explore your GitHub projects
                </p>
              </div>

              <span className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-600">
                {selectedRepos.length}
              </span>

            </div>

            <div className="max-h-[440px] overflow-y-auto pr-2 [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin]">

              {selectedRepos.length > 0 ? (

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                  {selectedRepos.map((repo, index) => (

                    <article
                      key={repo.id || repo._id || repo.name || index}
                      className="group min-w-0 rounded-lg border border-slate-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50/40 hover:shadow-lg hover:shadow-blue-100/50"
                    >

                      <div className="flex items-start gap-3">

                        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600 transition-colors group-hover:bg-blue-100">
                          <Code2 size={18} />
                        </div>

                        <div className="min-w-0 flex-1">

                          <h3 className="truncate text-sm font-bold text-slate-700 transition-colors group-hover:text-blue-600">
                            {repo.name || repo.full_name || "Untitled repository"}
                          </h3>

                          <p className="mt-1 text-xs text-slate-400">
                            {repo.language || "Multiple languages"}
                          </p>

                          {repo.description && (
                            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                              {repo.description}
                            </p>
                          )}

                        </div>

                        {repo.html_url && (
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${repo.name}`}
                            className="shrink-0 text-slate-300 transition-colors hover:text-blue-600"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}

                      </div>

                      <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-3">

                        <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <Star size={13} />
                          {repo.stargazers_count || 0}
                        </span>

                        <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
                          <GitFork size={13} />
                          {repo.forks_count || 0}
                        </span>

                        {repo.private && (
                          <span className="ml-auto text-[10px] font-semibold text-orange-500">
                            Private
                          </span>
                        )}

                      </div>

                    </article>

                  ))}

                </div>

              ) : (

                <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-slate-400">
                  <FolderGit2 size={30} />
                  <p className="text-xs">No repositories available yet.</p>
                </div>

              )}

            </div>

            <div className="mt-4 border-t border-slate-100 pt-3 text-[10px] text-slate-400">
              Showing {selectedRepos.length} repositories
            </div>

          </div>

          {/* RIGHT: LANGUAGE STATISTICS */}

          <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

            <div className="mb-5">

              <div className="flex items-center gap-2">
                <Code2 size={19} className="text-emerald-600" />

                <h2 className="text-base font-bold text-slate-900">
                  Language Statistics
                </h2>
              </div>

              <p className="mt-1.5 text-xs text-slate-400">
                Your coding language distribution
              </p>

            </div>

            {languages.segments.length > 0 ? (

              <>

                {/* DONUT CHART */}

                <div className="flex justify-center py-5">

                  <div
                    className="flex h-40 w-40 items-center justify-center rounded-full transition-transform duration-500 hover:scale-105 hover:rotate-6"
                    style={{ background: languages.ring }}
                  >

                    <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">

                      <strong className="text-3xl font-extrabold text-slate-800">
                        {languages.segments.length}
                      </strong>

                      <span className="text-[10px] text-slate-400">
                        Languages
                      </span>

                    </div>

                  </div>

                </div>

                {/* LANGUAGE LIST */}

                <div className="space-y-5">

                  {languages.segments.map((segment) => (

                    <div key={segment.name} className="group">

                      <div className="mb-2 flex items-center gap-2">

                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: segment.color }}
                        />

                        <span className="flex-1 truncate text-xs font-semibold text-slate-600">
                          {segment.name}
                        </span>

                        <span className="text-xs font-bold text-slate-500">
                          {Math.round(segment.share)}%
                        </span>

                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">

                        <div
                          className="h-full rounded-full transition-all duration-700 group-hover:brightness-110"
                          style={{
                            width: `${segment.share}%`,
                            backgroundColor: segment.color,
                          }}
                        />

                      </div>

                    </div>

                  ))}

                </div>

              </>

            ) : (

              <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-slate-400">
                <Code2 size={30} />
                <p className="text-xs">No language statistics available.</p>
              </div>

            )}

            {/* PROFILE STRENGTH */}

            <div className="mt-8 border-t border-slate-100 pt-6">

              <div className="flex items-center justify-between">

                <h3 className="text-sm font-bold text-slate-800">
                  Profile Strength
                </h3>

                <span className="text-sm font-bold text-blue-600">
                  {progress}%
                </span>

              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">

                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-emerald-500 to-orange-400 transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />

              </div>

              <div className="mt-5 space-y-3">

                {checklist.map((item) => (

                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 text-xs"
                  >

                    <Check
                      size={14}
                      className={
                        item.done
                          ? "text-emerald-500"
                          : "text-slate-300"
                      }
                    />

                    <span className={
                      item.done ? "text-slate-600" : "text-slate-400"
                    }>
                      {item.label}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            {/* AI MODEL REPOSITORIES */}

            <div className="mt-8 border-t border-slate-100 pt-6">

              <div className="mb-4 flex items-center gap-2">

                <BrainCircuit size={17} className="text-violet-500" />

                <h3 className="text-sm font-bold text-slate-800">
                  AI Model Repositories
                </h3>

                <DummyBadge />

              </div>

              <div className="space-y-1">

                {DUMMY_MODEL_REPOS.map((repo) => (

                  <div
                    key={repo.id}
                    className="flex items-center justify-between gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-slate-50"
                  >

                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-600">
                        {repo.name}
                      </p>

                      <span className="mt-1 block text-[10px] text-slate-400">
                        {repo.language}
                      </span>
                    </div>

                    <strong className="shrink-0 font-mono text-xs text-emerald-600">
                      {repo.accuracy}
                    </strong>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

      </div>

    </main>
  );
}

export default Dashboard;
