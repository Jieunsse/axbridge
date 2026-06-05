import { z } from "zod";

export const ENGAGED_SIGNALS = ["cta_click", "form_start", "form_submit"] as const;
export const DIAGNOSTIC_SIGNALS = ["scroll_depth"] as const;

export const SIGNAL_TYPES = [...ENGAGED_SIGNALS, ...DIAGNOSTIC_SIGNALS] as const;
export type SignalType = (typeof SIGNAL_TYPES)[number];

export function isEngaged(type: SignalType): boolean {
  return (ENGAGED_SIGNALS as readonly string[]).includes(type);
}

export const signalSchema = z.object({
  sessionId: z.string().trim().min(1),
  type: z.enum(SIGNAL_TYPES),
});
export type Signal = z.infer<typeof signalSchema>;
