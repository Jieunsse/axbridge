"use server";

import { createClient } from "@/shared/lib/supabase/server";
import { signalSchema, isEngaged } from "@/entities/signal";

export async function recordSignal(input: unknown): Promise<void> {
  const parsed = signalSchema.safeParse(input);
  if (!parsed.success) return;

  const { sessionId, type } = parsed.data;
  const supabase = await createClient();
  if (!supabase) return;

  await supabase
    .from("events")
    .insert({ session_id: sessionId, type, engaged: isEngaged(type) });
}
