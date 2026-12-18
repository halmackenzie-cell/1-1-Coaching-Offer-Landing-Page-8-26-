import Hero from "@/components/Hero";
import SoundFamiliar from "@/components/SoundFamiliar";
import { ClientWins, HalStory, MoreClientWins } from "@/components/SocialProof";
import Features from "@/components/Features";
import IncludedFeatures from "@/components/IncludedFeatures";
import Pricing from "@/components/Pricing";
import CostOfWaiting from "@/components/CostOfWaiting";
import Bonuses from "@/components/Bonuses";
import ChooseYourPath from "@/components/ChooseYourPath";
import Roadmap from "@/components/Roadmap";
import FAQ from "@/components/FAQ";
import GetStarted from "@/components/GetStarted";

export default function Home() {
  return (
    <main>
      <Hero />
      <SoundFamiliar />
      <CostOfWaiting />
      <ClientWins />
      <Features />
      <HalStory />
      <Roadmap />
      <IncludedFeatures />
      <Bonuses />
      <ChooseYourPath />
      <Pricing />
      <MoreClientWins />
      <FAQ />
      <GetStarted />
    </main>
  );
}
