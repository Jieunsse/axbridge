import { describe, expect, it } from "vitest";
import { leadSchema } from "./lead";

const valid = {
  company: "ax-bridge",
  name: "홍길동",
  email: "name@company.com",
  topics: ["프롬프트 엔지니어링"],
  consent: true,
};

describe("leadSchema", () => {
  it("최소 필수 항목을 갖춘 입력을 통과시킨다", () => {
    expect(leadSchema.safeParse(valid).success).toBe(true);
  });

  it("회사명이 공백뿐이면 거부한다", () => {
    expect(leadSchema.safeParse({ ...valid, company: "   " }).success).toBe(
      false,
    );
  });

  it("담당자명이 비어 있으면 거부한다", () => {
    expect(leadSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
  });

  it("회사명·담당자명의 앞뒤 공백을 제거한다", () => {
    const parsed = leadSchema.parse({
      ...valid,
      company: "  ax-bridge  ",
      name: "  홍길동  ",
    });
    expect(parsed.company).toBe("ax-bridge");
    expect(parsed.name).toBe("홍길동");
  });

  it("이메일 형식이 아니면 거부한다", () => {
    expect(leadSchema.safeParse({ ...valid, email: "nope" }).success).toBe(
      false,
    );
  });

  it("관심 주제가 0개면 거부한다", () => {
    expect(leadSchema.safeParse({ ...valid, topics: [] }).success).toBe(false);
  });

  it("정의되지 않은 관심 주제는 거부한다", () => {
    expect(
      leadSchema.safeParse({ ...valid, topics: ["없는주제"] }).success,
    ).toBe(false);
  });

  it("동의(consent)가 true가 아니면 거부한다", () => {
    expect(leadSchema.safeParse({ ...valid, consent: false }).success).toBe(
      false,
    );
    const { consent: _c, ...withoutConsent } = valid;
    expect(leadSchema.safeParse(withoutConsent).success).toBe(false);
  });

  it("선택 항목(phone·dept·msg)을 생략하면 빈 문자열로 채운다", () => {
    const parsed = leadSchema.parse(valid);
    expect(parsed.phone).toBe("");
    expect(parsed.dept).toBe("");
    expect(parsed.msg).toBe("");
  });
});
