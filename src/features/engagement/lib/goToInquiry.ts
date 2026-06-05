import { scrollToInquiry } from "@/shared/lib/scroll";
import { track } from "./track";

export function goToInquiry(): void {
  track("cta_click");
  scrollToInquiry();
}
