import { useNavigate } from "react-router-dom";
import { ArrowLeft, Ban, Cat, MailX, ShieldAlert } from "lucide-react";

const POLICIES = [
  "User did not pay the developer fee.",
  "User did not pay the platform fee on time.",
  "User provided false information.",
];

function RejectedPage() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050914] px-4 py-10 text-white">
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-blue-600/25 blur-[120px] animate-fog" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-sky-400/20 blur-[130px] animate-fog-slow" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
            <div className="absolute inset-0 rounded-[2rem] border border-blue-400/30 animate-spin-slow" />
            <div className="absolute inset-2 rounded-[1.6rem] border border-dashed border-sky-400/20" />
            <div className="flex h-20 w-20 items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl shadow-blue-500/40 animate-spin-slow">
              <Cat size={38} className="text-white" />
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-rose-300">
            <Ban size={12} />
            Access restricted
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            You are restricted from TOM
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            This account has been rejected by the TOM administration. If you
            believe this is a mistake, please contact the admin team for review.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-amber-300" />
            <h2 className="text-sm font-bold text-white">TOM platform policy</h2>
          </div>

          <ul className="mt-4 space-y-3">
            {POLICIES.map((policy, index) => (
              <li
                key={policy}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3.5"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-[10px] font-bold text-rose-300">
                  {index + 1}
                </span>
                <span className="text-xs leading-relaxed text-slate-300">
                  {policy}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled
              title="Contact Admin is coming soon"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-xs font-bold text-slate-400 opacity-70"
            >
              <MailX size={15} />
              Contact Admin
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                Coming soon
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:bg-blue-500 active:scale-[0.98]"
            >
              <ArrowLeft size={15} />
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RejectedPage;
