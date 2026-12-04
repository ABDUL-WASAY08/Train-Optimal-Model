import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  CalendarClock,
  CheckCircle2,
  FileText,
  ListChecks,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User2,
  Users,
  Wallet,
} from "lucide-react";
import api from "../../api/axios";

const getPreferredContact = (client) => {
  const preference = (client?.preferredCommunication || "").toLowerCase();

  if (preference === "phone" || preference === "whatsapp") {
    return {
      label: client?.preferredCommunication || "Phone",
      value: client?.contactPhone || "Not provided",
      icon: Phone,
    };
  }
  if (preference === "email" || preference === "slack" || preference === "video call") {
    return {
      label: client?.preferredCommunication || "Email",
      value: client?.email || "Not provided",
      icon: Mail,
    };
  }
  return {
    label: client?.preferredCommunication || "Contact",
    value: client?.email || client?.contactPhone || "Not provided",
    icon: MessageCircle,
  };
};

const formatBudget = (budget) => {
  const value = Number(budget);
  return Number.isFinite(value) ? `$${value.toLocaleString()}` : "Not set";
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
};

const getInitials = (value) => {
  const parts = String(value || "Client")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "CL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

function MarketplaceProject() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    api
      .get(`/projects/marketplace/${projectId}`, { signal: controller.signal })
      .then((response) => {
        if (cancelled) return;
        setProject(response.data?.data || null);
      })
      .catch((requestError) => {
        if (cancelled || requestError?.code === "ERR_CANCELED") return;
        setError(
          requestError?.response?.data?.message ||
            "Failed to load this project proposal."
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [projectId]);

  const goBack = () => {
    navigate("/dashboard", { state: { activeItem: "MARKETPLACE" } });
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-5">
        <div className="h-8 w-32 animate-pulse rounded-xl bg-slate-200" />
        <div className="animate-pulse rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-slate-200" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/3 rounded bg-slate-200" />
              <div className="h-3 w-1/4 rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-6 h-5 w-2/3 rounded bg-slate-200" />
          <div className="mt-3 space-y-2">
            <div className="h-3 w-full rounded bg-slate-100" />
            <div className="h-3 w-5/6 rounded bg-slate-100" />
            <div className="h-3 w-4/6 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft size={14} />
          Back to Marketplace
        </button>
        <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-10 text-center">
          <FileText size={28} className="mx-auto text-rose-300" />
          <p className="mt-3 text-sm font-bold text-rose-700">
            Proposal unavailable
          </p>
          <p className="mt-1 text-xs text-rose-600/80">
            {error || "This project is no longer open for bids."}
          </p>
        </div>
      </div>
    );
  }

  const client = project.clientId || {};
  const preferredContact = getPreferredContact(client);
  const ContactIcon = preferredContact.icon;
  const skills = Array.isArray(project.requiredSkills)
    ? project.requiredSkills.filter(Boolean)
    : [];

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50"
        >
          <ArrowLeft size={14} />
          Back to Marketplace
        </button>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">
          Open for bids
        </span>
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <header className="border-b border-slate-100 bg-gradient-to-br from-slate-50 to-indigo-50/40 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-600 text-white">
                {client.avatarUrl ? (
                  <img
                    src={client.avatarUrl}
                    alt={client.companyName || "Company"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-black tracking-wide">
                    {getInitials(client.companyName || client.name)}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-600">
                  Project proposal
                </p>
                <h1 className="mt-1 text-xl font-black text-slate-900 sm:text-2xl">
                  {client.companyName || client.name || "Client"}
                </h1>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  {client.industry && (
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 size={12} className="text-slate-400" />
                      {client.industry}
                    </span>
                  )}
                  {client.companySize && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={12} className="text-slate-400" />
                      {client.companySize} employees
                    </span>
                  )}
                  {client.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={12} className="text-slate-400" />
                      {client.location}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-xs sm:min-w-56">
              <p className="flex items-center gap-1.5 font-bold text-slate-900">
                <User2 size={13} className="text-indigo-500" />
                {client.name || "Client contact"}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-slate-500">
                <ContactIcon size={12} className="shrink-0" />
                <span className="truncate">
                  {preferredContact.label}: {preferredContact.value}
                </span>
              </p>
            </div>
          </div>
        </header>

        <div className="p-6 sm:p-8">
          <section>
            <h2 className="text-lg font-black text-slate-900 sm:text-xl">
              {project.title || "Untitled project"}
            </h2>
            <p className="mt-1 text-xs font-semibold text-slate-400">
              Posted {formatDate(project.createdAt)}
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  <Wallet size={12} className="text-indigo-500" /> Budget
                </p>
                <p className="mt-1 text-xl font-black text-slate-900">
                  {formatBudget(project.budget)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  <CalendarClock size={12} className="text-indigo-500" /> Expected delivery
                </p>
                <p className="mt-1 text-xl font-black text-slate-900">
                  {project.expectedDeliveryDays
                    ? `${project.expectedDeliveryDays} days`
                    : "Flexible"}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-7 border-t border-slate-100 pt-6">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <FileText size={15} className="text-indigo-600" /> Project description
            </h3>
            <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600">
              {project.description || "No description provided."}
            </p>
          </section>

          <section className="mt-7 border-t border-slate-100 pt-6">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <ListChecks size={15} className="text-indigo-600" /> Required skills
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {skills.length ? (
                skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-bold text-indigo-700"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400">No specific skills listed.</span>
              )}
            </div>
          </section>

          <div className="mt-7 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2">
            <section>
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <ListChecks size={15} className="text-indigo-600" /> Project requirements
              </h3>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                {project.projectRequirement || "No additional requirements provided."}
              </p>
            </section>

            <section>
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                <CheckCircle2 size={15} className="text-indigo-600" /> Deliverables
              </h3>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                {project.deliverables || "No deliverables listed."}
              </p>
            </section>
          </div>
        </div>

        <footer className="flex items-start gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-8">
          <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" />
          <p className="text-[11px] leading-relaxed text-slate-500">
            This proposal is submitted directly by the client through TOM. Review
            the requirements carefully before placing your bid.
          </p>
        </footer>
      </article>
    </div>
  );
}

export default MarketplaceProject;
