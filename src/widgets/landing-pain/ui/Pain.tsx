import { WRAP } from "@/shared/ui/styles";

const QROWS = [
  {
    rev: false,
    style: "ghost" as const,
    d: 44,
    items: [
      "이 강사, 진짜 잘 가르칠까?",
      "AI 강사가 너무 많아",
      "지난번 강의는 별로였는데",
      "강의안이 우리랑 안 맞아",
    ],
  },
  {
    rev: true,
    style: "solid" as const,
    d: 34,
    items: [
      "후기는 믿을 만한가?",
      "실무 경력은 있는 사람인가?",
      "또 처음부터 찾아야 해?",
      "평이 좋은데 정말일까?",
    ],
  },
  {
    rev: false,
    style: "ghost" as const,
    d: 50,
    items: [
      "우리 회사엔 누가 맞지?",
      "우리 직무에 맞는 강의가 있나?",
      "검증은 대체 누가 해주지?",
      "만나봐야 알 수 있나?",
    ],
  },
];

const CHIP_BASE =
  "inline-flex items-center gap-[11px] max-md:gap-2 whitespace-nowrap rounded-[14px] px-[26px] py-[15px] max-md:px-[18px] max-md:py-[11px] text-[18px] max-md:text-[15px] font-semibold before:h-[7px] before:w-[7px] before:flex-none before:rounded-full before:content-['']";
const CHIP_VARIANT = {
  ghost:
    "border border-white/[0.14] bg-white/[0.03] text-white/[0.52] before:bg-current before:opacity-[0.35]",
  solid:
    "bg-white text-[#16171a] shadow-[0_14px_34px_rgba(0,0,0,0.45)] before:bg-brand-amber",
};

export function Pain() {
  return (
    <section
      id="pain"
      className="overflow-hidden bg-[#0e0f11] pb-[110px] pt-[100px] text-white max-md:pb-[72px] max-md:pt-[60px]"
    >
      <div className={`${WRAP} text-center`}>
        <span className="inline-flex items-center whitespace-nowrap rounded-full border border-brand-amber/40 bg-brand-amber/[0.12] px-4 py-[7px] text-[13px] font-semibold tracking-[0.01em] text-brand-amber">
          강사 찾기의 현실
        </span>
        <h2 className="mx-auto mt-[26px] max-w-[760px] text-[46px] font-extrabold leading-[1.3] tracking-[-0.03em] [text-wrap:balance] max-lg:text-[38px] max-md:text-[30px] max-sm:text-[26px]">
          쓸 만한 AI·AX 강사 한 명,
          <br />
          직접 찾으려니 막막하지 않으셨어요?
        </h2>
        <p className="mt-[22px] text-[18px] text-white/50">
          검색하고, 검증하고, 또 원점으로 돌아오고…
        </p>
      </div>

      <div className="qstream marquee-mask mt-[60px] max-md:mt-10 flex flex-col gap-[18px] max-md:gap-3">
        {QROWS.map((row, i) => (
          <div
            key={i}
            className={`qrow${row.rev ? " qrow-rev" : ""} flex w-max gap-[18px] max-md:gap-3 will-change-transform`}
            style={{ "--qd": `${row.d}s` } as React.CSSProperties}
          >
            {[...row.items, ...row.items].map((t, j) => (
              <span key={j} className={`${CHIP_BASE} ${CHIP_VARIANT[row.style]}`}>
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
