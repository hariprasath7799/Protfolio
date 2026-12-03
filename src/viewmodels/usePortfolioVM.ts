'use client';

import { FormEvent, useCallback, useMemo, useState } from 'react';
import {
  ABOUT_DATA,
  CONTACT_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  HERO_DATA,
  NAV_ITEMS,
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  SKILL_CATEGORIES,
  SKILLS_DATA,
} from '@/models/portfolio.data';
import {
  ContactFormState,
  ContactFormStatus,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  TimelineTab,
} from '@/models/portfolio.types';

const INITIAL_FORM_STATE: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const INITIAL_FORM_STATUS: ContactFormStatus = {
  type: 'idle',
  message: '',
};

export function usePortfolioVM() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeTimelineTab, setActiveTimelineTab] = useState<TimelineTab>('experience');
  const [activeSkillCategory, setActiveSkillCategory] = useState<SkillCategory>('All');
  const [formState, setFormState] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [formStatus, setFormStatus] = useState<ContactFormStatus>(INITIAL_FORM_STATUS);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS_DATA;
    }
    return PROJECTS_DATA.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const filteredSkills = useMemo(() => {
    if (activeSkillCategory === 'All') {
      return SKILLS_DATA;
    }
    return SKILLS_DATA.filter((skill) => skill.category === activeSkillCategory);
  }, [activeSkillCategory]);

  const scrollToSection = useCallback((sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const openProjectModal = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const updateFormField = useCallback(
    (field: keyof ContactFormState, value: string) => {
      setFormState((prev) => ({ ...prev, [field]: value }));
      if (formStatus.type !== 'idle') {
        setFormStatus(INITIAL_FORM_STATUS);
      }
    },
    [formStatus.type]
  );

  const handleFormSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const trimmedName = formState.name.trim();
      const trimmedEmail = formState.email.trim();
      const trimmedMessage = formState.message.trim();

      if (!trimmedName || !trimmedEmail || !trimmedMessage) {
        setFormStatus({
          type: 'error',
          message: 'Please complete your name, email address, and project message.',
        });
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
      if (!emailValid) {
        setFormStatus({
          type: 'error',
          message: 'Please enter a valid email address.',
        });
        return;
      }

      setFormStatus({
        type: 'success',
        message: `Thanks, ${trimmedName}. Your inquiry is ready — Hari responds promptly at ${CONTACT_DATA.channels[0].value}.`,
      });
      setFormState(INITIAL_FORM_STATE);
    },
    [formState]
  );

  const copyToClipboard = useCallback(async (key: string, value: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(key);
    }
  }, []);

  return {
    navItems: NAV_ITEMS,
    heroData: HERO_DATA,
    aboutData: ABOUT_DATA,
    projectCategories: PROJECT_CATEGORIES,
    filteredProjects,
    activeCategory,
    setActiveCategory,
    selectedProject,
    openProjectModal,
    closeProjectModal,
    experienceData: EXPERIENCE_DATA,
    educationData: EDUCATION_DATA,
    activeTimelineTab,
    setActiveTimelineTab,
    skillCategories: SKILL_CATEGORIES,
    filteredSkills,
    activeSkillCategory,
    setActiveSkillCategory,
    contactData: CONTACT_DATA,
    formState,
    formStatus,
    updateFormField,
    handleFormSubmit,
    copiedKey,
    copyToClipboard,
    mobileMenuOpen,
    toggleMobileMenu,
    scrollToSection,
  };
}
