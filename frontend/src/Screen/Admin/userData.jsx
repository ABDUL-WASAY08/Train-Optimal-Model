import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  Clock,
  Code2,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Hash,
  Layers,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RefreshCw,
  UserCheck,
  UserRound,
  UserX,
} from "lucide-react";
import { toast } from "sonner";
import RejectUserDialog from "./RejectUserDialog";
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
  if (Array.isArray(value)) {
    if (!value.length) return "—";
    return value
      .map((item) =>
        typeof item === "object" && item !== null
          ? JSON.stringify(item)
          : String(item),
      )
      .join(", ");
  }
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

const prettifyKey = (key) =>
  String(key)
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();

const isEmptyValue = (value) =>
  value === null ||
  value === undefined ||
  value === "" ||
  (Array.isArray(value) && value.length === 0);

const formatSkill = (skill) => {
  if (skill === null || skill === undefined) return "";
  if (typeof skill === "string") return skill;
  if (typeof skill === "object") {
    return skill.name || skill.skill || skill.title || JSON.stringify(skill);
  }
  return String(skill);
};

const formatLanguage = (lang) => {
  if (lang === null || lang === undefined) return "";
  if (typeof lang === "string") return lang;
  if (typeof lang !== "object") return String(lang);

  const name = lang.language || lang.name || lang.lang || lang.title || "Unknown";
  const percentage = lang.percentage ?? lang.percent;
  const count = lang.count;

  if (
    percentage !== undefined &&
    percentage !== null &&
    !Number.isNaN(Number(percentage))
  ) {
    return `${name} (${Math.round(Number(percentage))}%)`;
  }
  if (count !== undefined && count !== null) {
    return `${name} (${count})`;
  }
  return name;
};

function MissingValue() {
  return (
    <span className="text-[10px] font-semibold italic text-orange-500">
      User not mentioned
    </span>
  );
}

