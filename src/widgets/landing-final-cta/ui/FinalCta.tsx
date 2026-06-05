"use client";

import { WRAP } from "@/shared/ui/styles";
import { goToInquiry } from "@/features/engagement";

export function FinalCta() {
  return (
    <section
      id="start"
      className="relative overflow-hidden bg-brand-purple-deep py-[108px] max-md:py-[72px] text-white after:pointer-events-none after:absolute after:-bottom-[180px] after:-right-[160px] after:h-[540px] after:w-[540px] after:rounded-full after:bg-[radial-gradient(circle_at_center,rgba(251,176,59,0.18),transparent_62%)] after:content-['']"
    >
      <div className={`${WRAP} relative z-[1]`}>
        <span className="inline-flex items-center gap-[10px] text-sm font-semibold tracking-[-0.01em] text-white/[0.72]">
          <span className="h-[9px] w-[9px] flex-none rounded-full bg-brand-amber shadow-[0_0_0_4px_rgba(251,176,59,0.22)]" />
          교육을 미루는 사이에도, 격차는 벌어져요
        </span>
        <h2 className="mt-[22px] max-w-[840px] text-[52px] font-extrabold leading-[1.2] tracking-[-0.03em] [text-wrap:balance] max-lg:text-[42px] max-md:text-[31px] max-sm:text-[28px]">
          AX 교육, 시작하기<br />
          가장 좋은 때는 <span className="text-brand-amber">지금</span>이에요.
        </h2>
        <div className="mt-[46px] flex flex-wrap items-end justify-between gap-11 border-t border-white/[0.16] pt-[34px] max-md:flex-col max-md:items-stretch max-md:gap-6">
          <p className="m-0 max-w-[560px] text-[18px] leading-[1.65] text-white/[0.74] [&_b]:font-semibold [&_b]:text-white">
            어떤 도구를 쓰든, 차이를 만드는 건 결국 <b>제대로 가르치는 사람</b>이에요.
            우리 회사 상황을 아는 강사를 직접 골라 이어드릴게요.
          </p>
          <button
            onClick={goToInquiry}
            className="inline-flex h-[60px] flex-none items-center gap-[10px] whitespace-nowrap rounded-full bg-brand-amber px-8 text-[17px] font-bold text-brand-ink transition-[filter,transform] duration-150 hover:brightness-95 active:translate-y-px max-md:w-full max-md:justify-center [&_i]:text-[20px]"
          >
            강사 매칭 문의
          </button>
        </div>
      </div>
    </section>
  );
}
