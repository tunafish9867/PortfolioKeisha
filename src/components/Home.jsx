import Hero from '../components/Hero';
import SkillsOverview from './SkillOverview';
import ProjectsOverview from './ProjectsOverview';
import Tools from './Tools';

export default function Home() {
  return (
    <>
      <Hero />
      <SkillsOverview />
      <ProjectsOverview />
      <Tools />
    </>
  );
}