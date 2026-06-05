"use client";

import { WRAP } from "@/shared/ui/styles";
import { goToInquiry } from "@/features/engagement";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-divider bg-white/[0.86] [backdrop-filter:blur(6px)]">
      <div className={`${WRAP} flex h-[66px] items-center gap-7 max-md:gap-3`}>
        <a
          href="#top"
          className="flex items-center gap-[9px] text-[19px] font-extrabold tracking-[-0.02em]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/axhub-mark-onLight.png"
            alt="axhub"
            width={28}
            height={28}
            className="h-7 w-7"
          />
          <span>
            AX <span className="font-extrabold">브릿지</span>
          </span>
          <span className="ml-1 text-xs font-semibold tracking-normal text-muted">
            by axhub
          </span>
        </a>
        <nav className="ml-3 hidden gap-[22px] md:flex">
          <a
            href="#how"
            className="text-sm font-medium text-secondary hover:text-default"
          >
            매칭 과정
          </a>
          <a
            href="#trust"
            className="text-sm font-medium text-secondary hover:text-default"
          >
            왜 AX 브릿지
          </a>
          <a
            href="#inquiry"
            className="text-sm font-medium text-secondary hover:text-default"
          >
            문의하기
          </a>
        </nav>
        <span className="flex-1" />
        <button
          onClick={goToInquiry}
          className="md:hidden inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-brand-amber px-[18px] text-sm font-bold text-brand-ink active:translate-y-px"
        >
          문의
        </button>
      </div>
    </header>
  );
}
