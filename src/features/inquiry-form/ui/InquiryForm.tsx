"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { PhI } from "@/shared/ui/icon";
import { BTN, WRAP, Select } from "@/shared/ui";
import { LEAD_TOPICS, leadSchema, type Lead } from "@/entities/lead";
import { track } from "@/features/engagement";
import { submitInquiry } from "../api/submit";

const INPUT =
  "h-[46px] rounded-[var(--radius-md)] border border-border-default bg-surface px-[14px] text-[15px] text-default outline-none transition-[border-color,box-shadow] duration-150 focus:border-primary focus:shadow-[var(--ring-primary)]";
const DEPT_PRESETS = ["전사", "개발·엔지니어링", "기획·마케팅", "경영지원·HR"] as const;
const DEPT_CUSTOM = "직접 입력";
const CHIP =
  "h-[34px] max-md:h-11 rounded-full border px-[14px] max-md:px-4 text-[13px] font-medium transition-colors";
const CHIP_OFF =
  "border-border-default bg-surface text-secondary hover:border-border-strong hover:bg-content hover:text-default";
const CHIP_ON =
  "border-transparent bg-brand-purple font-semibold text-white hover:bg-brand-purple-deep";
const FLD_LABEL = "text-[13px] font-semibold text-secondary [&_.opt]:font-medium [&_.opt]:text-subtle";
const ERR = "text-[12px] font-medium text-danger";

type LeadInput = z.input<typeof leadSchema>;

