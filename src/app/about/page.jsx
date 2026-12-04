import { CTA, Team } from "@/components/shared";
import { AboutHero, Journey, Story, Values } from "@/components/pages/AboutSections";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Story />
      <Values />
      <Team />
      <Journey />
      <CTA title="Ready to work together? Let's talk." accent={["talk."]} />
    </>
  );
}
