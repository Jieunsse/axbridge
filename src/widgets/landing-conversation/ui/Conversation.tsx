"use client";

import { useEffect, useRef, useState } from "react";
import { PhI } from "@/shared/ui/icon";
import { WRAP } from "@/shared/ui/styles";
import { goToInquiry } from "@/features/engagement";

const DIALOG = [
  { who: "in", t: "AI 교육, 어디부터 시작할지 막막해요." },
  { who: "out", t: "우리 직무를 아는 강사부터 골라 이어드려요." },
  { who: "in", t: "우리 직무에 맞는 실무 강의가 필요해요." },
  { who: "out", t: "직무·업종별 검증 강사만 매칭해요." },
  { who: "in", t: "검증된 강사인지 어떻게 믿죠?" },
  { who: "out", t: "이력·후기·실강 검증, 모두 통과한 강사만 연결해드려요." },
] as const;

const AVATAR =
  "absolute bottom-0 flex h-[42px] w-[42px] items-center justify-center rounded-full max-md:h-[38px] max-md:w-[38px]";
const AVATAR_HRD =
  "border border-border-default bg-emphasis text-[20px] text-secondary";
const AVATAR_BRIDGE =
  "bg-brand-purple p-[9px] shadow-[0_6px_18px_rgba(109,49,157,0.3)] [&_img]:h-full [&_img]:w-full [&_img]:object-contain";
const BUBBLE_BASE =
  "w-max max-w-full whitespace-nowrap rounded-[18px] px-[18px] py-3 text-[15.5px] font-medium leading-[1.5] max-md:px-[13px] max-md:py-2 max-md:text-[13px] max-sm:px-[11px] max-sm:text-[12px]";

export function Conversation() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (ents) => {
        ents.forEach((e) => {
          if (e.isIntersecting) {
            setPlay(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.22 },
    );
    io.observe(el);
    const t = setTimeout(() => setPlay(true), 1500);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <section id="cases" className="bg-surface pb-[84px] pt-[76px] max-md:pb-[64px] max-md:pt-[56px]">
      <div className={`${WRAP} mx-auto max-w-[760px] text-center`}>
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-brand-purple/[0.22] bg-brand-purple/[0.07] px-4 py-[7px] text-[13px] font-semibold text-brand-purple">
          <PhI name="chats-circle" /> 교육담당의 진짜 고민
        </span>
        <h2 className="mx-auto mt-[22px] max-w-[640px] text-[38px] font-extrabold leading-[1.3] tracking-[-0.03em] [text-wrap:balance] max-md:text-[28px] max-sm:text-[24px]">
          막막했던 강사 찾기,
          <br />
          <span className="text-brand-purple">AX 브릿지</span>가 답해드려요
        </h2>
        <p className="mt-4 text-[17px] leading-[1.6] text-secondary">
          실제 교육담당자들이 가장 많이 남기는 고민과, 저희의 매칭 방식이에요.
        </p>
      </div>

      <div
        ref={ref}
        className={`thread ${WRAP} mx-auto mt-10 max-w-[720px] space-y-3 max-md:space-y-[18px]${play ? " play" : ""}`}
      >
        {DIALOG.map((m, i) => {
          const isIn = m.who === "in";
          return (
            <div
              key={i}
              className={`msg relative ${isIn ? "pl-[54px] max-md:pl-11" : "pr-[54px] max-md:pr-11"}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <div
                className={`${AVATAR} ${isIn ? "left-0" : "right-0"} ${isIn ? AVATAR_HRD : AVATAR_BRIDGE}`}
              >
                {isIn ? (
                  <PhI name="user" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src="/assets/axhub-mark-onDark.png" alt="" />
                )}
              </div>
              <div
                className={
                  isIn
                    ? `${BUBBLE_BASE} rounded-bl-[6px] border border-border-default bg-white text-default shadow-[var(--shadow-xs)]`
                    : `${BUBBLE_BASE} ml-auto rounded-br-[6px] bg-brand-purple text-white`
                }
              >
                {m.t}
              </div>
            </div>
          );
        })}

        <div
          className="msg relative pl-[54px] max-md:pl-11"
          style={{ "--i": DIALOG.length } as React.CSSProperties}
        >
          <div className={`${AVATAR} left-0 ${AVATAR_BRIDGE}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/axhub-mark-onDark.png" alt="" />
          </div>
          <div className="w-max max-w-full whitespace-nowrap rounded-[18px] rounded-br-[6px] bg-brand-amber px-[18px] py-3 text-[15.5px] font-bold leading-[1.5] text-brand-ink max-md:px-[13px] max-md:py-2 max-md:text-[13px] max-sm:px-[11px] max-sm:text-[12px]">
            지금 고민, 저희가 빠르게 답해 드릴게요.
          </div>
        </div>
      </div>

      <div className={`${WRAP} mx-auto mt-9 flex justify-center`}>
        <button
          onClick={goToInquiry}
          className="inline-flex h-[52px] cursor-pointer items-center justify-center whitespace-nowrap rounded-[14px] bg-brand-ink px-8 text-[16px] font-bold text-white transition-[background,transform] duration-150 hover:bg-black active:translate-y-px"
        >
          강사 매칭 문의
        </button>
      </div>
    </section>
  );
}
