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
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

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

const getPreferredContact = (user) => {
  const preference = (user?.preferredCommunication || "").toLowerCase();

  if (preference === "phone" || preference === "whatsapp") {
    return {
      label: user?.preferredCommunication,
      value: user?.contactPhone || "Not provided",
      icon: Phone,
    };
  }
  if (preference === "email" || preference === "slack" || preference === "video call") {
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

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          <Sparkles size={12} />
          New Project
        </div>
        <h1 className="mt-3 text-2xl font-black text-slate-900">
          Create a project
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Describe the work, set a budget and timeline, then publish it to developers.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <section className="space-y-4">
            <h3 className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-extrabold text-slate-900">
              <FileText size={15} className="text-indigo-600" />
              Project details
            </h3>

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
                placeholder="Describe what the project is about..."
                className={`${inputClass} resize-none`}
              />
            </Field>

            <Field
              label="Required skills"
              icon={ListChecks}
              hint="Type a skill and press Enter or comma to add it."
            >
              <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-2 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="text-indigo-400 transition-colors hover:text-indigo-700"
                      aria-label={`Remove ${skill}`}
                    >
                      <X size={11} />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  value={skillInput}
                  onChange={(event) => setSkillInput(event.target.value)}
                  onKeyDown={handleSkillKeyDown}
                  onBlur={addSkill}
                  placeholder={skills.length ? "Add more..." : "React, Node.js, MongoDB..."}
                  className="min-w-[120px] flex-1 border-none bg-transparent px-1 py-1 text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-indigo-600 transition-colors hover:bg-indigo-50"
                  aria-label="Add skill"
                >
                  <Plus size={14} />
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

          <section className="space-y-4">
            <h3 className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-extrabold text-slate-900">
              <ListChecks size={15} className="text-indigo-600" />
              Scope
            </h3>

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

          <div className="flex justify-end border-t border-slate-100 pt-4">
            <button
              type="submit"
              disabled={projectSaving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={14} />
              {projectSaving ? "Publishing..." : "Publish project"}
            </button>
          </div>
        </form>

        <aside className="hidden lg:block">
          <div className="lg:sticky lg:top-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-600" />
                  </span>
                  Live preview
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Proposal
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                    {user?.avatarUrl ? (
                      <img
                        src={user.avatarUrl}
                        alt={displayName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-black">{initials}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-slate-900">
                      {displayName}
                    </p>
                    <p className="flex items-center gap-1.5 truncate text-xs text-slate-500">
                      <Building2 size={12} className="shrink-0" />
                      <span className="truncate">
                        {user?.companyName || "Company name"}
                      </span>
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs font-semibold text-indigo-600">
                      <ContactIcon size={12} className="shrink-0" />
                      <span className="truncate">
                        {preferredContact.label}: {preferredContact.value}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <h2 className="text-base font-extrabold text-slate-900">
                    {form.title.trim() || "Untitled project"}
                  </h2>
                  <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-slate-500">
                    {form.description.trim() ||
                      "Your project description will appear here as you type."}
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    Required skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {allSkills.length ? (
                      allSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        No skills added yet
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <DollarSign size={11} /> Budget
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-slate-900">
                      {form.budget ? `$${Number(form.budget).toLocaleString()}` : "—"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3">
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <CalendarClock size={11} /> Delivery
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-slate-900">
                      {form.expectedDeliveryDays
                        ? `${form.expectedDeliveryDays} days`
                        : "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <ListChecks size={11} /> Requirements
                    </p>
                    <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                      {form.projectRequirement.trim() || "No requirements added yet."}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      <CheckCircle2 size={11} /> Deliverables
                    </p>
                    <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-600">
                      {form.deliverables.trim() || "No deliverables added yet."}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-[10px] text-slate-400">
                  <User2 size={11} />
                  Posted by {displayName}
                  {user?.location ? ` · ${user.location}` : ""}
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
