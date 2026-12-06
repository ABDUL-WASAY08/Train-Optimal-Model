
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

  if (
    preference === "email" ||
    preference === "slack" ||
    preference === "video call"
  ) {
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
  if (budget === null || budget === undefined || budget === "") {
    return "Not set";
  }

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

function InfoSection({ title, icon: Icon, children }) {
  return (
    <section className="border-t border-slate-100 pt-5">
      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-800">
        <Icon size={16} className="text-indigo-600" />
        {title}
      </h3>
      <div className="mt-3 text-sm leading-6 text-slate-600">
        {children}
      </div>
    </section>
  );
}

function MarketplaceProject() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    setLoading(true);
    setError("");

    api
      .get(`/projects/marketplace/${projectId}`, {
        signal: controller.signal,
      })
      .then((response) => {
        if (!cancelled) {
          setProject(response.data?.data || null);
        }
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
    navigate("/dashboard", {
      state: { activeItem: "MARKETPLACE" },
    });
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl animate-pulse space-y-5">
        <div className="h-8 w-36 rounded-lg bg-slate-200" />

        <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="h-5 w-40 rounded bg-slate-200" />
            <div className="mt-5 h-8 w-3/4 rounded bg-slate-200" />
            <div className="mt-4 h-3 w-full rounded bg-slate-100" />
            <div className="mt-2 h-3 w-5/6 rounded bg-slate-100" />
            <div className="mt-8 h-4 w-32 rounded bg-slate-200" />
            <div className="mt-4 h-20 rounded bg-slate-100" />
          </div>

          <div className="h-72 rounded-xl border border-slate-200 bg-white p-6">
            <div className="h-5 w-32 rounded bg-slate-200" />
            <div className="mt-6 h-20 rounded bg-slate-100" />
            <div className="mt-5 h-16 rounded bg-slate-100" />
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
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to Marketplace
        </button>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <FileText size={30} className="mx-auto text-slate-300" />

          <h2 className="mt-3 text-base font-bold text-slate-800">
            Proposal unavailable
          </h2>

          <p className="mt-1 text-sm text-slate-500">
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
    <div className="mx-auto max-w-6xl space-y-5 pb-8">

      {/* Top navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to Marketplace
        </button>

        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Open for bids
        </span>
      </div>

      {/* Main layout */}
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">

        {/* Main project content */}
        <main className="min-w-0 rounded-xl border border-slate-200 bg-white">

          {/* Project heading */}
          <div className="p-5 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Project proposal
            </p>

            <h1 className="mt-2 text-2xl font-black leading-tight text-slate-900 sm:text-3xl">
              {project.title || "Untitled project"}
            </h1>

            <p className="mt-3 text-xs text-slate-400">
              Posted on {formatDate(project.createdAt)}
            </p>

            <div className="mt-6">
              <h2 className="flex items-center gap-2 text-sm font-bold text-slate-800">
                <FileText size={16} className="text-indigo-600" />
                Project description
              </h2>

              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                {project.description || "No description provided."}
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="border-t border-slate-100 px-5 py-5 sm:px-7">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <ListChecks size={16} className="text-indigo-600" />
              Required skills
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {skills.length ? (
                skills.map((skill, index) => (
                  <span
                    key={`${skill}-${index}`}
                    className="rounded-md border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No specific skills listed.
                </p>
              )}
            </div>
          </div>

          {/* Requirements and deliverables */}
          <div className="grid gap-6 border-t border-slate-100 p-5 sm:grid-cols-2 sm:p-7">
            <InfoSection title="Project requirements" icon={ListChecks}>
              <p className="whitespace-pre-line">
                {project.projectRequirement ||
                  "No additional requirements provided."}
              </p>
            </InfoSection>

            <InfoSection title="Deliverables" icon={CheckCircle2}>
              <p className="whitespace-pre-line">
                {project.deliverables || "No deliverables listed."}
              </p>
            </InfoSection>
          </div>

          {/* Footer note */}
          <div className="flex items-start gap-3 rounded-b-xl border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-7">
            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-emerald-600"
            />
            <p className="text-xs leading-5 text-slate-500">
              Review the project requirements and deliverables carefully before
              placing your bid.
            </p>
          </div>
        </main>

        {/* Right sidebar */}
        <aside className="space-y-5">

          {/* Budget and delivery */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-slate-800">
              Project overview
            </h2>

            <div className="mt-5">
              <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Wallet size={14} className="text-indigo-500" />
                Project budget
              </p>

              <p className="mt-1 text-2xl font-black text-slate-900">
                {formatBudget(project.budget)}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <CalendarClock size={14} className="text-indigo-500" />
                Expected delivery
              </p>

              <p className="mt-1 text-base font-bold text-slate-800">
                {project.expectedDeliveryDays
                  ? `${project.expectedDeliveryDays} days`
                  : "Flexible"}
              </p>
            </div>
          </section>

          {/* Client information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-bold text-slate-800">
              About the client
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-indigo-600 text-sm font-bold text-white">
                {client.avatarUrl ? (
                  <img
                    src={client.avatarUrl}
                    alt={client.companyName || "Company"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(client.companyName || client.name)
                )}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {client.companyName || client.name || "Client"}
                </p>

                <p className="text-xs text-slate-400">
                  {client.industry || "Client"}
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
              {client.name && (
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <User2 size={14} className="shrink-0 text-slate-400" />
                  <span>{client.name}</span>
                </div>
              )}

              {client.companySize && (
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Users size={14} className="shrink-0 text-slate-400" />
                  <span>{client.companySize} employees</span>
                </div>
              )}

              {client.location && (
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <MapPin size={14} className="shrink-0 text-slate-400" />
                  <span>{client.location}</span>
                </div>
              )}

              <div className="flex items-start gap-2 text-xs text-slate-600">
                <ContactIcon
                  size={14}
                  className="mt-0.5 shrink-0 text-slate-400"
                />

                <div className="min-w-0">
                  <p className="font-semibold text-slate-700">
                    {preferredContact.label}
                  </p>
                  <p className="mt-0.5 break-words text-slate-500">
                    {preferredContact.value}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default MarketplaceProject;