function InfoItem({ icon: Icon, label, value, href, format }) {
  const empty = isEmptyValue(value);
  const shown = format ? format(value) : displayValue(value);

  return (
    <div className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/60 p-3 transition-colors hover:bg-white">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-500">
        <Icon size={15} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>
        {empty ? (
          <div className="mt-0.5">
            <MissingValue />
          </div>
        ) : href ? (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="mt-0.5 inline-flex items-center gap-1 break-all text-xs font-semibold text-indigo-600 hover:underline"
          >
            {shown}
            <ExternalLink size={11} className="shrink-0" />
          </a>
        ) : (
          <p className="mt-0.5 break-words text-xs font-semibold text-slate-700">
            {shown}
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

function Chips({ items, format }) {
  const values = (Array.isArray(items) ? items : [])
    .map((item) => format(item))
    .filter(Boolean);

  if (!values.length) return <MissingValue />;

  return (
    <div className="flex flex-wrap gap-1.5">
      {values.map((value, index) => (
        <Chip key={`${value}-${index}`}>{value}</Chip>
      ))}
    </div>
  );
}

function Empty() {
  return (
    <p className="rounded-lg border border-dashed border-orange-200 bg-orange-50/40 px-4 py-6 text-center">
      <MissingValue />
    </p>
  );
}

function EntryFields({ entry, skip = [] }) {
  if (!entry || typeof entry !== "object") {
    return (
      <p className="text-xs font-semibold text-slate-700">
        {displayValue(entry)}
      </p>
    );
  }

  const keys = Object.keys(entry).filter(
    (key) => !key.startsWith("_") && !skip.includes(key),
  );

  if (!keys.length) return null;

  return (
    <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
      {keys.map((key) => (
        <div key={key} className="flex items-start gap-2 text-[11px]">
          <span className="shrink-0 font-bold capitalize text-slate-400">
            {prettifyKey(key)}:
          </span>
          <span className="min-w-0 break-words font-semibold text-slate-600">
            {displayValue(entry[key])}
          </span>
        </div>
      ))}
    </div>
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
    approveUser,
    rejectUser,
    actionUserId,
  } = useAdminStore();

  const [rejectTarget, setRejectTarget] = useState(null);

  const isDeveloper =
    String(user?.role || "").toLowerCase() === "developer";
  const isClient = !isDeveloper;
  const status = String(user?.status || "approved").toLowerCase();
  const isPending = status === "pending";

  const handleApprove = async () => {
    if (!user) return;
    const result = await approveUser(user._id);
    if (result.success) {
      toast.success(
        `${user.name || user.username || "User"} approved successfully`,
      );
    } else {
      toast.error(result.error);
    }
  };

  const handleRejectConfirm = async (reason) => {
    if (!rejectTarget) return;
    const result = await rejectUser(rejectTarget._id, reason);
    if (result.success) {
      toast.success(
        `${rejectTarget.name || rejectTarget.username || "User"} rejected and data removed`,
      );
      setRejectTarget(null);
      onBack();
    } else {
      toast.error(result.error);
    }
  };

  const education = Array.isArray(user?.education) ? user.education : [];
  const experience = Array.isArray(user?.workExperience)
    ? user.workExperience
    : [];
  const skills = Array.isArray(user?.skills) ? user.skills : [];
  const topLanguages = Array.isArray(user?.topLanguages)
    ? user.topLanguages
    : [];

  const heroTags = (skills.length ? skills : topLanguages)
    .map(skills.length ? formatSkill : formatLanguage)
    .filter(Boolean);

  if (selectedUserLoading || (!selectedUserError && !user)) {
    return (
      <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6 lg:p-8">
        <BackButton onBack={onBack} />
        <div className="flex min-h-[45vh] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white shadow-sm">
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
      <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-6 lg:p-8">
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

  const roleLabel = isDeveloper ? "Developer" : "Client";

  return (
    <div className="mx-5  animate-fade-in space-y-5 p-4 sm:p-6 lg:p-8">
      <BackButton onBack={onBack} />

      {/* Profile hero */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-28" />
        <div className="flex flex-col gap-4 px-6 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end">
            <div className="-mt-14 flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl  text-indigo-600 shadow-md">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user?.name || "User"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={42} />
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
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${
                isPending
                  ? "border-amber-200 bg-amber-50 text-amber-700"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isPending ? "bg-amber-500" : "bg-emerald-500"
                }`}
              />
              {isPending ? "Pending approval" : "Approved"}
            </span>

            {isPending && (
              <button
                type="button"
                onClick={handleApprove}
                disabled={actionUserId === user?._id}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1.5 text-[10px] font-bold text-white shadow-sm shadow-indigo-200 transition-all hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <UserCheck size={12} />
                Approve
              </button>
            )}

            <button
              type="button"
              onClick={() => setRejectTarget(user)}
              disabled={actionUserId === user?._id}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-[10px] font-bold text-rose-600 transition-all hover:bg-rose-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <UserX size={12} />
              Reject
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-slate-100 px-6 py-3">
          {heroTags.length ? (
            heroTags
              .slice(0, 8)
              .map((tag, index) => (
                <Chip key={`${tag}-${index}`}>{tag}</Chip>
              ))
          ) : (
            <MissingValue />
          )}
        </div>
      </section>

      {/* Basic details */}
      <Section icon={BadgeCheck} title="Basic details">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem icon={Hash} label="User ID" value={user?._id} />
          <InfoItem icon={UserRound} label="Name" value={user?.name} />
          <InfoItem icon={UserRound} label="Username" value={user?.username} />
          <InfoItem icon={Mail} label="Email" value={user?.email} />
          <InfoItem
            icon={Calendar}
            label="Joined"
            value={user?.createdAt ? formatDate(user.createdAt) : null}
          />
          <InfoItem
            icon={Clock}
            label="Last updated"
            value={user?.updatedAt ? formatDate(user.updatedAt) : null}
          />
          <InfoItem icon={MapPin} label="Location" value={user?.location} />
        </div>
      </Section>

      {/* Bio */}
      <Section icon={FileText} title="Bio">
        {user?.bio ? (
          <p className="whitespace-pre-line text-xs font-medium leading-relaxed text-slate-600">
            {user.bio}
          </p>
        ) : (
          <Empty />
        )}
      </Section>

      {/* Skills & languages */}
      <Section icon={Code2} title="Skills & languages">
        <div className="space-y-4">
          <div>
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Skills
            </p>
            <Chips items={skills} format={formatSkill} />
          </div>
          <div>
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Top languages
            </p>
            <Chips items={topLanguages} format={formatLanguage} />
          </div>
        </div>
      </Section>

      {/* CV & GitHub */}
      <Section icon={FileText} title="CV & GitHub">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem icon={FileText} label="CV name" value={user?.cvName} />
          <InfoItem
            icon={FileText}
            label="CV URL"
            value={user?.cvUrl}
            href={user?.cvUrl ? normalizeUrl(user.cvUrl) : ""}
          />
          <InfoItem
            icon={Code2}
            label="Repository connected"
            value={user?.SetRepo}
          />
        </div>
      </Section>

      {/* Work experience */}
      <Section
        icon={Briefcase}
        title="Work experience"
        count={experience.length}
      >
        {experience.length ? (
          <div className="space-y-3">
            {experience.map((item, index) => (
              <div
                key={item?._id || index}
                className="rounded-lg border border-slate-100 bg-slate-50/60 p-3.5"
              >
                <p className="text-sm font-bold text-slate-800">
                  {[item?.role || item?.title, item?.company]
                    .filter(Boolean)
                    .join(" · ") || "Work experience"}
                </p>
                {item?.period && (
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                    {item.period}
                  </p>
                )}
                {item?.description && (
                  <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                )}
                <EntryFields
                  entry={item}
                  skip={["role", "title", "company", "period", "description"]}
                />
              </div>
            ))}
          </div>
        ) : (
          <Empty />
        )}
      </Section>

      {/* Education */}
      <Section icon={GraduationCap} title="Education" count={education.length}>
        {education.length ? (
          <div className="space-y-3">
            {education.map((item, index) => (
              <div
                key={item?._id || index}
                className="rounded-lg border border-slate-100 bg-slate-50/60 p-3.5"
              >
                <p className="text-sm font-bold text-slate-800">
                  {item?.degree || "Education"}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-slate-500">
                  {[item?.institution, item?.year].filter(Boolean).join(" · ") || (
                    <MissingValue />
                  )}
                </p>
                <EntryFields
                  entry={item}
                  skip={["degree", "institution", "year"]}
                />
              </div>
            ))}
          </div>
        ) : (
          <Empty />
        )}
      </Section>

      {/* Company details (clients only) */}
      {isClient && (
        <Section icon={Building2} title="Company details">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem
              icon={Building2}
              label="Company name"
              value={user?.companyName}
            />
            <InfoItem
              icon={Layers}
              label="Company size"
              value={user?.companySize}
            />
            <InfoItem
              icon={Briefcase}
              label="Industry"
              value={user?.industry}
            />
            <InfoItem
              icon={Phone}
              label="Contact phone"
              value={user?.contactPhone}
            />
            <InfoItem
              icon={MessageSquare}
              label="Preferred communication"
              value={user?.preferredCommunication}
            />
            <InfoItem
              icon={Globe}
              label="Company website"
              value={user?.companyWebsite}
              href={
                user?.companyWebsite
                  ? normalizeUrl(user.companyWebsite)
                  : ""
              }
            />
          </div>
        </Section>
      )}

      {/* Raw record */}
      <details className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <summary className="cursor-pointer text-xs font-bold text-slate-600">
          Raw record (all stored fields)
        </summary>
        <pre className="mt-3 max-h-96 overflow-auto rounded-lg bg-slate-950 p-4 text-[10px] leading-relaxed text-slate-200">
          {JSON.stringify(user, null, 2)}
        </pre>
      </details>

      {rejectTarget && (
        <RejectUserDialog
          user={rejectTarget}
          onClose={() => setRejectTarget(null)}
          onConfirm={handleRejectConfirm}
          processing={actionUserId === rejectTarget._id}
        />
      )}
    </div>
  );
}

export default UserData;
