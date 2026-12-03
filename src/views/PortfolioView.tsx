'use client';

import { useRef } from 'react';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProjectModal from '@/components/ProjectModal';
import { usePortfolioVM } from '@/viewmodels/usePortfolioVM';
import { useScrollAnimations } from '@/viewmodels/useScrollAnimations';
import AboutMetricsSection from '@/views/AboutMetricsSection';
import BentoProjectsSection from '@/views/BentoProjectsSection';
import ContactSection from '@/views/ContactSection';
import ExperienceTimelineSection from '@/views/ExperienceTimelineSection';
import HeroSection from '@/views/HeroSection';
import SkillsMatrixSection from '@/views/SkillsMatrixSection';

export default function PortfolioView() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const vm = usePortfolioVM();

  useScrollAnimations(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#0B192C] antialiased">
      <Navbar
        name={vm.heroData.name}
        resumeSrc={vm.heroData.resumeSrc}
        navItems={vm.navItems}
        mobileMenuOpen={vm.mobileMenuOpen}
        onToggleMobileMenu={vm.toggleMobileMenu}
        onNavigate={vm.scrollToSection}
      />

      <main>
        <HeroSection
          data={vm.heroData}
          onExploreProjects={() => vm.scrollToSection('projects')}
        />
        <AboutMetricsSection data={vm.aboutData} />
        <BentoProjectsSection
          categories={vm.projectCategories}
          activeCategory={vm.activeCategory}
          projects={vm.filteredProjects}
          onSelectCategory={vm.setActiveCategory}
          onInspectProject={vm.openProjectModal}
        />
        <ExperienceTimelineSection
          activeTab={vm.activeTimelineTab}
          onSelectTab={vm.setActiveTimelineTab}
          experience={vm.experienceData}
          education={vm.educationData}
        />
        <SkillsMatrixSection
          categories={vm.skillCategories}
          activeCategory={vm.activeSkillCategory}
          skills={vm.filteredSkills}
          onSelectCategory={vm.setActiveSkillCategory}
        />
        <ContactSection
          data={vm.contactData}
          formState={vm.formState}
          formStatus={vm.formStatus}
          copiedKey={vm.copiedKey}
          onUpdateField={vm.updateFormField}
          onSubmit={vm.handleFormSubmit}
          onCopy={vm.copyToClipboard}
        />
      </main>

      <Footer
        name={vm.heroData.name}
        location={vm.aboutData.location}
        navItems={vm.navItems}
        onNavigate={vm.scrollToSection}
      />

      <ProjectModal project={vm.selectedProject} onClose={vm.closeProjectModal} />
    </div>
  );
}
