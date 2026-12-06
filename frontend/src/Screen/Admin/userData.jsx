import {
  Activity,
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  Code2,
  ExternalLink,
  FileText,
  GitFork,
  Globe,
  GraduationCap,
  Layers,
  Link2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Star,
  UserRound,
} from "lucide-react";
import { useAdminStore } from "./useAdminStore";

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const normalizeUrl = (url) => {
  if (!url) return "";
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
};

const displayValue = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return value;
};

function InfoItem({ icon: Icon, label, value, href }) {
  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/60 p-3 transition-colors hover:bg-white">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-500">
        <Icon size={15} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-flex items-center gap-1 break-all text-xs font-semibold text-indigo-600 hover:underline"
          >
            {value}
            <ExternalLink size={11} className="shrink-0" />
          </a>
        ) : (
          <p className="mt-0.5 break-words text-xs font-semibold text-slate-700">
            {displayValue(value)}
          </p>
        )}
      </div>
    </div>
  );
}

function Section({ icon: Icon, title, count, children }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <Icon size={16} />
        </div>
        <h2 className="text-sm font-bold text-slate-900">{title}</h2>
        {typeof count === "number" && (
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500">
            {count}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function Chip({ children }) {
  return (
    <span className="rounded-md border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-600">
      {children}
    </span>
  );
}

function Empty({ text }) {
  return (
    <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-4 py-6 text-center text-xs text-slate-400">
      {text}
    </p>
  );
}

function LinkRow({ label, url }) {
  if (!url) return null;
  return (
    <a
      href={normalizeUrl(url)}
      target="_blank"
      rel="noreferrer"
      className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:text-indigo-600"
    >
      <span className="flex items-center gap-2">
        <Link2 size={13} className="text-indigo-500" />
        {label}
      </span>
      <ExternalLink size={12} className="text-slate-400" />
    </a>
  );
}

function BackButton({ onBack }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition-all duration-300 hover:-translate-x-0.5 hover:border-indigo-300 hover:text-indigo-600 active:scale-95"
    >
      <ArrowLeft size={14} />
      Back to all users
    </button>
  );
}

function UserData({ userId, onBack }) {
  const {
    selectedUser: user,
    selectedUserLoading,
    selectedUserError,
    fetchUserById,
  } = useAdminStore();

  const isDeveloper = user?.role === "developer";
  const education = Array.isArray(user?.education) ? user.education : [];
  const experience = Array.isArray(user?.workExperience)
    ? user.workExperience
    : [];
  const skills = Array.isArray(user?.skills) ? user.skills : [];
  const topLanguages = Array.isArray(user?.topLanguages)
    ? user.topLanguages
    : [];
  const repositories =
    (Array.isArray(user?.Filteredrepositories) &&
      user.Filteredrepositories.length &&
      user.Filteredrepositories) ||
    (Array.isArray(user?.repositories) ? user.repositories : []);

  const roleLabel = isDeveloper ? "Developer" : "Client";

  if (selectedUserLoading || (!selectedUserError && !user)) {
    return (
      <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8">
        <BackButton onBack={onBack} />
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <Loader2 size={30} className="animate-spin text-indigo-600" />
          <p className="text-sm font-semibold text-slate-500">
            Loading user data...
          </p>
        </div>
      </div>
    );
  }

  if (selectedUserError) {
    return (
      <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8">
        <BackButton onBack={onBack} />
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
          <p className="text-sm font-bold text-rose-700">{selectedUserError}</p>
          <button
            type="button"
            onClick={() => fetchUserById(userId)}
            className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-rose-700"
          >
            <RefreshCw size={13} />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8">
      <BackButton onBack={onBack} />

      {/* Profile hero */}
      <section className="animate-fade-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-24 bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-500" />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
            <div className="-mt-12 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-indigo-50 text-indigo-600 shadow-md">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user?.name || "User"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={38} />
              )}
            </div>

            <div className="pb-1">
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                {user?.name || user?.username || "Unnamed user"}
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                {user?.username && (
                  <span className="font-semibold">@{user.username}</span>
                )}
                <span className="flex items-center gap-1">
                  <Mail size={12} />
                  {user?.email || "No email"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pb-1">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                isDeveloper
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-orange-200 bg-orange-50 text-orange-600"
              }`}
            >
              {isDeveloper ? <UserRound size={12} /> : <Building2 size={12} />}
              {roleLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-bold text-slate-500">
              <Calendar size={12} />
              Joined {formatDate(user?.createdAt)}
            </span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Basic details */}
        <Section icon={BadgeCheck} title="Basic details">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <InfoItem icon={UserRound} label="Full name" value={user?.name} />
            <InfoItem icon={BadgeCheck} label="Username" value={user?.username} />
            <InfoItem icon={Mail} label="Email" value={user?.email} />
            <InfoItem icon={Calendar} label="Date of birth" value={formatDate(user?.dob)} />
            <InfoItem icon={Calendar} label="Joined on" value={formatDate(user?.createdAt)} />
            <InfoItem icon={Calendar} label="Last updated" value={formatDate(user?.updatedAt)} />
          </div>
          {user?.bio && (
            <div className="mt-3 rounded-lg border border-slate-100 bg-slate-50/60 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Bio
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {user.bio}
              </p>
            </div>
          )}
        </Section>

        {/* Client company / developer links */}
        {isDeveloper ? (
          <Section icon={Globe} title="Links & portfolio">
            <div className="grid gap-2">
              <LinkRow label="GitHub" url={user?.githubUrl} />
              <LinkRow label="LinkedIn" url={user?.linkedinUrl} />
              <LinkRow label="Twitter / X" url={user?.twitterUrl} />
              <LinkRow label="Personal website" url={user?.websiteUrl} />
              <LinkRow label="Portfolio" url={user?.portfolioUrl} />
              <LinkRow label={user?.cvName ? `CV (${user.cvName})` : "CV"} url={user?.cvUrl} />
              {!user?.githubUrl &&
                !user?.linkedinUrl &&
                !user?.twitterUrl &&
                !user?.websiteUrl &&
                !user?.portfolioUrl &&
                !user?.cvUrl && <Empty text="No links added" />}
            </div>
          </Section>
        ) : (
          <Section icon={Building2} title="Company details">
            <div className="grid gap-2.5 sm:grid-cols-2">
              <InfoItem icon={Building2} label="Company" value={user?.companyName} />
              <InfoItem icon={Layers} label="Company size" value={user?.companySize} />
              <InfoItem icon={Briefcase} label="Industry" value={user?.industry} />
              <InfoItem
                icon={Globe}
                label="Website"
                value={user?.companyWebsite || "—"}
                href={normalizeUrl(user?.companyWebsite)}
              />
              <InfoItem icon={Phone} label="Contact phone" value={user?.contactPhone} />
              <InfoItem icon={MapPin} label="Location" value={user?.location} />
              <InfoItem
                icon={Mail}
                label="Preferred communication"
                value={user?.preferredCommunication}
              />
            </div>
          </Section>
        )}
      </div>

      {isDeveloper && (
        <>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Skills */}
            <Section icon={Code2} title="Skills" count={skills.length}>
              {skills.length ? (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Chip key={`${skill}-${index}`}>{skill}</Chip>
                  ))}
                </div>
              ) : (
                <Empty text="No skills added" />
              )}
            </Section>

            {/* Languages */}
            <Section icon={Layers} title="Top languages" count={topLanguages.length}>
              {topLanguages.length ? (
                <div className="flex flex-wrap gap-2">
                  {topLanguages.map((language, index) => (
                    <Chip key={`${language}-${index}`}>{language}</Chip>
                  ))}
                </div>
              ) : (
                <Empty text="No languages tracked" />
              )}
            </Section>
          </div>

          {/* Account & activity */}
          <Section icon={Activity} title="Account & activity">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              <InfoItem
                icon={BadgeCheck}
                label="Profile setup"
                value={user?.SetRepo ? "Completed" : "Not set up"}
              />
              <InfoItem
                icon={Activity}
                label="Portfolio views"
                value={Number(user?.countPortfolio || 0)}
              />
              <InfoItem
                icon={GitFork}
                label="Repositories"
                value={repositories.length}
              />
              <InfoItem
                icon={FileText}
                label="CV file"
                value={user?.cvName || (user?.cvUrl ? "Uploaded" : "Not uploaded")}
              />
            </div>
          </Section>

          {/* Experience */}
          <Section icon={Briefcase} title="Work experience" count={experience.length}>
            {experience.length ? (
              <div className="space-y-3">
                {experience.map((item, index) => (
                  <div
                    key={item?._id || index}
                    className="rounded-lg border border-slate-100 bg-slate-50/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-800">
                          {item?.role || "Role not specified"}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item?.company || "Company not specified"}
                          {item?.period && (
                            <span className="text-slate-400"> · {item.period}</span>
                          )}
                        </p>
                      </div>
                    </div>
                    {item?.description && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <Empty text="No work experience added" />
            )}
          </Section>

          {/* Education */}
          <Section icon={GraduationCap} title="Education" count={education.length}>
            {education.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {education.map((item, index) => (
                  <div
                    key={item?._id || index}
                    className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-500">
                      <GraduationCap size={16} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-800">
                        {item?.degree || "Degree not specified"}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item?.institution || "Institution not specified"}
                        {item?.year && (
                          <span className="text-slate-400"> · {item.year}</span>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty text="No education records" />
            )}
          </Section>

          {/* Repositories */}
          <Section icon={GitFork} title="Portfolio projects" count={repositories.length}>
            {repositories.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {repositories.map((repo, index) => (
                  <div
                    key={repo?.id || repo?._id || index}
                    className="rounded-lg border border-slate-100 bg-slate-50/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-sm font-bold text-slate-800">
                        {repo?.name || "Untitled project"}
                      </h3>
                      {repo?.html_url && (
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="shrink-0 text-slate-400 transition-colors hover:text-indigo-600"
                          aria-label={`Open ${repo.name}`}
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>

                    {repo?.description && (
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500">
                        {repo.description}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
                      {repo?.language && (
                        <span className="inline-flex items-center gap-1">
                          <Code2 size={12} className="text-indigo-500" />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} className="text-amber-500" />
                        {repo?.stargazers_count || 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork size={12} className="text-slate-400" />
                        {repo?.forks_count || 0}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty text="No projects in portfolio" />
            )}
          </Section>
        </>
      )}
    </div>
  );
}

export default UserData;
