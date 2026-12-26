import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { PROJECTS, type ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preselectedService, setPreselectedService] = useState('');

  const handleOpenProjectById = (id: string) => {
    const found = PROJECTS.find((item) => item.id === id) ?? null;
    setSelectedProject(found);
  };

  const handleInquireForService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      nameInput?.focus({ preventScroll: true });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111110] flex flex-col">
      <Header />

      <main className="flex-1">
        <Hero onOpenProjectById={handleOpenProjectById} />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ServicesSection onSelectService={handleInquireForService} />
        <ExperienceSection />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireForService}
      />
    </div>
  );
}
