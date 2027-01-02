"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"IDLE" | "DONE" | "FAILED">("IDLE");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("DONE");
    } catch {
      setState("FAILED");
    }
    setTimeout(() => setState("IDLE"), 2500);
  }
  return (
    <button type="button" onClick={() => void copy()} className="button button-quiet">
      <span aria-live="polite">{state === "DONE" ? "Copied" : state === "FAILED" ? "Couldn’t copy" : "Copy address"}</span>
    </button>
  );
}
