import { startTransition, type FormEvent } from "react";

/**
 * React empties a form after its action runs, even when the send was refused.
 * Submitting by hand keeps what the visitor typed.
 */
export const keepTyped =
  (action: (data: FormData) => void) => (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  };
