import type { SignalType } from "@/entities/signal";
import { recordSignal } from "../api/record";

const SID_KEY = "axb_sid";

function sessionId(): string {
  let id = sessionStorage.getItem(SID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SID_KEY, id);
  }
  return id;
}

export function track(type: SignalType): void {
  if (typeof window === "undefined") return;
  const firedKey = `axb_fired:${type}`;
  if (sessionStorage.getItem(firedKey)) return;
  sessionStorage.setItem(firedKey, "1");
  void recordSignal({ sessionId: sessionId(), type });
}
