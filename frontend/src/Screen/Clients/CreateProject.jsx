
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Building2,
  CalendarClock,
  CheckCircle2,
  DollarSign,
  FileText,
  ListChecks,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  Send,
  Sparkles,
  User2,
  X,
  Eye,
  Clock3,
} from "lucide-react";
import { useAuthStore } from "../../zustand/useAuthStore";
import { useClientStore } from "./useClientStore";

const EMPTY_FORM = {
  title: "",
  description: "",
  budget: "",
  expectedDeliveryDays: "",
  projectRequirement: "",
  deliverables: "",
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/70";

function Field({ label, icon: Icon, children, hint }) {
  return (
    <label className="block space-y-2">
      <span className="flex items-center gap-2 text-xs font-bold text-slate-700">
        {Icon && <Icon size={15} className="text-indigo-500" />}
        {label}
      </span>

      {children}

      {hint && (
        <span className="block text-[11px] text-slate-400">
          {hint}
        </span>
      )}
    </label>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={17} />
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-900">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        )}
      </div>
    </div>
  );
}

const getPreferredContact = (user) => {
  const preference = (user?.preferredCommunication || "").toLowerCase();

  if (preference === "phone" || preference === "whatsapp") {
    return {
      label: user?.preferredCommunication,
      value: user?.contactPhone || "Not provided",
      icon: Phone,
    };
  }

  if (
    preference === "email" ||
    preference === "slack" ||
    preference === "video call"
  ) {
    return {
      label: user?.preferredCommunication,
      value: user?.email || "Not provided",
      icon: Mail,
    };
  }

  return {
    label: "Contact",
    value: user?.email || user?.contactPhone || "Not provided",
    icon: MessageCircle,
  };
};

function CreateProject() {
  const { user } = useAuthStore();
  const { createProject, projectSaving } = useClientStore();

  const [form, setForm] = useState(EMPTY_FORM);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const preferredContact = getPreferredContact(user);
  const ContactIcon = preferredContact.icon;

  const allSkills = useMemo(() => {
    const pending = skillInput
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    return [...new Set([...skills, ...pending])];
  }, [skills, skillInput]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addSkill = () => {
    const parts = skillInput
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    if (!parts.length) return;

    setSkills((prev) => [...new Set([...prev, ...parts])]);
    setSkillInput("");
  };

  const removeSkill = (skill) => {
    setSkills((prev) => prev.filter((item) => item !== skill));
  };

  const handleSkillKeyDown = (event) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill();
      return;
    }

    if (event.key === "Backspace" && !skillInput && skills.length) {
      setSkills((prev) => prev.slice(0, -1));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Project title and description are required");
      return;
    }

    const result = await createProject({
      ...form,
      budget: Number(form.budget),
      expectedDeliveryDays: Number(form.expectedDeliveryDays),
      requiredSkills: allSkills,
    });

    if (!result.success) {
      toast.error(result.error || "Failed to publish project");
      return;
    }

    toast.success(result.message || "Project published successfully");
    setForm(EMPTY_FORM);
    setSkills([]);
    setSkillInput("");
  };

  const displayName = user?.name || user?.username || "Client";
  const initials = displayName.slice(0, 2).toUpperCase();

  const completionItems = [
    Boolean(form.title.trim()),
    Boolean(form.description.trim()),
    Boolean(form.budget),
    Boolean(form.expectedDeliveryDays),
    allSkills.length > 0,
    Boolean(form.projectRequirement.trim()),
    Boolean(form.deliverables.trim()),
  ];

  const completedCount = completionItems.filter(Boolean).length;
  const completion = Math.round((completedCount / completionItems.length) * 100);

  return (
    <div className="mx-5 space-y-7 p-4 sm:p-6 lg:p-8">
      {/* Page heading */}
      <div className="animate-in">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Create a project
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-500">
              Share your idea, define the scope, and find the right developers
              for your project.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-600">
              {completion}%
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800">
                Form progress
              </p>
              <p className="text-[11px] text-slate-400">
                {completedCount} of 7 sections completed
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-500 ease-out"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-md sm:p-7"
        >
          {/* Project details */}
          <section className="space-y-5">
            <SectionHeading
              icon={FileText}
              title="Project details"
              description="Start with the basic information about your project."
            />

            <Field label="Project title" icon={Sparkles}>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                placeholder="e.g. Build a healthcare booking platform"
                className={inputClass}
              />
            </Field>

            <Field label="Description" icon={FileText}>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Explain what you want to build and what problem it solves..."
                className={`${inputClass} resize-none`}
              />
            </Field>

            <Field
              label="Required skills"
              icon={ListChecks}
              hint="Type a skill and press Enter or comma to add it."
            >
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 transition-all duration-300 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-100/70">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex animate-in items-center gap-1.5 rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-100"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="rounded-full text-indigo-400 transition-colors hover:text-red-500"
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={13} />
                    </button>
                  </span>
                ))}

                <input
                  type="text"
                  value={skillInput}
                  onChange={(event) => setSkillInput(event.target.value)}
                  onKeyDown={handleSkillKeyDown}
                  onBlur={addSkill}
                  placeholder={
                    skills.length
                      ? "Add another skill..."
                      : "React, Node.js, MongoDB..."
                  }
                  className="min-w-[140px] flex-1 border-none bg-transparent px-1 py-1 text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={addSkill}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition-all duration-200 hover:scale-105 hover:bg-indigo-100 active:scale-95"
                  aria-label="Add skill"
                >
                  <Plus size={16} />
                </button>
              </div>
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Budget (USD)" icon={DollarSign}>
                <input
                  type="number"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  required
                  min="0"
                  step="1"
                  placeholder="e.g. 2500"
                  className={inputClass}
                />
              </Field>

              <Field label="Expected delivery days" icon={CalendarClock}>
                <input
                  type="number"
                  name="expectedDeliveryDays"
                  value={form.expectedDeliveryDays}
                  onChange={handleChange}
                  required
                  min="1"
                  step="1"
                  placeholder="e.g. 30"
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {/* Scope */}
          <section className="space-y-5">
            <SectionHeading
              icon={ListChecks}
              title="Project scope"
              description="Make the expectations and final outcome clear."
            />

            <Field label="Project requirements" icon={ListChecks}>
              <textarea
                name="projectRequirement"
                value={form.projectRequirement}
                onChange={handleChange}
                rows={4}
                placeholder="List the functional and technical requirements..."
                className={`${inputClass} resize-none`}
              />
            </Field>

            <Field label="Deliverables" icon={CheckCircle2}>
              <textarea
                name="deliverables"
                value={form.deliverables}
                onChange={handleChange}
                rows={4}
                placeholder="What should be delivered at the end of the project?"
                className={`${inputClass} resize-none`}
              />
            </Field>
          </section>

          {/* Submit */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-slate-400">
              You can review your project before publishing.
            </p>

            <button
              type="submit"
              disabled={projectSaving}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
              {projectSaving ? "Publishing..." : "Publish project"}
            </button>
          </div>
        </form>

        {/* Live preview */}
        <aside className="min-w-0">
          <div className="space-y-4 lg:sticky lg:top-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Project preview
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  This is how your project will appear.
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                LIVE
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:shadow-lg">
              {/* Preview header */}
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Project listing
                </span>
                <Eye size={15} className="text-slate-400" />
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {/* Client info */}
                <div className="flex items-start gap-3 border-b border-slate-100 pb-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={displayName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      initials
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {displayName}
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                      <Building2 size={13} className="shrink-0" />
                      {user?.companyName || "Company name"}
                    </p>

                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-slate-500">
                      <ContactIcon size={13} className="shrink-0" />
                      {preferredContact.label}: {preferredContact.value}
                    </p>
                  </div>
                </div>

                {/* Project title and description */}
                <div>
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                    Project overview
                  </p>

                  <h2 className="break-words text-lg font-bold leading-snug text-slate-900 transition-colors duration-200">
                    {form.title.trim() || "Your project title"}
                  </h2>

                  <p className="mt-2 whitespace-pre-line break-words text-xs leading-6 text-slate-500">
                    {form.description.trim() ||
                      "Your project description will appear here as you type."}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Required skills
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {allSkills.length ? (
                      allSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1.5 text-[10px] font-semibold text-indigo-700 transition-all duration-200 hover:bg-indigo-100"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">
                        No skills added yet
                      </span>
                    )}
                  </div>
                </div>

                {/* Budget and timeline */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition-colors duration-200 hover:border-indigo-200">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <DollarSign size={12} />
                      Budget
                    </p>

                    <p className="mt-2 text-base font-bold text-slate-900">
                      {form.budget
                        ? `$${Number(form.budget).toLocaleString()}`
                        : "—"}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition-colors duration-200 hover:border-indigo-200">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <Clock3 size={12} />
                      Delivery
                    </p>

                    <p className="mt-2 text-base font-bold text-slate-900">
                      {form.expectedDeliveryDays
                        ? `${form.expectedDeliveryDays} days`
                        : "—"}
                    </p>
                  </div>
                </div>

                {/* Requirements */}
                <div className="space-y-4 border-t border-slate-100 pt-5">
                  <div>
                    <p className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <ListChecks size={14} className="text-indigo-500" />
                      Requirements
                    </p>

                    <p className="mt-2 whitespace-pre-line break-words text-xs leading-6 text-slate-500">
                      {form.projectRequirement.trim() ||
                        "No requirements added yet."}
                    </p>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 text-xs font-bold text-slate-800">
                      <CheckCircle2 size={14} className="text-indigo-500" />
                      Deliverables
                    </p>

                    <p className="mt-2 whitespace-pre-line break-words text-xs leading-6 text-slate-500">
                      {form.deliverables.trim() ||
                        "No deliverables added yet."}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center gap-2 border-t border-slate-100 pt-4 text-[11px] text-slate-400">
                  <User2 size={13} />
                  Posted by {displayName}
                  {user?.location ? ` · ${user.location}` : ""}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600">
                  <Sparkles size={15} />
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Make your project stand out
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                    Add clear requirements, realistic deadlines, and the
                    skills developers need to complete your project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CreateProject;
