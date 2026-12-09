import type { PersonalInfo, Project, NavItem, SocialLink } from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  name: 'Miantsa Fitia Andriniaina',
  title: 'Développeur',
  tagline: 'En construction de parcours professionnel. Passionné par la création de solutions numériques élégantes et performantes.',
  githubUrl: 'https://github.com/miantsafitiadev-al',
  email: undefined, // À compléter ultérieurement
  location: undefined, // À compléter ultérieurement
};

export const navItems: NavItem[] = [
  { label: 'Accueil', href: '#hero' },
  { label: 'À propos', href: '#about' },
  { label: 'Projets', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/miantsafitiadev-al',
    icon: 'github',
  },
];

// Structure prête pour les futurs projets - actuellement vide
export const projects: Project[] = [];

export const emptyStateMessage = {
  title: 'Aucun projet pour le moment',
  description: 'Ce portfolio sera enrichi progressivement au fil de mon évolution professionnelle. Revenez plus tard pour découvrir mes réalisations.',
  cta: 'Voir mon GitHub',
  ctaUrl: 'https://github.com/miantsafitiadev-al',
};