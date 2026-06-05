import { WRAP } from "@/shared/ui/styles";

const METRICS = [
  { v: "40", am: "+", l: "검증된 강사풀" },
  { v: "1", am: "일", l: "평균 첫 회신 (영업일)" },
  { v: "1", am: ":1", l: "기업 상황별 맞춤 제안" },
];

export function Trust() {
  return (
    <section id="trust" className="bg-surface py-[84px] max-md:py-[56px]">
      <div className={WRAP}>
        <div className="mx-auto mb-12 max-w-[640px] text-center">
          <span className="text-[13px] font-bold uppercase tracking-[0.04em] text-primary">
            Why AX 브릿지
          </span>
          <h2 className="mt-3 text-[34px] font-extrabold tracking-[-0.02em] [text-wrap:balance] max-md:text-[26px]">
            검증된 사람 강사, 숫자로
          </h2>
          <p className="mt-[14px] text-base leading-[1.6] text-secondary">
            기업 상황에 맞게 검증된 풀에서 적합한 강사님을 제안드려요.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[22px] max-sm:grid-cols-1 max-sm:gap-8">
          {METRICS.map((m, i) => (
            <div key={i} className="p-2 text-center">
              <div className="text-[44px] max-md:text-[38px] font-extrabold tracking-[-0.03em] text-brand-purple">
                {m.v}
                <span className="text-brand-amber">{m.am}</span>
              </div>
              <div className="mt-1.5 text-[15px] text-secondary">{m.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
