import { CTA, Guarantees, Team } from "@/components/shared";
import { FeaturedProjects, Hero, Intro, Process, Ribbon, Services, Testimonials } from "@/components/pages/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Guarantees />
      <Ribbon />
      <Intro />
      <Services />
      <Team />
      <FeaturedProjects />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
