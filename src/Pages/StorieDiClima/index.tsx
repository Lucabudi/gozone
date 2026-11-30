import { HeroSection } from '../../Components/HeroSection';
import ClimateStories from '../../Components/StoriesClimate';
import { FadeIn, Section, SectionHeader } from '../../Components/Ui';
import { STORIES } from '../../data/stories';

export default function StorieDiClima() {
  return (
    <>
      <HeroSection title="Storie di Clima" />
      <Section>
        <FadeIn>
          <SectionHeader
            eyebrow="Storie di clima"
            title="Racconti, riflessioni e notizie"
            intro="Le nostre storie su clima, salute mentale e comunità."
          />
        </FadeIn>
        <FadeIn delay={0.15}>
          <ClimateStories stories={STORIES} />
        </FadeIn>
      </Section>
    </>
  );
}