export function InquiryForm() {
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [deptCustom, setDeptCustom] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LeadInput, unknown, Lead>({
    resolver: zodResolver(leadSchema),
    mode: "onChange",
    defaultValues: {
      company: "",
      name: "",
      email: "",
      phone: "",
      dept: "",
      msg: "",
      topics: ["생성형 AI 기초·리터러시"],
    },
  });

  const onSubmit = async (data: Lead) => {
    setFailed(false);
    const result = await submitInquiry(data);
    if (result.ok) {
      track("form_submit");
      setSent(true);
    } else setFailed(true);
  };

  if (sent) {
    return (
      <section
        id="inquiry"
        className="border-t border-border-divider bg-layout-bg py-[84px] max-md:py-[56px]"
      >
        <div className={WRAP}>
          <div className="mx-auto max-w-[720px] overflow-hidden rounded-[20px] border border-border-default bg-surface shadow-[var(--shadow-md)]">
            <div className="flex flex-col items-center gap-[14px] px-8 py-16 text-center">
              <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-success-soft text-[38px] text-success">
                <PhI name="check-circle" />
              </div>
              <h2 className="m-0 text-[24px] font-extrabold">
                문의가 접수됐어요
              </h2>
              <p className="m-0 max-w-[420px] text-[15px] leading-[1.6] text-secondary">
                남겨주신 맥락에 맞는 강사 매칭을 검토해 평균 1영업일 안에
                회신드릴게요.
              </p>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setSent(false);
                  setFailed(false);
                  setDeptCustom(false);
                }}
                className={`${BTN.base} ${BTN.md} ${BTN.outline}`}
              >
                <PhI name="arrow-counter-clockwise" weight="regular" /> 새 문의
                작성
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="inquiry"
      className="border-t border-border-divider bg-layout-bg py-[84px]"
    >
      <div className={WRAP}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          onFocus={() => track("form_start")}
          className="mx-auto max-w-[720px] overflow-hidden rounded-[20px] border border-border-default bg-surface shadow-[var(--shadow-md)]"
        >
          <div className="border-b border-border-divider px-8 max-md:px-5 py-7">
            <h2 className="m-0 text-[24px] font-extrabold tracking-[-0.02em]">
              강사 매칭 문의
            </h2>
            <p className="mt-2 text-sm leading-[1.6] text-secondary">
              교육 목표와 대상만 알려주세요. 강사 찾기는 저희가 할게요. 정확한
              임직원 수·예산은 적지 않으셔도 괜찮아요.
              <br />
              문의를 통해 더 자세한 정보를 전달받을 수 있어요.
            </p>
          </div>

          <div className="flex flex-col gap-[22px] px-8 max-md:px-5 py-7">
            <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
              <div className="flex flex-col gap-[7px]">
                <label htmlFor="company" className={FLD_LABEL}>회사명</label>
                <input
                  id="company"
                  className={INPUT}
                  placeholder="예) ax-bridge"
                  aria-invalid={errors.company ? true : undefined}
                  aria-describedby={errors.company ? "company-error" : undefined}
                  {...register("company")}
                />
                {errors.company && (
                  <span id="company-error" role="alert" className={ERR}>
                    {errors.company.message}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-[7px]">
                <label htmlFor="name" className={FLD_LABEL}>담당자명</label>
                <input
                  id="name"
                  className={INPUT}
                  placeholder="예) 홍길동"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <span id="name-error" role="alert" className={ERR}>
                    {errors.name.message}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
              <div className="flex flex-col gap-[7px]">
                <label htmlFor="email" className={FLD_LABEL}>이메일</label>
                <input
                  id="email"
                  className={INPUT}
                  type="email"
                  placeholder="name@company.com"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  {...register("email")}
                />
                {errors.email && (
                  <span id="email-error" role="alert" className={ERR}>
                    {errors.email.message}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-[7px]">
                <label htmlFor="phone" className={FLD_LABEL}>
                  연락처 <span className="opt">· 선택</span>
                </label>
                <input
                  id="phone"
                  className={INPUT}
                  type="tel"
                  placeholder="010-1234-5678"
                  {...register("phone")}
                />
              </div>
            </div>

            <div className="flex flex-col gap-[7px]">
              <label className={FLD_LABEL}>
                관심 교육 주제 <span className="opt">· 복수 선택</span>
              </label>
              <Controller
                control={control}
                name="topics"
                render={({ field }) => {
                  const value = field.value ?? [];
                  return (
                    <div className="flex flex-wrap gap-2">
                      {LEAD_TOPICS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() =>
                            field.onChange(
                              value.includes(t)
                                ? value.filter((x) => x !== t)
                                : [...value, t],
                            )
                          }
                          className={`${CHIP} ${value.includes(t) ? CHIP_ON : CHIP_OFF}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  );
                }}
              />
              {errors.topics && (
                <span className={ERR}>{errors.topics.message}</span>
              )}
            </div>

            <div>
              <div className="flex flex-col gap-[7px]">
                <label className={FLD_LABEL}>
                  대상 부서 <span className="opt">· 선택</span>
                </label>
                <Controller
                  control={control}
                  name="dept"
                  render={({ field }) => {
                    const value = field.value ?? "";
                    const showCustom =
                      deptCustom ||
                      (value !== "" &&
                        !DEPT_PRESETS.includes(
                          value as (typeof DEPT_PRESETS)[number],
                        ));
                    return (
                      <div className="flex flex-col gap-2">
                        <Select
                          value={showCustom ? DEPT_CUSTOM : value}
                          onChange={(v) => {
                            if (v === DEPT_CUSTOM) {
                              setDeptCustom(true);
                              if (
                                DEPT_PRESETS.includes(
                                  value as (typeof DEPT_PRESETS)[number],
                                )
                              )
                                field.onChange("");
                            } else {
                              setDeptCustom(false);
                              field.onChange(v);
                            }
                          }}
                          options={[
                            { value: "", label: "선택해 주세요" },
                            ...DEPT_PRESETS.map((d) => ({ value: d, label: d })),
                            { value: DEPT_CUSTOM, label: DEPT_CUSTOM },
                          ]}
                        />
                        {showCustom && (
                          <input
                            className={INPUT}
                            placeholder="예: 개발본부 / DX팀"
                            value={value}
                            onChange={(e) => field.onChange(e.target.value)}
                          />
                        )}
                      </div>
                    );
                  }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-[7px]">
              <label htmlFor="msg" className={FLD_LABEL}>
                문의 내용 <span className="opt">· 선택</span>
              </label>
              <textarea
                id="msg"
                className={`${INPUT} h-auto resize-none py-3 leading-[1.55]`}
                rows={3}
                placeholder="어떤 교육이 필요하신지 자유롭게 적어주세요."
                aria-invalid={errors.msg ? true : undefined}
                aria-describedby={errors.msg ? "msg-error" : undefined}
                {...register("msg")}
              />
              {errors.msg && (
                <span id="msg-error" role="alert" className={ERR}>
                  {errors.msg.message}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-[7px]">
              <label
                htmlFor="consent"
                className="group flex cursor-pointer items-start gap-[10px] text-[12.5px] leading-[1.55] text-muted"
              >
                <input
                  id="consent"
                  type="checkbox"
                  className="peer sr-only"
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  {...register("consent")}
                />
                <span className="flex h-[18px] w-[18px] flex-none items-center justify-center rounded-[5px] border-[1.5px] border-border-strong text-white [&>*]:opacity-0 peer-checked:border-primary peer-checked:bg-primary peer-checked:[&>*]:opacity-100 peer-focus-visible:shadow-[var(--ring-primary)]">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M2.5 6.2 4.8 8.5 9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  문의 처리 및 회신을 위해 입력하신 정보가 저장되는 데 동의해요.
                  수집 항목은 최소화하며(PIPA), 목적 달성 후 파기해요.
                </span>
              </label>
              {errors.consent && (
                <span id="consent-error" role="alert" className={ERR}>
                  {errors.consent.message}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 max-sm:flex-col max-sm:items-stretch border-t border-border-divider bg-content px-8 max-md:px-5 py-[22px]">
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className={`${BTN.base} ${BTN.lg} ${BTN.primary} max-sm:w-full disabled:cursor-not-allowed disabled:opacity-60`}
            >
              <PhI name="paper-plane-tilt" />{" "}
              {isSubmitting ? "보내는 중…" : "문의 보내기"}
            </button>
            <span className={`text-xs ${failed ? "text-danger" : "text-muted"}`}>
              {failed
                ? "전송에 실패했어요. 잠시 후 다시 시도해 주세요."
                : isValid
                  ? "평균 1영업일 안에 회신드려요."
                  : "회사명·담당자·이메일·동의가 필요해요."}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
