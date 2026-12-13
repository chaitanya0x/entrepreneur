import { Hero } from '../components/Hero.tsx';
import { About } from '../components/About.tsx';
import { IdeaForm } from '../components/IdeaForm.tsx';
import { ExploreIdeas } from '../components/ExploreIdeas.tsx';
import { EluruMapView } from '../components/EluruMapView.tsx';
import { CommunityCTA } from '../components/CommunityCTA.tsx';
import { InstagramSection } from '../components/InstagramSection.tsx';

export function Home() {
  const scrollToForm = () => {
    const el = document.getElementById('submit-idea');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      <Hero onShareIdeaClick={scrollToForm} />
      <About />
      <IdeaForm />
      <ExploreIdeas onShareIdeaClick={scrollToForm} />
      <EluruMapView onShareIdeaClick={scrollToForm} />
      <CommunityCTA onBecomeMemberClick={scrollToForm} />
      <InstagramSection />
    </main>
  );
}
