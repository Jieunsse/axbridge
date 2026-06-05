import { z } from "zod";

export const LEAD_TOPICS = [
  "생성형 AI 기초·리터러시",
  "프롬프트 엔지니어링",
  "직무별 실무 활용",
  "업무 자동화",
  "개발자 대상 AI",
  "데이터·분석",
  "경영진·리더 대상 AI",
  "사내 AI 거버넌스",
] as const;

export type LeadContact = {
  company: string;
  name: string;
  email: string;
  phone: string;
  dept: string;
  msg: string;
};

export const leadSchema = z.object({
  company: z.string().trim().min(1, "회사명을 입력해 주세요"),
  name: z.string().trim().min(1, "담당자명을 입력해 주세요"),
  email: z.email("올바른 이메일을 입력해 주세요"),
  phone: z.string().trim().default(""),
  dept: z.string().trim().default(""),
  msg: z.string().trim().default(""),
  topics: z.array(z.enum(LEAD_TOPICS)).min(1, "관심 주제를 1개 이상 선택해 주세요"),
  consent: z.literal(true, { message: "정보 저장에 동의해 주세요" }),
});

export type Lead = z.infer<typeof leadSchema>;
