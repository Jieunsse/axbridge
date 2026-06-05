import { Header } from "@/widgets/site-header";
import { Hero } from "@/widgets/landing-hero";
import { Pain } from "@/widgets/landing-pain";
import { Conversation } from "@/widgets/landing-conversation";
import { HowItWorks } from "@/widgets/landing-how-it-works";
import { Trust } from "@/widgets/landing-trust";
import { SelfCheck } from "@/widgets/landing-self-check";
import { FinalCta } from "@/widgets/landing-final-cta";
import { InquiryForm } from "@/features/inquiry-form";
import { EngagementTracker } from "@/features/engagement";
import { Footer } from "@/widgets/site-footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Pain />
      <Conversation />
      <HowItWorks />
      <Trust />
      <SelfCheck />
      <FinalCta />
      <InquiryForm />
      <Footer />
      <EngagementTracker />
    </>
  );
}
