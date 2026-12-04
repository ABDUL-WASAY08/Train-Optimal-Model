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

function Field({ label, icon: Icon, children, hint }) {
  return (
    <label className="block space-y-1.5">
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600">
        {Icon && <Icon size={13} className="text-indigo-500" />}
        {label}
      </span>
      {children}
      {hint && <span className="block text-[11px] text-slate-400">{hint}</span>}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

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
    setForm((prev) => ({ ...prev, [name]: value }));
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

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          <Building2 size={12} />
          Client Account
        </div>
        <h1 className="mt-3 text-2xl font-black text-slate-900">
          Company & contact details
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Keep your company profile and preferred contact information up to date.
        </p>
      </div>

      <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={displayName}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-sm font-black tracking-wide">{initials}</span>
          )}
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-base font-extrabold text-slate-900">
            {displayName}
          </h2>
          <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-500">
            <Mail size={12} className="shrink-0" />
            <span className="truncate">{user?.email || "No email"}</span>
          </p>
        </div>
        <span className="ml-auto hidden rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase text-emerald-700 sm:inline">
          {user?.role || "client"}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                completion.percent === 100
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-amber-50 text-amber-600"
              }`}
            >
              <BadgeCheck size={18} />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">
                Account completion
              </h3>
              <p className="text-xs text-slate-500">
                {completion.completed} of {completion.total} fields completed
              </p>
            </div>
          </div>
          <span
            className={`text-2xl font-black tabular-nums ${
              completion.percent === 100 ? "text-emerald-600" : "text-amber-600"
            }`}
          >
            {completion.percent}%
          </span>
        </div>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              completion.percent === 100 ? "bg-emerald-500" : "bg-amber-500"
            }`}
            style={{ width: `${completion.percent}%` }}
          />
        </div>

        {completion.missing.length > 0 ? (
          <div className="mt-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Missing fields
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {completion.missing.map((field) => (
                <span
                  key={field}
                  className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700"
                >
                  {field}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-slate-500">
              Complete all fields to unlock the rest of your workspace.
            </p>
          </div>
        ) : (
          <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600">
            <BadgeCheck size={13} /> All details complete — workspace unlocked.
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <section className="space-y-4">
          <h3 className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-extrabold text-slate-900">
            <User2 size={15} className="text-indigo-600" />
            Profile
          </h3>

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

          <Field label="Bio" icon={MessageCircle} hint="A short description about you or your company.">
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows={4}
              maxLength={500}
              placeholder="Tell developers about your company and what you build..."
              className={`${inputClass} resize-none`}
            />
          </Field>
        </section>

        <section className="space-y-4">
          <h3 className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-extrabold text-slate-900">
            <Building2 size={15} className="text-indigo-600" />
            Company
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company name" icon={Building2}>
              <input
                type="text"
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Acme Inc."
                className={inputClass}
              />
            </Field>

            <Field label="Company size" icon={Users}>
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

            <Field label="Company website" icon={Globe}>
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

        <section className="space-y-4">
          <h3 className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-extrabold text-slate-900">
            <Phone size={15} className="text-indigo-600" />
            Contact
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Contact phone number" icon={Phone}>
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

            <Field label="Preferred communication" icon={MessageCircle}>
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

        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleReset}
            disabled={accountSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCcw size={14} />
            Reset
          </button>
          <button
            type="submit"
            disabled={accountSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={14} />
            {accountSaving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-extrabold text-rose-700">Danger zone</h3>
            <p className="mt-1 text-xs text-rose-600/80">
              Permanently delete your account and all associated data. This action
              cannot be undone.
            </p>
          </div>
          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={isDeleting || accountSaving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 size={14} />
            {isDeleting ? "Deleting..." : "Delete account"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientAccounts;
