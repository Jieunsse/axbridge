export const WRAP = "mx-auto w-full max-w-[1120px] px-7 max-md:px-5";

const BTN_BASE =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-transparent font-semibold whitespace-nowrap transition-[background,transform,filter] duration-150 active:translate-y-px [&_i]:text-[18px]";

export const BTN = {
  base: BTN_BASE,
  lg: "h-[52px] px-[26px] text-base",
  md: "h-11 px-5 text-[15px]",
  primary: "bg-primary text-white hover:bg-primary-hover",
  amber: "bg-brand-amber text-brand-ink hover:brightness-[0.96]",
  ghostLight:
    "bg-white/[0.12] text-white border-white/[0.28] hover:bg-white/20",
  outline:
    "bg-surface text-default border-border-strong hover:bg-content",
};
