import { useState } from "react";
import { AlertTriangle, UserX, X } from "lucide-react";

const REJECT_REASONS = [
  "User did not pay the developer fee.",
  "User did not pay the platform fee on time.",
  "User provided false information.",
];

function RejectUserDialog({ user, onClose, onConfirm, processing }) {
  const [reason, setReason] = useState(REJECT_REASONS[0]);

  const displayName = user?.name || user?.username || "this user";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reject-user-title"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl animate-fade-in"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <UserX size={19} />
            </div>
            <div>
              <h2
                id="reject-user-title"
                className="text-sm font-bold text-slate-900"
              >
                Reject user account
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {displayName} will lose access and all associated data will be
                removed.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={processing}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-700">
            <AlertTriangle size={15} className="mt-0.5 shrink-0" />
            <p className="text-[11px] leading-relaxed">
              This permanently deletes the developer/client profile, projects,
              certificates, CV, and uploaded files. This action cannot be
              undone.
            </p>
          </div>

          <div>
            <label
              htmlFor="reject-reason"
              className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400"
            >
              Rejection reason
            </label>
            <select
              id="reject-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              disabled={processing}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none transition-colors focus:border-rose-400 focus:ring-2 focus:ring-rose-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {REJECT_REASONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/70 p-4">
          <button
            type="button"
            onClick={onClose}
            disabled={processing}
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(reason)}
            disabled={processing}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm shadow-rose-200 transition-all hover:bg-rose-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UserX size={14} />
            {processing ? "Rejecting..." : "Reject and Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RejectUserDialog;
