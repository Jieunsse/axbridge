import { PhI } from "@/shared/ui/icon";
import { WRAP } from "@/shared/ui/styles";

const STEPS = [
  {
    ic: "chat-text",
    t: "문의 남기기",
    d: (
      <>
        교육 목표와 대상 부서만 알려주세요.
        <br />
        나머지 조건은 저희가 함께 정리해드려요.
      </>
    ),
  },
  {
    ic: "magnifying-glass",
    t: "강사 매칭",
    d: "검증된 강사 풀에서 우리 회사 맥락에 맞는 강사를 사람이 직접 골라드려요.",
  },
  {
    ic: "handshake",
    t: "연결·확정",
    d: (
      <>
        맥락에 맞는 후보 강사와 일정을 제안드려요.
        <br />
        도입 여부는 여러분이 결정해요.
      </>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-content py-[84px] max-md:py-[56px]">
      <div className={WRAP}>
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <span className="text-[13px] font-bold uppercase tracking-[0.04em] text-primary">
            How it works
          </span>
          <h2 className="mt-3 text-[34px] font-extrabold tracking-[-0.02em] [text-wrap:balance] max-md:text-[26px]">
            탐색은 저희가, 결정은 여러분이
          </h2>
          <p className="mt-[14px] text-base leading-[1.6] text-secondary">
            기업의 상황에 맞게 빠른 AX 전환을 진행할 수 있어요.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[22px] max-lg:grid-cols-2 max-md:gap-4 max-sm:grid-cols-1">
          {STEPS.map((s, i) => (
            <div
              key={i}
              className="rounded-[var(--radius-xl)] border border-border-default bg-surface p-7 shadow-[var(--shadow-sm)]"
            >
              <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-primary-soft text-[22px] text-primary">
                <PhI name={s.ic} />
              </div>
              <h3 className="mt-[18px] text-[18px] font-bold tracking-[-0.01em]">
                {s.t}
              </h3>
              <p className="mt-2 break-keep text-sm leading-[1.6] text-secondary">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
