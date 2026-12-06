
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  BadgeCheck,
  Building2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Save,
  Trash2,
  User2,
  Users,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { useAuthStore } from "../../zustand/useAuthStore";
import {
  getClientProfileCompletion,
  useClientStore,
} from "./useClientStore";

const EMPTY_FORM = {
  username: "",
  companyName: "",
  companySize: "",
  industry: "",
  bio: "",
  companyWebsite: "",
  contactPhone: "",
  email: "",
  location: "",
  preferredCommunication: "",
};

const COMPANY_SIZES = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "501-1000",
  "1001-5000",
  "5000+",
];

const INDUSTRIES = [
  "Health",
  "Education",
  "Finance",
  "E-commerce",
  "Technology",
  "Real Estate",
  "Manufacturing",
  "Media",
  "Logistics",
  "Hospitality",
  "Other",
];

const COMMUNICATION_OPTIONS = [
  "Email",
  "Phone",
  "WhatsApp",
  "Slack",
  "Video Call",
];

const mapUserToForm = (user) => ({
  username: user?.username || "",
  companyName: user?.companyName || "",
  companySize: user?.companySize || "",
  industry: user?.industry || "",
  bio: user?.bio || "",
  companyWebsite: user?.companyWebsite || "",
  contactPhone: user?.contactPhone || "",
  email: user?.email || "",
  location: user?.location || "",
  preferredCommunication: user?.preferredCommunication || "",
});

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

function Field({ label, icon: Icon, children, hint }) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 transition-colors">
        {Icon && <Icon size={13} className="text-blue-500" />}
        {label}
      </span>

      {children}

      {hint && (
        <span className="block text-[10px] text-slate-400">{hint}</span>
      )}
    </label>
  );
}

function SectionHeading({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2 border-b border-slate-100 pb-3 text-sm font-bold text-slate-800">
      <span className="rounded-md bg-blue-50 p-1.5 text-blue-600">
        <Icon size={15} />
      </span>
      {children}
    </h3>
  );
}

