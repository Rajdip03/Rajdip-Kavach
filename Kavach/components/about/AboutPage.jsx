import AboutHero from './AboutHero';
import ImpactMetricsRow from './ImpactMetricsRow';
import MissionStorySection from './MissionStorySection';
import CorePrinciplesSection from './CorePrinciplesSection';
import LeadershipTeamSection from './LeadershipTeamSection';
import CtaAbout from '@/components/about/CtaAbout';

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-[#F7F9FB]">
      <AboutHero />
      <ImpactMetricsRow />
      <MissionStorySection />
      <CorePrinciplesSection />
      <LeadershipTeamSection />
      <CtaAbout />
    </div>
  );
}
