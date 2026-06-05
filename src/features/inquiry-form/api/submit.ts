"use server";

import { createClient } from "@/shared/lib/supabase/server";
import { leadSchema } from "@/entities/lead";

export type InquiryResult = { ok: true } | { ok: false; reason: "invalid" | "storage" };

export async function submitInquiry(input: unknown): Promise<InquiryResult> {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) return { ok: false, reason: "invalid" };

  const { consent: _consent, ...lead } = parsed.data;

  const supabase = await createClient();
  if (!supabase) {
    console.warn("[submitInquiry] Supabase 미연결 — 저장 건너뜀:", lead);
    return { ok: true };
  }

  const { error } = await supabase
    .from("leads")
    .insert(lead);

  if (error) return { ok: false, reason: "storage" };
  return { ok: true };
}