function ClientAccounts() {
  const navigate = useNavigate();
  const { user, fetchProfile, deleteAccount } = useAuthStore();
  const { updateClientProfile, accountSaving } = useClientStore();

  const [form, setForm] = useState(EMPTY_FORM);
  const [isDeleting, setIsDeleting] = useState(false);

  const initializedRef = useRef(false);

  const completion = getClientProfileCompletion(form);

  useEffect(() => {
    if (!user) {
      fetchProfile();
      return;
    }

    if (!initializedRef.current) {
      setForm(mapUserToForm(user));
      initializedRef.current = true;
    }
  }, [user, fetchProfile]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setForm(mapUserToForm(user));
    toast.info("Changes discarded");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const result = await updateClientProfile(form);

    if (!result.success) {
      toast.error(result.error || "Failed to update account");
      return;
    }

    initializedRef.current = false;
    await fetchProfile();

    toast.success(result.message || "Account updated successfully");
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Delete your account permanently? This will remove your profile and cannot be undone."
    );

    if (!confirmed) return;

    setIsDeleting(true);

    const result = await deleteAccount();

    setIsDeleting(false);

    if (!result.success) {
      toast.error(result.error || "Failed to delete account");
      return;
    }

    toast.success(result.message || "Account deleted successfully");
    navigate("/Authorization", { replace: true });
  };

  const displayName = user?.name || user?.username || "Client";
  const initials = displayName.slice(0, 2).toUpperCase();

  const isComplete = completion.percent === 100;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-5 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-5  space-y-5">

        {/* PAGE HEADER */}
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
           

            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Company & Contact Details
            </h1>

            <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">
              Manage your company profile and keep your contact information up
              to date.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] font-semibold text-slate-500 shadow-sm">
            <ShieldCheck size={14} className="text-blue-500" />
            Account Settings
          </span>
        </header>

        {/* PROFILE CARD */}
        <section className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-md sm:p-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-blue-100 bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-105">
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-extrabold">{initials}</span>
            )}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600">
              {displayName}
            </h2>

            <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
              <Mail size={12} className="shrink-0 text-slate-400" />
              <span className="truncate">{user?.email || "No email"}</span>
            </p>
          </div>

          <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-bold capitalize text-blue-600 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            {user?.role || "client"}
          </span>
        </section>

        {/* ACCOUNT COMPLETION */}
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-200 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  isComplete
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <BadgeCheck size={19} />
              </span>

              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Account Completion
                </h3>

                <p className="mt-0.5 text-[11px] text-slate-500">
                  {completion.completed} of {completion.total} fields completed
                </p>
              </div>
            </div>

            <span
              className={`text-xl font-extrabold tabular-nums ${
                isComplete ? "text-emerald-600" : "text-blue-600"
              }`}
            >
              {completion.percent}%
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isComplete ? "bg-emerald-500" : "bg-blue-500"
              }`}
              style={{ width: `${completion.percent}%` }}
            />
          </div>

          {completion.missing.length > 0 ? (
            <div className="mt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Missing Fields
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {completion.missing.map((field) => (
                  <span
                    key={field}
                    className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-blue-600"
                  >
                    {field}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-[10px] text-slate-400">
                Complete all fields to unlock the rest of your workspace.
              </p>
            </div>
          ) : (
            <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
              <BadgeCheck size={13} />
              All details complete — workspace unlocked.
            </p>
          )}
        </section>

        {/* PROFILE FORM */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="space-y-6 p-4 sm:p-6">

            {/* PROFILE */}
            <section className="space-y-4">
              <SectionHeading icon={User2}>Profile Information</SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Username" icon={User2}>
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="your-username"
                    className={inputClass}
                  />
                </Field>

                <Field label="Email" icon={Mail}>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field
                label="Bio"
                icon={MessageCircle}
                hint="A short description about you or your company."
              >
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows={3}
                  maxLength={500}
                  placeholder="Tell developers about your company and what you build..."
                  className={`${inputClass} resize-none`}
                />
              </Field>
            </section>

            {/* COMPANY */}
            <section className="space-y-4">
              <SectionHeading icon={Building2}>Company Information</SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Company Name" icon={Building2}>
                  <input
                    type="text"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    className={inputClass}
                  />
                </Field>

                <Field label="Company Size" icon={Users}>
                  <select
                    name="companySize"
                    value={form.companySize}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select company size</option>
                    {COMPANY_SIZES.map((size) => (
                      <option key={size} value={size}>
                        {size} employees
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Industry" icon={Building2}>
                  <input
                    type="text"
                    name="industry"
                    value={form.industry}
                    onChange={handleChange}
                    list="industry-options"
                    placeholder="e.g. Health, Education"
                    className={inputClass}
                  />

                  <datalist id="industry-options">
                    {INDUSTRIES.map((industry) => (
                      <option key={industry} value={industry} />
                    ))}
                  </datalist>
                </Field>

                <Field label="Company Website" icon={Globe}>
                  <input
                    type="url"
                    name="companyWebsite"
                    value={form.companyWebsite}
                    onChange={handleChange}
                    placeholder="https://company.com"
                    className={inputClass}
                  />
                </Field>
              </div>
            </section>

            {/* CONTACT */}
            <section className="space-y-4">
              <SectionHeading icon={Phone}>Contact Information</SectionHeading>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Contact Phone Number" icon={Phone}>
                  <input
                    type="tel"
                    name="contactPhone"
                    value={form.contactPhone}
                    onChange={handleChange}
                    placeholder="+92 300 1234567"
                    className={inputClass}
                  />
                </Field>

                <Field label="Location" icon={MapPin}>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                    className={inputClass}
                  />
                </Field>

                <Field label="Preferred Communication" icon={MessageCircle}>
                  <select
                    name="preferredCommunication"
                    value={form.preferredCommunication}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">Select preference</option>
                    {COMMUNICATION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
            </section>
          </div>

          {/* FORM ACTIONS */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              onClick={handleReset}
              disabled={accountSaving}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RotateCcw size={14} />
              Reset Changes
            </button>

            <button
              type="submit"
              disabled={accountSaving}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-100 active:translate-y-0 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={14} />
              {accountSaving ? "Saving..." : "Save Changes"}
              {!accountSaving && <ArrowRight size={13} />}
            </button>
          </div>
        </form>

        {/* DANGER ZONE */}
        <section className="rounded-xl border border-rose-100 bg-white p-4 shadow-sm transition-all duration-300 hover:border-rose-200 sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-rose-50 p-1.5 text-rose-600">
                  <Trash2 size={15} />
                </span>

                <h3 className="text-sm font-bold text-slate-800">
                  Danger Zone
                </h3>
              </div>

              <p className="mt-2 max-w-xl text-[11px] leading-relaxed text-slate-500">
                Permanently delete your account and all associated data. This
                action cannot be undone.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDeleteAccount}
              disabled={isDeleting || accountSaving}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-600 hover:text-white hover:shadow-md hover:shadow-rose-100 active:translate-y-0 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 size={14} />
              {isDeleting ? "Deleting..." : "Delete Account"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default ClientAccounts;
