import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => {
  const insert = vi.fn();
  const from = vi.fn(() => ({ insert }));
  return { insert, from, state: { client: { from } as unknown } };
});

vi.mock("@/shared/lib/supabase/server", () => ({
  createClient: async () => h.state.client,
}));

import { submitInquiry } from "./submit";

const validInput = {
  company: "ax-bridge",
  name: "홍길동",
  email: "name@company.com",
  phone: "010-1234-5678",
  dept: "개발본부",
  msg: "교육 문의",
  topics: ["프롬프트 엔지니어링"],
  consent: true,
};

beforeEach(() => {
  h.insert.mockReset();
  h.insert.mockReturnValue({ error: null });
  h.from.mockClear();
  h.state.client = { from: h.from };
});

describe("submitInquiry", () => {
  it("스키마 검증에 실패한 입력은 invalid로 거부하고 저장하지 않는다", async () => {
    const result = await submitInquiry({ ...validInput, email: "nope" });
    expect(result).toEqual({ ok: false, reason: "invalid" });
    expect(h.insert).not.toHaveBeenCalled();
  });

  it("유효한 입력을 leads 테이블에 저장하고 ok를 반환한다", async () => {
    const result = await submitInquiry(validInput);
    expect(result).toEqual({ ok: true });
    expect(h.from).toHaveBeenCalledWith("leads");
    expect(h.insert).toHaveBeenCalledTimes(1);
  });

  it("저장 객체에 consent를 포함하지 않는다", async () => {
    await submitInquiry(validInput);
    const stored = h.insert.mock.calls[0][0];
    expect(stored).not.toHaveProperty("consent");
  });

  it("저장 객체에 폼 필드를 정확히 매핑한다", async () => {
    await submitInquiry(validInput);
    const stored = h.insert.mock.calls[0][0];
    expect(stored).toEqual({
      company: "ax-bridge",
      name: "홍길동",
      email: "name@company.com",
      phone: "010-1234-5678",
      dept: "개발본부",
      msg: "교육 문의",
      topics: ["프롬프트 엔지니어링"],
    });
  });

  it("Supabase 미연결 시 저장을 건너뛰고 ok를 반환한다", async () => {
    h.state.client = null;
    const result = await submitInquiry(validInput);
    expect(result).toEqual({ ok: true });
    expect(h.insert).not.toHaveBeenCalled();
  });

  it("저장 중 오류가 나면 storage로 실패를 반환한다", async () => {
    h.insert.mockReturnValue({ error: { message: "db down" } });
    const result = await submitInquiry(validInput);
    expect(result).toEqual({ ok: false, reason: "storage" });
  });
});
