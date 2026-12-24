"use client";

import { useActionState } from "react";
import { submitVisit, type VisitState } from "@/lib/actions/public";
import HoneypotField from "@/components/HoneypotField";
import { readVisit } from "@/lib/visit";

const initialState: VisitState = { success: false };
const FIELD = "mt-1 w-full rounded-lg border border-slate-400 px-3 py-2 text-base focus:border-indigo-700";
const LABEL = "block text-sm font-medium text-indigo-950";

// A dropped connection makes the action throw; keep the form and what was typed.
async function send(prev: VisitState, formData: FormData): Promise<VisitState> {
  try {
    return await submitVisit(prev, formData);
  } catch {
    return { success: false, error: "Something went wrong. Please try again.", values: readVisit(formData) };
  }
}

export default function VisitForm() {
  const [state, formAction, pending] = useActionState(send, initialState);
  // React clears a form after its action runs, so a failed send gives the values back.
  const v = state.values;

  if (state.success) {
    return (
      <p
        role="status"
        tabIndex={-1}
        // The form collapses on success; bring the message into view.
        ref={(el) => el?.focus()}
        className="rounded-2xl bg-indigo-50 p-8 text-center text-lg font-semibold text-indigo-950">
        Thank you. We have your note and look forward to seeing you.
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <HoneypotField />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={LABEL}>
          Name
          <input name="name" required maxLength={100} autoComplete="name" defaultValue={v?.name} className={FIELD} />
        </label>
        <label className={LABEL}>
          Email
          <input type="email" name="email" required maxLength={200} autoComplete="email" defaultValue={v?.email} className={FIELD} />
        </label>
        <label className={LABEL}>
          Phone (optional)
          <input type="tel" name="phone" maxLength={40} autoComplete="tel" defaultValue={v?.phone} className={FIELD} />
        </label>
        <label className={LABEL}>
          Date you plan to come (optional)
          <input type="date" name="date" defaultValue={v?.date} className={FIELD} />
        </label>
      </div>
      <label className={LABEL}>
        Who is coming? (optional)
        <input name="party" maxLength={100} placeholder="For example: 2 adults and 1 child" defaultValue={v?.party} className={FIELD} />
      </label>
      <label className="flex items-center gap-3 text-base text-indigo-950">
        <input type="checkbox" name="meet" defaultChecked={v?.meet} className="h-5 w-5" />
        Have someone meet me at the door
      </label>
      <label className={LABEL}>
        Anything we should know? (optional)
        <textarea name="note" rows={3} maxLength={1000} defaultValue={v?.note} className={FIELD} />
      </label>

      {state.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-indigo-900 px-6 py-3 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Sending\u2026" : "Tell us you\u2019re coming"}
      </button>
    </form>
  );
}
