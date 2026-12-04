import { CTA } from "@/components/shared";
import { SkillGroups, SkillsHero, TechRibbon } from "@/components/pages/SkillsSections";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <>
      <SkillsHero />
      <TechRibbon />
      <SkillGroups />
      <CTA title="Need these skills on your team?" accent={["team?"]} />
    </>
  );
}
