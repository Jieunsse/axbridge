"use client";

import { useMemo, useState } from "react";
import { scrollToInquiry } from "@/shared/lib/scroll";

const WRAP = "mx-auto w-full max-w-[880px] px-7 max-md:px-5";

const GROUPS = [
  {
    idx: "01",
    title: "도입은 했는데, 성과는 안 보여요",
    items: [
      "AI 도구를 쓰긴 쓰는데, 검색·번역·요약 수준에서 더 못 나아간다",
      "팀마다 AI를 쓰는 사람만 쓰고, 활용 편차가 크다",
      "AI를 도입했지만 명확한 결과물이 나오지 않는다",
    ],
  },
  {
    idx: "02",
    title: "투자는 했는데, 사람은 그대로예요",
    items: [
      "단순 반복 업무에 우리 팀 사람이 그대로 묶여 있다",
      "어떤 업무를 AI로 넘길 수 있는지 우리 조직 안에서 판단이 안 선다",
      "AI로 효율을 내라는데, 정작 무엇부터 가르쳐야 할지 모르겠다",
    ],
  },
  {
    idx: "03",
    title: "교육은 해야 하는데, 어디서부터 시작할지 모르겠어요",
    items: [
      "AI 교육을 시키긴 해야 하는데, 우리 직무에 맞는 강사를 못 찾겠다",
      "흔한 AI 강의는 많은데, 우리 현업에 맞을지 미덥지 않다",
      "강사가 믿을 만한지, 검증을 누가 해주는지 모르겠다",
    ],
  },
];

export function SelfCheck() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const count = useMemo(
    () => Object.values(checked).filter(Boolean).length,
    [checked],
  );

  const toggle = (key: string) =>
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <section
      id="selfcheck"
      className="bg-content pb-[104px] pt-[96px] max-md:pb-[72px] max-md:pt-[64px]"
    >
      <div className={WRAP}>
        <div className="max-w-[680px]">
          <span className="text-[13px] font-bold uppercase tracking-[0.04em] text-brand-purple">
            Self check
          </span>
          <h2 className="mt-[14px] text-[33px] font-extrabold leading-[1.3] tracking-[-0.02em] [text-wrap:balance] max-md:text-[26px]">
            셀프체크를 통해 점검해봐요.
          </h2>
          <p className="mt-4 max-w-[600px] text-[17px] leading-[1.65] text-secondary [text-wrap:pretty]">
            선택한 항목이 많을수록 매칭 근거가 명확해져요.
          </p>
          <p className="mt-2 text-[12.5px] leading-[1.45] text-muted">
            체크 내용은 저장·수집되지 않아요.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[var(--radius-xl)] border border-border-default bg-surface shadow-[var(--shadow-sm)]">
          {GROUPS.map((group, gi) => (
            <div
              key={group.idx}
              className="px-9 py-[30px] max-md:px-[22px] max-md:py-[26px] [&+&]:border-t [&+&]:border-border-divider"
            >
              <div className="mb-[6px] flex items-start gap-3">
                <span className="mt-[3px] flex-none rounded-[var(--radius-sm)] bg-brand-purple/[0.09] px-[9px] py-1 text-[12px] font-bold tracking-[0.02em] text-brand-purple [font-variant-numeric:tabular-nums]">
                  {group.idx}
                </span>
                <h3 className="text-[18px] max-md:text-[16.5px] font-bold leading-[1.4] tracking-[-0.01em] text-default max-lg:whitespace-normal max-lg:break-keep whitespace-nowrap">
                  {group.title}
                </h3>
              </div>

              {group.items.map((label, ri) => {
                const key = `${gi}-${ri}`;
                const on = !!checked[key];
                const ci = label.indexOf(",");
                const labelNode =
                  ci === -1 ? (
                    label
                  ) : (
                    <>
                      {label.slice(0, ci + 1)}
                      <span className="max-md:hidden"> </span>
                      <br className="hidden max-md:block" />
                      {label.slice(ci + 1).trimStart()}
                    </>
                  );
                return (
                  <button
                    key={key}
                    type="button"
                    role="switch"
                    aria-checked={on}
                    onClick={() => toggle(key)}
                    className={`group flex w-full cursor-pointer items-center gap-5 max-md:gap-3 border-t border-border-divider py-[17px] text-left focus-visible:outline-none ${
                      ri === 0 ? "border-t-0 pt-[14px]" : ""
                    }`}
                  >
                    <span
                      className={`min-w-0 flex-1 break-keep text-[16.5px] max-md:text-[15px] leading-[1.5] [text-wrap:pretty] transition-[color,font-weight] duration-150 ${
                        on ? "font-semibold text-default" : "text-secondary"
                      }`}
                    >
                      {labelNode}
                    </span>
                    <span
                      aria-hidden
                      className={`relative h-[30px] w-[50px] flex-none rounded-full border transition-[background,border-color] duration-[180ms] ease-in-out group-focus-visible:shadow-[0_0_0_3px_rgba(109,49,157,0.2)] ${
                        on
                          ? "border-brand-purple bg-brand-purple"
                          : "border-border-strong bg-emphasis"
                      }`}
                    >
                      <span
                        className={`absolute left-[3px] top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-[var(--shadow-xs)] transition-transform duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                          on ? "translate-x-[20px]" : ""
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border-default bg-content px-9 pb-[34px] pt-7 max-md:flex-col max-md:items-stretch max-md:px-[22px] max-md:pb-7 max-md:pt-6">
            <div className="min-w-[280px] flex-1">
              <span className="inline-flex items-center gap-[7px] whitespace-nowrap rounded-full bg-brand-purple/[0.09] px-[11px] py-[5px] text-[12.5px] font-semibold tracking-[-0.01em] text-brand-purple">
                <span className="h-[6px] w-[6px] rounded-full bg-brand-purple" />
                {count === 0 ? "아직 체크 전" : `체크 ${count}개`}
              </span>
              <p className="mt-3 text-[16px] font-semibold leading-[1.55] tracking-[-0.01em] text-default [text-wrap:pretty]">
                {count === 0 ? (
                  "체크는 1분 내외로 금방 끝나요!"
                ) : count === 1 ? (
                  <>
                    한 곳이 걸렸네요. 나머지도 마저 짚어보면 그림이 더 또렷해져요.
                  </>
                ) : count <= 3 ? (
                  <>
                    비슷한 고민이 <b className="text-brand-purple">{count}곳</b>
                    겹치네요. 우리 팀만의 문제가 아니에요.
                  </>
                ) : (
                  <>
                    짚인 곳이 <b className="text-brand-purple">{count}곳</b>,
                    지표가 명확합니다. 강사 매칭을 적극 권장해요.
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-col items-end gap-[10px] max-md:items-stretch">
              <button
                type="button"
                onClick={scrollToInquiry}
                className="inline-flex h-[54px] items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-transparent bg-brand-amber px-[30px] text-[16px] font-bold tracking-[-0.01em] text-brand-ink shadow-[var(--shadow-sm)] transition-[filter,transform] duration-150 hover:brightness-[0.96] active:translate-y-px max-md:w-full"
              >
                강사 매칭 문의
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
