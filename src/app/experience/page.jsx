import { CTA } from "@/components/shared";
import { Education, ExperienceHero, Timeline } from "@/components/pages/ExperienceSections";

export const metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <ExperienceHero />
      <Timeline />
      <Education />
      <CTA title="Let's write the next chapter together." accent={["next", "chapter"]} />
    </>
  );
}
