"use client";

import { WRAP } from "@/shared/ui/styles";
import { goToInquiry } from "@/features/engagement";

export function Footer() {
  return (
    <footer className="border-t border-border-divider bg-surface pb-14 pt-20 max-md:pt-14 text-default">
      <div className={WRAP}>
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/axhub-mark-onLight.png"
            alt="axhub"
            className="block h-auto w-[84px]"
          />
          <span className="text-[40px] font-semibold tracking-[-0.01em] text-default max-md:text-[32px]">
            AX 브릿지
          </span>
        </div>
        <div className="mt-14 flex flex-wrap items-start gap-10">
          <div className="min-w-[320px] max-md:min-w-0 flex-[1_1_440px]">
            <h2 className="m-0 break-keep text-[32px] font-semibold leading-[1.4] tracking-[-0.02em] [text-wrap:balance] max-md:text-[26px]">
              검증된 AI·AX 강사를 기업에 연결해드려요
              <br />
              지금 강사 매칭을 문의해보세요.
            </h2>
            <button
              onClick={goToInquiry}
              className="mt-10 inline-flex h-14 items-center gap-3 rounded-[var(--radius-lg)] bg-brand-ink px-[30px] text-base font-medium tracking-[0.06em] text-white transition-[background,transform] duration-150 hover:bg-black active:translate-y-px"
            >
              CONTACT
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-[18px] w-[18px] fill-white"
              >
                <path d="M12 0c.6 5.9 5.5 10.8 12 11.4v1.2C17.5 13.2 12.6 18.1 12 24c-.6-5.9-5.5-10.8-12-11.4v-1.2C6.5 10.8 11.4 5.9 12 0z" />
              </svg>
            </button>
          </div>
          <div className="flex flex-none gap-16 pt-1.5 max-md:flex-wrap max-md:gap-8">
            <div>
              <div className="mb-3 text-[15px] text-muted">Email</div>
              <a
                href="mailto:contact@jocodingax.ai"
                className="text-[15px] font-semibold leading-[1.6] text-default"
              >
                contact@jocodingax.ai
              </a>
            </div>
            <div>
              <div className="mb-3 text-[15px] text-muted">Address</div>
              <div className="text-[15px] font-semibold leading-[1.6] text-default">
                서울 서초구 서초대로 397
                <br />
                B동 1401호
                <br />
                (서초동, 부띠크 모나코)
              </div>
            </div>
          </div>
        </div>
        <div className="my-8 mt-16 h-px bg-border-strong" />
        <div className="flex flex-col gap-[14px] text-sm text-muted">
          <div>© 2026 주식회사 조코딩에이엑스파트너스. All rights reserved.</div>
          <div>사업자등록번호 : 497-81-04077</div>
          <div>대표자 : 조동근, 문경원</div>
        </div>
      </div>
    </footer>
  );
}
