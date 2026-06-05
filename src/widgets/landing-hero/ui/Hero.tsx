"use client";

import { PhI } from "@/shared/ui/icon";
import { BTN, WRAP } from "@/shared/ui/styles";
import { goToInquiry } from "@/features/engagement";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-purple text-white after:absolute after:-right-[120px] after:-top-[120px] after:h-[460px] after:w-[460px] after:rounded-full after:bg-[radial-gradient(circle_at_center,rgba(251,176,59,0.22),transparent_62%)] after:content-['']"
    >
      <div className={`${WRAP} relative z-[1] max-w-[920px] pb-24 pt-[92px] max-md:pb-16 max-md:pt-[64px]`}>
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-brand-amber/[0.34] bg-brand-amber/[0.14] px-[14px] py-1.5 text-[13px] font-semibold text-brand-amber">
          <PhI name="seal-check" /> 검증된 강사 풀
        </span>
        <h1 className="mt-[22px] text-[54px] font-extrabold leading-[1.18] tracking-[-0.03em] [text-wrap:balance] max-lg:text-[46px] max-md:text-[38px] max-sm:text-[32px] max-[380px]:text-[26px]">
          우리 회사에 맞는
          <br />
          <span className="text-brand-amber">AI·AX 강사</span>, 직접 찾아
          매칭해드려요
        </h1>
        <p className="mt-[22px] max-w-[620px] text-[19px] leading-[1.6] text-white/[0.82] max-md:mt-4 max-md:text-[16px]">
          교육 목표와 대상만 알려주시면, 맥락에 맞는 검증된 강사를
          찾아드려요.
          <br />
          강사 찾기는 저희가, 결정은 여러분이.
        </p>
        <div className="mt-9 max-sm:mt-7 flex flex-wrap gap-[14px] max-sm:flex-col">
          <button
            onClick={goToInquiry}
            className={`${BTN.base} ${BTN.lg} ${BTN.amber} max-sm:w-full`}
          >
            <PhI name="paper-plane-tilt" /> 강사 매칭 문의
          </button>
          <a href="#how" className={`${BTN.base} ${BTN.lg} ${BTN.ghostLight} max-sm:w-full`}>
            <PhI name="play-circle" weight="regular" /> 매칭 과정 보기
          </a>
        </div>
      </div>
    </section>
  );
}
